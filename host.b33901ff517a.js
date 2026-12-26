(()=>{const F2='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',k2='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',D2='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"';function Vh(e){if(e<=0)return 0;let t=1;for(;t<=e/2;)t<<=1;return t}function od(e,t){if(e<=0)return 0;if(t<=0||t>=e)return e;const r=Vh(t);return r>=256?r:256}function ld(e,t){if(e<=256)return 0;let r=Math.floor(e/2);if(t>0&&t<e){const i=Vh(t);i>0&&i<r&&(r=i)}return r>=256?r:0}const Nc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",sd=new URLSearchParams(location.search),x={},L2=typeof document<"u"?String(document.title||"").trim():"";let Yh=null,fd=null;const Ic=new Map,P2=e=>(fd?fd.get(e):null)??sd.get(e)??"";x.env=e=>{const t=typeof location<"u"?location.search:"";t!==Yh&&(Yh=t,fd=t?new URLSearchParams(t):null,Ic.clear());const r=String(e);if(Ic.has(r))return Ic.get(r);const i=P2(r);return Ic.set(r,i),i};let Pe=null,cd=0;const df=13,La=20,pf=21,tn=22,ud=tn+1,Pa=tn+2,Bc=[0,2,7,11,La],Ul=[];Bc.forEach((e,t)=>{Ul[e]=Pa+1+t});const fi=Pa+1+Bc.length,Fn=8,rn=32,Cl=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function dd(){return Array.from({length:rn},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let J,n,ci,kn,pd,Ft=new Array(fi).fill(null),Ua,mf,Bi,hf,_f,gf,xf,ht=0,ft=null,Oi=new Array(Fn+1).fill(null),Gi,Oc,Dn,Nl=0,Il,bf=null,Ar,Me,Ze,Mr,_t=1,It=[[0,0]],md=256,Ae=4096,vf=!1,Bl=null,Ol=null,Gl=!1,nn=null,an=null,Or=new Array(Fn+1).fill(null),Sr=null,Fr=null,on=0,Ca=!1,Xi=0,Na=!1,De=null,Ie=null,Qt=0,zi=!1,Ln=null,Xt=0,sr=0,ko=0,Wi=!1,kt=!1,Do=!1,wf=0,hd=null,Xl=!1;const Ef=new Set;let Z="pending",Ne=null,Dt=0,bt=!1,yf=!1,_d=!1,jh=!1,Ee=null,Ue=null,gd=0,Gc=0,Gr=null,$h=0,Jt=0;const U2=64*1024*1024;let kr=null,Ia=null,vt=new Map,xd=!1,Xc=null,bd=!1;x.ready=new Promise(e=>{Xc=e});function C2(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),a=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(a.test(t)||a.test(r)||a.test(i)||o.test(t)||o.test(r)||o.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function N2(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Qh(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function vd(){return String(x.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function wd(){const e=vd();return e&&e!=="auto"?null:C2()?"wgpu-mobile-fallback":N2()?"wgpu-safari-fallback":null}function zc(){const e=vd();return!e||e==="auto"?"webgpu":e}function Wc(){return zc()==="webgpu"&&!wd()&&!bt}function gt(){return Z==="webgpu"&&!!(Ee&&!Ee.lost&&Ee.device)}function Ba(e,t=null){if(Z=e,Ne=t,!bd&&(bd=!0,Xc)){const r=Xc;Xc=null,r({backend:Z,fallbackReason:Ne})}}function Oa(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let ln=-1,qi=0,zt=[],Ga=[],qe,Ed=!1,yd=!1,wt=new Array(fi).fill(null),Xr=0,zr=0,Pn=1;const Un=()=>Xr||J.width,Cn=()=>zr||J.height,ui=()=>Pn||he;let Td={},fr=0,Wt=0,he=1,Tf=0,Rf=0,Ki=!1,Be=typeof document<"u"?document:null,di=window;const et=16,ae=new Array(et).fill(null);let ee=0,Bt=0,zl=!0,Dr=null;const P=64,Jh=1024;let c=new Float32Array(P*4096),pi=!1,mi=0;window.__logs=[];const Zh=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,qc=sd.get("shot_at"),ct=qc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(qc)?Number(qc):-2;let Af=0,Xa=0,hi=!1,Kc=-1,Hc=1e3/60;const Vc=(()=>{const e=x.env("INVAR_FRAME_WORKER");if(e==="0"||ct!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)/.test(t)})();function I2(){let t=0,r=0,i=!1,a=0,o=-1;const l=(u,d)=>{t=0,o=-1,a=12,postMessage([u,performance.timeOrigin+d])},f=u=>performance.timeOrigin+u>r+1,s=u=>{if(t)f(u)&&l(t,u);else if(o=u,--a<=0){i=!1;return}requestAnimationFrame(s)};onmessage=({data:u})=>{if(r=u[1],o>=0&&performance.now()-o<16&&f(o)){if(l(u[0],o),i)return;i=!0,requestAnimationFrame(s);return}t=u[0],!i&&(i=!0,a=12,requestAnimationFrame(s))}}let cr=null,Yc=!1,Mf=[],B2=1,Wl=0,Hi=0,O2=0,e_=-1;const t_=150;let ql=0,r_=0;function n_(e=t_){ql||(ql=setTimeout(()=>{if(ql=0,!Hi||!cr)return;const t=r_+t_-performance.now();if(t>0)return n_(t);Yc=!1,Rd()},e))}function i_(e){Wl&&(cancelAnimationFrame(Wl),Wl=0),Hi=0,e_=Math.min(e,performance.now()),K2(e);const t=Mf;Mf=[];for(const r of t)r.f&&!$&&r.f(e)}function Rd(){Wl||(Wl=requestAnimationFrame(e=>{Wl=0,i_(e)}))}function jc(){if(!(Hi||!cr)){Hi=++O2,r_=performance.now();try{cr.postMessage([Hi,performance.timeOrigin+e_])}catch{o_();return}Yc?n_():Rd()}}function a_(){Wr.clear(),Hi=0,ql&&(clearTimeout(ql),ql=0),cr&&cr.terminate(),cr=!1}function o_(){Sf(!0),a_(),Mf.length&&!$&&Rd()}function G2(){if(cr!==null)return!!cr;cr=!1;try{const e=URL.createObjectURL(new Blob([`(${I2})()`],{type:"text/javascript"}));try{cr=new Worker(e)}finally{URL.revokeObjectURL(e)}cr.onerror=t=>{t.preventDefault&&t.preventDefault(),o_()},cr.onmessage=({data:t})=>{t[0]===Hi&&(Yc=!0,i_(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{Yc=!1,document.visibilityState==="hidden"&&(Sf(!0),Wr.clear()),Hi&&(Hi=0,jc())})}catch{cr=!1}return!!cr}function l_(e){if(!Vc||!G2())return requestAnimationFrame(e);const t=-B2++;return Mf.push({id:t,f:e}),jc(),t}function Ad(e){if(e>0)cancelAnimationFrame(e);else for(const t of Mf)t.id===e&&(t.f=null)}const Wr=new Map,X2=5,z2=8,s_=24,W2=12;let f_=-1;function q2(e){const t=Wr.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=Th(e);for(const a of r&&r.length>0?r:[e]){const o=Math.max(a.timeStamp>0?a.timeStamp:e.timeStamp,t.newest+.01);t.newest=o,t.next.push({clientX:a.clientX,clientY:a.clientY,timeStamp:o,view:i})}jc()}function K2(e){const t=e-X2,r=[];let i=!1;for(const[a,o]of Wr){const l=r.length;let f=!1;for(;o.next.length>0&&o.next[0].timeStamp<=t;)o.before=o.last,o.last=o.next.shift(),f=!0,o.last.timeStamp>o.said&&r.push({id:a,f:o,e:o.last});const s=o.next.length>0?o.last:o.before,u=o.next.length>0?o.next[0]:o.last,d=s&&u?u.timeStamp-s.timeStamp:0,p=o.next.length>0||f,_=!p&&o.past&&t-o.last.timeStamp<Math.max(2*d,s_),m=f&&!o.past&&o.last.timeStamp<=o.said;let h=null,g=!1;if(m&&o.next.length===0)h={...o.last,timeStamp:t};else if(d>=2&&d<=20&&(p||_)){const b=Math.min(t,u.timeStamp+Math.min(d/2,z2)),v=(b-s.timeStamp)/d;if(h={clientX:s.clientX+(u.clientX-s.clientX)*v,clientY:s.clientY+(u.clientY-s.clientY)*v,timeStamp:b,view:u.view},g=o.next.length===0&&b>u.timeStamp,_){for(const E of["clientX","clientY"])Math.abs(u[E]-o.down[E])<W2&&(h[E]=o.at[E]);h.clientX===o.at.clientX&&h.clientY===o.at.clientY&&(h=null)}}else r.length>l||(o.past&&(o.next.length>0||t-o.last.timeStamp<s_)?g=!0:(o.past||m)&&(h={...o.last,timeStamp:t}));h&&h.timeStamp>(r.length>l?o.last.timeStamp:o.said)&&r.push({id:a,f:o,e:h}),o.past=g,i=i||o.next.length>0||o.past}c_(r),i&&jc()}function c_(e){const t=new Map;for(const r of e)t.set(r.id,r);e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)Wr.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,Jr(t.get(r.id)===r?11:14,r.e,r.id))}function Sf(e=!1){if(ee!==0)return;const t=[];for(const[r,i]of Wr){const a=t.length;for(const l of i.next)l.timeStamp>i.said&&t.push({id:r,f:i,e:l});let o=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],o=!i.past&&t.length===a),t.length>a?i.past=!1:(o||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}c_(t)}const $c=new WeakMap;function u_(e){let t=$c.get(e);if(t)return t;t=e;const r=["width","height"];if(Vc&&ee===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const a of r)Object.defineProperty(e,a,{configurable:!0,get:()=>i[a],set:o=>{i[a]=o}})}return $c.set(e,t),t}const H2=50;let Qc=-1;function d_(e,t){const r=performance.now(),i=Math.max(p_(e,r),Math.min(Qc,r));return t.at=i>t.at?i:r}function p_(e,t){return e<=t&&t-e<H2?e:t}function Md(e){const t=performance.now();if(pi=!1,mi=0,typeof e=="number"&&e>=0){if(Kc>=0){const i=e-Kc;i>=3&&i<=25&&(Hl=Hl*.8+i*.2,Hc+=(i-Hc)*(i<Hc?.5:.02))}Kc=e}else Kc=-1;Ld(),hi=!0,xd=!1,Fb();const r=ct>=0?Af:d_(e,Y2);if(Fd.at=-1,Wa=r,Pe.frame(fr,Math.max(1,Wt-td()),he,r),Wa=-1,hi=!1,!$){if(ct===-2){Xa++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(qc);window.__shot={frame:Xa,t:r,fail:i},x.log("SHOT FAIL: "+i);return}if(ct<0){Xa++,Jc||yT(t),ki();return}if(!xd&&(Xa++,!(A_>0))){if(r>=ct){window.__shot={frame:Xa,t:r},x.log(`SHOT ${Xa} ${r}`);return}Af=Xa*(1e3/60),x.requestFrame()}}}let Lo=!1,$=!1,Jc=!1,_i=null,Zt=0,Sd=0,Po=0,Ff=!1,m_=!1,Zc=!1,Vi=null;const V2=5e3;let za=!1,Kl=0,eu=!1;x.stop=()=>{$=!0,km(),ho(),hh(),pr=null;for(const e of ae)e&&(e.blPyCache=null);Cs.clear(),xr=new Float32Array(0),Fi=null,typeof lf=="function"&&lf(),Rv(),ts&&(clearTimeout(ts),ts=0),typeof Bu=="function"&&Bu(!1);for(const e of Se.values())hl(e)&&Ns(e);for(const e of mt.values())Vm(e);for(const e of Se.values())e.kind===6&&(e.camGen++,x0(e));typeof Q0=="function"&&Q0(),bd||Ba("none","stopped"),mi&&Ad(mi),a_(),pi=!1,mi=0;for(let e=1;e<et;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof x.micStop=="function"&&x.micStop(),$2(),typeof Wb=="function"&&Wb(),typeof Zb=="function"&&Zb(),ct>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Wa>=0?Wa:Af;window.__shot={frame:Xa,t,fail:e},x.log("SHOT FAIL: "+e)}},x.stopped=()=>$,x.requestFrame=()=>{$||!Pe||!Lo||window.__done!==void 0||window.__shot!==void 0||(pi||(pi=!0,mi=l_(Md)),Bt&&oR())};function h_(){if(!pi||!mi||ct>=0||ee!==0)return;Ad(mi);const e=Jc;Jc=!0;try{Md()}finally{Jc=e}}x.framesPaced=e=>{ct>=0||!(e>0)||1e3/e<=Hl*1.5?x.requestFrame():x.wakeAfter(Math.max(1,1e3/e-.5*Hl))};const Fd={at:-1},Y2={at:-1};let Wa=-1,Hl=1e3/60,Uo=-1;x.wakeAfter=e=>{if($||ct>=0)return;const t=ee,r=t===0?null:ae[t],i=r?r.wake:Fd,a=r?s=>{r.closed||r.win.requestAnimationFrame(s)}:l_,o=(Wa>=0?Wa:performance.now())+e;if(i.at>=0&&i.at<=o)return;i.at=o;const l=s=>{if($){i.at=-1,Uo=-1;return}if(Uo>=0&&s-Uo>0&&s-Uo<100&&(Hl=s-Uo),Uo=s,i.at===o){if(p_(r?Rh(s,r.win):s,performance.now())<o-.5){a(l);return}i.at=-1,Uo=-1,!($||!Pe||!Lo||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&w2(r,s):pi||(pi=!0,Md(s)))}},f=Math.max(0,o-performance.now()-2*Hl);setTimeout(()=>{$||a(l)},f)},x.now=()=>{if(ct>=0)return Af;const e=performance.now();return hi||(Qc=e),e},x.ownClock=()=>ct>=0,x.wallMs=()=>ct>=0?179e10+Af:Date.now(),x.utcOffsetMin=e=>ct>=0?0:-new Date(e).getTimezoneOffset();const j2=3,tu=16*1024*1024,Lr=new Map,Yi=new Map;let __=1,g_=1;x.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const i=__++,a=document.createElement("input");a.type="file",a.multiple=t!==3,t===1&&(a.accept="image/*,video/*"),t===3&&(a.accept="image/*",a.capture="environment"),t===4&&(a.webkitdirectory=!0,a.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Lr.set(i,o);const l=(f,s=[])=>{if(o.cancelled||Lr.get(i)!==o){for(const u of s)Yi.delete(u);return}o.state===0&&(o.files=f,o.heldIds=s,o.state=1,x_(i,o),x.requestFrame())};return a.addEventListener("cancel",()=>l([])),a.addEventListener("change",async()=>{const f=[],s=[];for(const u of a.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>tu){const p=g_++;Yi.set(p,u),s.push(p),f.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{f.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(f,s)}),a.click(),i},x.pickState=e=>{const t=Lr.get(e);return t?(t.drop&&Z2(e,t),t.state):-1},x.pickCount=e=>Lr.get(e)?.files.length||0,x.pickName=(e,t)=>Lr.get(e)?.files[t]?.name||"",x.pickBytes=(e,t)=>Lr.get(e)?.files[t]?.bytes||new Uint8Array(0),x.pickInfo=(e,t)=>{const r=Lr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},x.pickEnd=e=>{const t=Lr.get(e);if(t){if(t.cancelled=!0,t.drop=null,Vl.delete(e),!t.taken)for(const r of t.heldIds)Yi.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Lr.delete(e)};function x_(e,t){we&&queueMicrotask(()=>{$||!we||t.cancelled||Lr.get(e)!==t||we(j2,e,1)})}function $2(){for(const e of Lr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Lr.clear(),Yi.clear(),Vl.clear(),kf=tu}x.heldFile=e=>{const t=Yi.get(e);return Yi.delete(e),t||null},x.pickRelease=e=>{Yi.delete(e)};const b_=50,v_=256*1024*1024,Q2=32;let kf=tu;x.setDropInlineLimit=e=>{const t=Number(e);kf=!Number.isFinite(t)||t<0?tu:Math.min(Math.floor(t),v_)},x.dropInlineLimit=()=>kf;const Vl=new Set,J2=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=b_)break;if(o.kind!=="file")continue;let l=null;try{l=i(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let f=null;try{f=typeof o.getAsFile=="function"?o.getAsFile():null}catch{f=null}f&&t.push(f)}return t}for(const o of Array.from(e.files||[])){if(t.length>=b_)break;o&&t.push(o)}return t};x.dropFiles=e=>{if($)return 0;const t=J2(e);if(t.length===0)return 0;for(;Vl.size>=Q2;)x.pickEnd(Vl.values().next().value);const r=__++;return Lr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),Vl.add(r),r};const Z2=async(e,t)=>{const r=t.list=t.drop;t.drop=null,Vl.delete(e);const i=t.reading=[],a=t.heldIds;let o=0;const l=(f,s)=>{const u=g_++;Yi.set(u,f),a.push(u),i.push({name:s,bytes:new Uint8Array(0),info:`${u}	${f.size}	`})};for(let f=0;f<r.length&&!(t.cancelled||$);f++){const s=r[f];r[f]=null;const u=String(s.name||""),d=Number(s.size)||0;if(kf===0||d>kf||o+d>v_){l(s,u);continue}try{const p=new Uint8Array(await s.arrayBuffer());if(t.cancelled||$)break;o+=p.length,i.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||$||Lr.get(e)!==t){for(const f of a)Yi.delete(f);return}t.files=i,t.state=1,x_(e,t),x.requestFrame()},Yl=new Map,Df=[],ev=6e4;let tv=1;const w_=e=>{for(let t=Df.length-1;t>=0;t--)if(!(!e&&performance.now()-Df[t].at<ev)){try{URL.revokeObjectURL(Df[t].url)}catch{}Df.splice(t,1)}};window.addEventListener("pagehide",()=>w_(!0));const rv=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";x.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=tv++;return Yl.set(i,{name:rv(e),mime:String(t||""),way:r,parts:[],state:0}),i},x.keepAppend=(e,t)=>{const r=Yl.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],x.requestFrame(),0}},x.keepFinish=e=>{const t=Yl.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,w_(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Df.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){x.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],x.requestFrame()}},x.keepState=e=>{const t=Yl.get(e);return t?t.state:3},x.keepWhere=e=>{const t=Yl.get(e);return t&&t.state===1?t.name:""},x.keepEnd=e=>{Yl.delete(e)},x.setAppState=e=>{let t=-1,r="";const i=()=>{if($)return;const a=x.windowsNow?x.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=x.windowsSaid?x.windowsSaid():"";a===t&&o===r||(t=a,r=o,e(a),x.requestFrame())};x.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const ru=new Map;let kd="",Lf=-1;x.pushToken="",x.pushService="",x.noticeTapped=e=>{kd=String(e),x.requestFrame()};const E_=()=>typeof Notification<"u",y_=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;x.noticeShow=(e,t,r,i,a,o)=>{if(!E_()||Notification.permission!=="granted"){x.log(y_(t,r,i));return}try{const l=new Notification(r,o?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),x.noticeTapped(a)},t&&(ru.get(t)?.close(),ru.set(t,l))}catch{x.log(y_(t,r,i))}},x.noticeCancel=e=>{ru.get(e)?.close(),ru.delete(e)},x.noticeState=e=>{if(!E_())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Lf=-1,Notification.requestPermission().then(t=>{Lf=t==="granted"?1:0,x.requestFrame()},()=>{Lf=0,x.requestFrame()}),1);if(e===2){const t=Lf;return t!==-1&&(Lf=-1),t}return 0},x.noticeText=e=>{if(e===1)return x.pushToken;if(e===2)return x.pushToken?x.pushService:"";if(e!==0)return"";const t=kd;return kd="",t};const ur=[];let qa=[],Co=null;const T_=typeof TextEncoder=="function"?new TextEncoder:null,nu=e=>{if(!e)return 0;if(T_)return T_.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};x.post=(e,t,r)=>{if($||!e)return;const i=ur.length===0,a=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);ur.push([a,o,l,nu(a)+nu(o)+l.length]),i&&(we?queueMicrotask(()=>{$||we(av,0,0)}):x.requestFrame())},x.postTake=()=>(ur.length>0&&(qa=qa.concat(ur.splice(0))),qa.length),x.postPeekBytes=()=>qa.length===0?-1:qa[0][3],x.postNext=()=>(Co=qa.shift()||null,Co?Co[0]:""),x.postJson=()=>Co?Co[1]:"",x.postBytes=()=>Co?Co[2]:new Uint8Array(0),x.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<ur.length;i++)ur[i][0]!==t&&(ur[r++]=ur[i]);ur.length=r,qa=qa.filter(i=>i[0]!==t)},x.autoLaunch=()=>!1,x.setAutoLaunch=()=>!1,x.hotkeySet=()=>!1,x.hotkeyClear=()=>{};const nt=1,R_=2,nv=6,iv=9,av=11,ov=12,lv=13,sv=18,iu=19,fv=20,cv=21,Dd=22,au=23,Pf=26,uv=27,dv=31,pv=30,mv=25;let we=null,A_=0,hv="";const jl=new Set;x.setOutside=e=>(we=e,!0),x.frameAwaiting=(e,t)=>{A_=e,hv=t};function Ke(e,t,r){if(!($||!we)){if(r!==0){const i=e+":"+t;if(jl.has(i))return;jl.add(i)}queueMicrotask(()=>{!$&&we&&we(e,t,r)})}}function Ld(){_v(),Qy()}function _v(){const e=di.devicePixelRatio||1;let t=!1;if(e!==he&&(he=e,t=!0,Yr(),zl=!0),!zl&&Dr)return;zl=!1;const r=J.getBoundingClientRect();Tf=r.left,Rf=r.top,Ki=!0;const i=fr!==r.width||Wt!==r.height;fr=r.width,Wt=r.height;const a=Math.round(fr*he),o=Math.round(Wt*he),l=J.width!==a||J.height!==o;l&&(J.width=a,J.height=o),Z==="webgpu"&&Ue&&(t||i||l)?(Ue.cvOk=!1,Ue.swapOk=!1,pn=!1):(t||i||l)&&(at=!1),y2&&ee===0&&Z0()}const M_=`#version 300 es
${S_("","")}`;function S_(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const F_=`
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
  `,gv=`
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
  `,k_=`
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
`,xv=`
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
  ${k_}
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
  }`,D_=`#version 300 es
${S_(xv,`
    if (vid % 3 != 1) {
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
    }`)}`;function bv(e){return e===df||e===La?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function vv(e){if(e===null)return M_;if(e===-1)return D_;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+D_.slice(t.length)}function L_(e){return e===0||e===7||e===11}function wv(e,t,r=!1){const i=`#version 300 es
`,a=t?L_(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+a+o+Ev.slice(i.length)}const Ev=`#version 300 es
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
  ${F_}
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
      vec2 atlas_sz = vec2(textureSize(u_atlas, 0).xy);
      float layer = max(floor(v_c2.y / atlas_sz.y), 0.0);
      vec2 at = vec2(v_c2.x, v_c2.y - layer * atlas_sz.y);
      vec2 uv = clamp(at + tex, at + 0.5, at + v_c2.zw - 0.5) / atlas_sz;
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
      float outA = clamp(visA * ga + extA, 0.0, 1.0) * cover;
      if (u_through > 1.5) {
        float covA = clamp(visA + extA, 0.0, 1.0) * cover;
        float eraseK = (1.0 - outA > 1e-4 && cover > 1e-4) ? clamp((covA - outA) / (1.0 - outA), 0.0, 1.0) / cover : 0.0;
        o = vec4(0.0, 0.0, 0.0, eraseK);
        return;
      }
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
      if (prog_glass && u_through > 0.5) {
        vec4 b4 = backdrop4(p);
        vec3 g3 = b4.rgb;
        float ga = b4.a;
        float f_clamped = clamp(fade_r, 0.0, 1.0);
        float s3 = f_clamped * f_clamped * (3.0 - 2.0 * f_clamped);
        float s5 = f_clamped * f_clamped * f_clamped * (f_clamped * (f_clamped * 6.0 - 15.0) + 10.0);
        float m_soft = 0.52 * s3 + 0.48 * s5;
        float soft_w = pow(max(m_soft, 0.0), 0.92);
        float ps = soft_w;
        float sat = mix(1.0, v_p.z, ps);
        g3 = max(mix(vec3(luma(g3)), g3, sat), vec3(0.0));
        ga = min(max(ga, max(g3.r, max(g3.g, g3.b))), 1.0);
        float ta = col.a * soft_w;
        g3 = g3 * (1.0 - ta) + col.rgb * ta;
        ga = ga * (1.0 - ta) + ta;
        if (v_c2.x + v_c2.y + v_c2.z > 0.0) {
          float edge = clamp(0.5 + (d + 0.5) * u_scale, 0.0, 1.0);
          float lit = clamp(0.5 + (tail_05 ? sd_bubble_shape(p - 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p - 0.5, v_rect, v_rr), p - 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
          float back = clamp(0.5 + (tail_05 ? sd_bubble_shape(p + 0.5, v_rect, s_rr0, v_pad.w) : notch_cut(sd_rr(p + 0.5, v_rect, v_rr), p + 0.5, v_rect, v_pad)) * u_scale, 0.0, 1.0);
          vec4 w4 = vec4(g3, ga);
          w4 = mix(w4, vec4(1.0), v_c2.x * edge);
          w4 = mix(w4, vec4(1.0), v_c2.y * lit);
          w4 = mix(w4, vec4(1.0), v_c2.z * back);
          g3 = w4.rgb;
          ga = w4.a;
        }
        float dn = mb_dither(p * u_scale) * ps / 255.0;
        if (ga > 0.0 && ga < 1.0) ga = clamp(ga + dn, 0.0, 1.0);
        g3 = clamp(g3 + dn, vec3(0.0), vec3(ga));
        float edge_a = smoothstep(0.0, 0.04, fade_r);
        float visA = a * v_c2.w * edge_a;
        if (u_through > 1.5) {
          float outA = clamp(visA * ga, 0.0, 1.0) * cover;
          float covA = clamp(visA, 0.0, 1.0) * cover;
          float eraseK = (1.0 - outA > 1e-4 && cover > 1e-4) ? clamp((covA - outA) / (1.0 - outA), 0.0, 1.0) / cover : 0.0;
          o = vec4(0.0, 0.0, 0.0, eraseK);
          return;
        }
        o = vec4(g3, ga) * visA;
        return;
      }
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
  }`,Pd=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,Ud=`#version 300 es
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
  }`,yv=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,Tv=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${F_}
  ${gv}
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
  }`,Cd=`#version 300 es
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
  }`,Nd=`#version 300 es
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
  }`,P_=`#version 300 es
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
  ${k_}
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
  }`;function ou(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function er(e,t,r){const i=ou(n.FRAGMENT_SHADER,t),a=n.createProgram();return n.attachShader(a,e),n.attachShader(a,i),n.linkProgram(a),{p:a,vs:e,fs:i,label:r}}function No(e){const{p:t,vs:r,fs:i,label:a}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const o=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&kn){for(const[s,u]of kn)if(u===r){kn.delete(s),n.deleteShader(u);break}}const f=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${a}: ${l}${f}${o||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function sn(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function Rv(){if($l(),Uf(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of wt)sn(e,n);for(const e of Or)sn(e,n);for(const e of[nn,an,Sr,Fr])sn(e,n);ue&&ue.pending&&(sn(ue.pending,n),ue.pending=null),Cf(Ga,n)}wt=new Array(fi).fill(null),Or=new Array(Fn+1).fill(null),nn=null,an=null,Sr=null,Fr=null,zt=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===ee)){if(lu(t.prewarmTimer,t.prewarmIsIdle),fu(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])sn(r,t.gl);for(const r of t.pendingPostProgs||[])sn(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])sn(r,t.gl);t.veil&&t.veil.pending&&(sn(t.veil.pending,t.gl),t.veil.pending=null),Cf(t.pendingFences,t.gl),su(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(fi).fill(null),t.pendingPostProgs=new Array(Fn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function lu(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function su(e=Ln,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===Ln&&(Ln=null)}}function $l(){lu(Xi,Na),Xi=0,Na=!1,De&&De.drawFence&&Nn(De.drawFence,!0),De=null,Ie=null,Qt=0,zi=!1,Ca=!1,su(Ln,n)}function fu(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function Uf(){fu(Xt,ee===0?null:ae[ee]?.win),Xt=0}function Cf(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function Id(){pr=null,on++,ee===0&&(dr(qe),qe=void 0,m0()),kn=null,$l(),Uf(),Cf(Ga,n),sr=0,ko=0,Wi=!1,kt=!1,ln=-1,qi=0,zt=[],wt=new Array(fi).fill(null),Or=new Array(Fn+1).fill(null),nn=null,an=null,Sr=null,Fr=null}const Io=e=>e>=0&&e<=11||e===16,Bd=e=>e===df||e===La||e===pf;function cu(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return df;const r=c[e+11];return r>.106?La:r<=.104?pf:df}const U_=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:La},{type:"kind",idx:pf},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],C_=[11,8,6,pf,La,"post5","post6","ad","peak",5],N_=e=>{const t=C_.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?C_.length:t},Od=U_.slice().sort((e,t)=>N_(e)-N_(t)),I_=3,Av=4,Mv=8,Sv=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,Ka=80,Gd=12,Xd=8,Fv=48,Bo=12,B_=200,O_=20,G_=100,zd=2e4,Nf=5e3,X_=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,kv=400,Dv="invar-cold-first-draw",Lv=[0,1,2,3,4,5,6,7,8,9,10,11,16,df,La,pf,tn],Pv=Tv.slice(16);function ji(){return Ol||(Ol=ou(n.VERTEX_SHADER,yv)),Ol}function Uv(e){const t=bv(e);return t===null?ci:(kn||(kn=new Map),kn.has(t)||kn.set(t,ou(n.VERTEX_SHADER,vv(t))),kn.get(t))}function Wd(e){const t=e>Pa?Bc[e-Pa-1]:e===ud?1:e===Pa?16:e===tn?-1:e,r=e>tn,i=wv(t,r,ee===0&&!!qe),a=er(Uv(t),i,"kind "+t+(r?" short clip":""));return a.idx=e,a.kind=t,a}function qd(e){const t=er(ji(),`#version 300 es
#define POST_MODE ${e}
`+Pv,"post "+e);return t.postMode=e,t}function Cv(e){const t=No(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return Lt(t),ft=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:ht-1,adCurSent:-1}}function Nv(e){const t=No(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return Lt(t),ft=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const Kd=e=>e>=0&&(Io(e)||Bd(e))?e:tn;function uu(e,t=!1){let r=Ft[e];if(r)return r;const i=wt[e]||Wd(e);return wt[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=Cv(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,wt[e]=i):r&&(Ft[e]=r),r}function Hd(e){let t=Oi[e];if(t)return t;const r=Or[e]||qd(e);return Or[e]=null,t=Nv(r),t&&(Oi[e]=t),t}function z_(){if(Ua)return!0;const e=nn||er(ci,Pd,"flat");nn=null;const t=No(e);return t?(Ua=t,mf=n.getUniformLocation(t,"u_vp"),!0):!1}function W_(){if(Bi)return!0;const e=an||er(ci,Ud,"rect");an=null;const t=No(e);return t?(Bi=t,hf=n.getUniformLocation(t,"u_vp"),_f=n.getUniformLocation(t,"u_scale"),gf=n.getUniformLocation(t,"u_top"),xf=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function q_(){if(bi)return!0;const e=Sr||er(ji(),Nd,"adaptive");Sr=null;const t=No(e);if(!t)return!1;bi=t,un={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])un[r]=n.getUniformLocation(t,r);return!0}function K_(){if(vi)return!0;const e=Fr||er(ji(),Cd,"ad_peak");Fr=null;const t=No(e);if(!t)return!1;vi=t,ra={};for(const r of["u_bd","u_map","u_uvc","u_box"])ra[r]=n.getUniformLocation(t,r);return!0}function Iv(e,t,r,i){if(t!==6||i)return 0;const a=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let f=Math.min(Math.max((a-.08)/.08,0),1);f=f*f*(3-2*f);let s=Math.min(Math.max((c[e+11]-.72)/.08,0),1);s=1-s*s*(3-2*s);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let _=Math.min(Math.max((p-16)/12,0),1);_=_*_*(3-2*_);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*_*o*Math.max(l,f*s)}function Ql(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const a=e/(1<<i),o=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(a*a-o,0))}}function Vd(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const a=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(a*1.35,i*.1015625))}return Math.pow(i,t/r)}function du(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function Bv(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const i=du(t,c[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,c[e+17])))}if(c[e+55]!==0){const i=du(t,c[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,c[e+19])))}if(c[e+57]!==0){const i=du(t,c[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,c[e+16])))}if(c[e+59]!==0){const i=du(t,c[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,c[e+18])))}return r}function H_(e,t,r){const i=t===5&&c[e+7]<0,a=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,f=l&&c[e+11]>.01&&o<.1?1.2:o;let s=Iv(e,t,f,l),u=s>.005,d=u?14:0,p=Math.min(Math.max((f-1.5)/1.5,0),1);p=p*p*(3-2*p);const _=Math.min(s/.1,1),m=f*(1-_*(1-p))*r;let h=0;for(m>=2.4&&(h=1);h<3&&m/(1<<h+1)>=2;)h++;u&&h===0&&r>=2&&(h=1),a&&(m>=2.5&&h<2?h=2:h===0&&m>.5&&(h=1)),h>=3&&(u=!1,s=0,d=0);const g=m/(1<<h),b=h>0?.75*(1-Math.pow(.25,h))/3+1/6:0,v=Math.sqrt(Math.max(g*g-b,0));return{isContained:i,isProgressive:a,isClearLiq:l,blur:f,dualW:s,isDual:u,dualWsp:d,sp:m,k:h,sg:v}}function Yd(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:Kd(e)}function If(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const a=c[e],o=c[e+1],l=c[e+2],f=c[e+3],s=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&f>0&&s<d&&u<p&&a>=-32768&&o>=-32768&&a+l<=32768&&o+f<=32768&&s>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const _=(i?1:0)+.5/t+.125,m=a-s-_,h=o-u-_,g=d-(a+l)-_,b=p-(o+f)-_,v=1+2/t;for(let E=0;E<4;E++){const y=c[e+24+E];if(y===0)continue;const w=1.25*y;if(!(w>0&&w<=32768&&c[e+28+E]===1))return!1;const A=E===0||E===3?m:g,R=E<2?h:b;if(A>w||R>w)continue;const M=Math.max(w-A,0),F=Math.max(w-R,0);if(!(w>v&&M*M+F*F<(w-v)*(w-v)))return!1}return!0}function Ov(e,t){if(Ul[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(L_(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function Oo(e,t,r){if(t===void 0)return e;const i=wt[e];return Ft[e]||i&&(!Ft[t]||r.includes(i))?e:t}function V_(e,t){const r=t<0,i=r?-t:t;if(r?Oi[i]:Ft[i])return!1;const a=r?Or:wt,o=a[i]||(a[i]=r?qd(i):Wd(i));return e.push(o),!0}function Y_(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==tn)}function pu(e,t){if(t&&e.some(Y_))return;const r=e.links;for(;r.length&&!(V_(e,r.shift())&&t););r.length||(e.links=null)}function jd(e,t,r=!1){if(e<=0)return[];if(Gl&&Bi&&Ua&&(!ue.pending||ue.prog))return ln=qr,qi=t,zt=[],zt;if(ln===qr&&qi===t){if(zt.length){let w=0;for(let A=0;A<zt.length;A++){const R=zt[A];R&&!R.done&&(zt[w++]=R)}zt.length=w}return!ue.prog&&ue.pending&&!ue.pending.done&&!zt.includes(ue.pending)&&zt.push(ue.pending),zt.links&&pu(zt,r),zt}const i=[];!ue.prog&&ue.pending&&!ue.pending.done&&i.push(ue.pending);let a=!1,o=!1,l=0,f=0,s=!1,u=!1,d=!1,p=!1;const _=w=>{w&&!w.done&&i.push(w)},m=[];let h=0;const g=(w,A=-1)=>{if(Ft[w])return;const R=1<<w;l&R||(l|=R,m.push(w)),!(h&R)&&(A<0||!Ov(w,A))&&(h|=R)},b=w=>{w>=0&&Ft[w]||(r?(i.links||=[]).push(w):V_(i,w))},v=w=>{if(Oi[w])return;const A=1<<w;f&A||(f|=A,b(-w))},E=w=>{bi||(Sr||(Sr=er(ji(),Nd,"adaptive")),d||(d=!0,_(Sr))),w&&!vi&&(Fr||(Fr=er(ji(),Cd,"ad_peak")),p||(p=!0,_(Fr)))},y=x.env("INVAR_BLUR_FUSED")!=="0"&&!(qe&&ee===0);for(let w=0;w<e;w++){const A=w*P,R=Math.round(c[A+5]);if(R===12)continue;if(R===14){const F=Math.abs(c[A+7]);if(F>0){const{k:S,sg:k}=Ql(F*t,3,!1);S>=1&&v(1),k>.3&&v(2)}continue}const M=c[A+20]|0;if(R===8){g(8);const F=c[A+7]*t;if(F>.25){const{k,sg:U}=Ql(F,2,!0);k>=1&&v(1),U>.3&&v(2)}const S=yp(w,e);for(let k=w+1;k<=w+S;k++){const U=Math.round(c[k*P+5]);U===5||U===6||U===8||U===9||U===12||U===14||U===15||(c[k*P+20]|0)<0||g(Io(U)?U:tn)}w+=S}else if(R===15)g(4);else if(M<0){if(R===6?g(cu(A),A):g(Kd(R)),R===5||R===6){const F=H_(A,R,t);if(F.isDual){v(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,k=.75*(1-1/64)/3+1/6,U=Math.sqrt(Math.max(S*S-k,0));F.k===1&&U>=Hf&&y&&v(8),U>.3&&v(6),F.sg>(F.k>0?.55:.3)&&v(2),v(5)}else if(F.isProgressive){(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0)&&v(3);let S=0;for(let k=1;k<=F.k;k++){v(1);const U=Vd(F.sp,k,F.k),K=S+.75*(1<<2*k-2),D=Math.max(U*U-K,0),I=Math.sqrt(D)/(1<<k);I>.3&&(y&&I<=cp&&v(7),(!y||I>up)&&v(2)),S=Math.max(K,U*U)}v(4)}else{const S=F.isContained&&(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0);S&&v(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=Hf)&&y?(v(8),F.k>=3&&v(1)):F.k>=1&&v(1),F.sg>.3&&v(2)}if(mr>0&&R===6&&c[A+14]<-.5&&!(c[A+7]<=.1&&c[A+11]<.12)){const S=.2126*c[A+8]+.7152*c[A+9]+.0722*c[A+10];E(c[A+11]>=.05&&S<.35)}}}else if(R===6)g(tn);else if(M===0&&R===0&&ic(w))!Bi&&!s&&(s=!0,an||(an=er(ci,Ud,"rect")),_(an));else{const F=M===0?Yd(R,A):Kd(R);M===0&&F===16&&If(A,t)?a=!0:M===0&&F===1&&If(A,t)?o=!0:g(F,M===0&&F!==La?A:-1),M===0&&R===0&&!Ua&&!u&&(u=!0,nn||(nn=er(ci,Pd,"flat")),_(nn))}}for(const w of m)b(h&1<<w?w:Oo(w,Ul[w],i));if(a&&!(l&65536)&&b(Oo(16,Pa,i)),o&&!(l&2)&&b(Oo(1,ud,i)),i.links&&pu(i,!0),!Gl){let w=!bi||!vi;if(!w){for(const A of Lv)if(!Ft[A]){w=!0;break}}if(!w){for(let A=1;A<=Fn;A++)if(!Oi[A]){w=!0;break}}w||(Gl=!0)}return ln=qr,qi=t,zt=i,i}const $d=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),tr=()=>$d(Bl),Jl=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function Go(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),Ga.push(e),e}catch{}return Nn(e,!0),e}function Nn(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=Ga.indexOf(e);r>=0&&Ga.splice(r,1)}e.signaled=!0,e.failed=t}function Xo(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(Nn(e,t!==n.SIGNALED),!0)}function mu(e){if(tr()||!Jl()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const a=e[i];a&&!a.done&&!a.fence&&(t||(t=[]),t.push(a))}if(!t)return;const r=Go();for(let i=0;i<t.length;i++)t[i].fence=r}function Qd(e){return!e||e.done?!0:(e.ready=tr()?!!n.getProgramParameter(e.p,Bl.COMPLETION_STATUS_KHR):Xo(e.fence),e.ready)}let Jd=!1,hu=null;function j_(){!Jd||ee!==0||(Jd=!1,hu&&Nn(hu,!1),hu=tr()&&Jl()&&Bf()?Go():null)}function Zd(e){return Qd(e)?!e||e.done||ee!==0||Xo(hu):!1}function ep(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(ee===0&&(Jd=!0),r.idx!==void 0?uu(r.idx):r.postMode!==void 0?Hd(r.postMode):r.label==="rect"?W_():r.label==="flat"?z_():r.label==="adaptive"?q_():r.label==="ad_peak"?K_():r.label==="veil"&&xg())}}function tp(){return!!((tr()||Jl()&&typeof requestIdleCallback=="function")&&ct<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function $_(e){return e===0&&Ie.nonKhrEligible&&Ie.items===Od&&!qe}function Bf(){return!!((tr()||Jl())&&ct<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!Ei&&Rn===null)}function Q_(){return!tr()&&Jl()&&Bf()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function J_(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function Gv(){if(!Q_())return null;try{const e=x.renderInfo();if(typeof e=="string"&&X_.test(e))return J_();ee===0&&Ie&&typeof e=="string"&&Sv.test(e)&&(Ie.nonKhrEligible=!0)}catch{}return null}function Zl(){return document.hidden||Ed||yd||window.closed}function dr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function Xv(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,dr(e))};try{const a=globalThis.navigator?.locks;return a?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},Nf),a.request(Dv,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return i();if(Zl()||t.done||Mn()?.isContextLost()){dr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,Nf)}catch{return i()}return new Promise(f=>{r.release=f})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function zv(e,t){const r=e.find(Y_);if(!r)return!1;if(!Xv(t,r))return!0;const i=r.postMode!==void 0,a=!i&&!r.prepared&&(Bd(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=i?Hd(r.postMode):uu(r.idx,a);if(n.isContextLost())return!1;try{if(o&&Gi&&Il&&Me&&Z_(r,o,i,a)&&!n.isContextLost()){const l=Go();if(!l.failed)return l.draw=!0,l.vertexOnly=a,t.fence=l,t.started=performance.now(),!0}}catch{}return qe=null,!1}finally{t.fence||dr(t)}}function Z_(e,t,r,i,a=!1){let o,l=!0;try{if(n.activeTexture(n.TEXTURE0),a&&!r){if(Ln||(Ln=Mu(n.RGBA8,1,1,!0)),o=Ln,!o)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,o.fb)}else if(o=Mu(r?n.RGB10_A2:n.RGBA8,1,1,!0),!o)return!1;n.bindTexture(n.TEXTURE_2D,Me),n.bindTexture(n.TEXTURE_2D_ARRAY,Ar);for(let u=1;u<=5;u++)n.activeTexture(n.TEXTURE0+u),n.bindTexture(n.TEXTURE_2D,Me);if(n.bindVertexArray(Gi),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),je({t:Me,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}n.enable(n.BLEND),n.viewport(0,0,1,1);const f=new Float32Array(P);f.set([0,0,1,1,0,Bd(e.kind)?6:e.kind,0,1,1,1,1,1]),f.set([0,0,1,1],16),ft!==t.p&&(Lt(t.p),ft=t.p),ug(f);const s=t.u;n.uniform2f(s.u_vp,1,1),n.uniform1f(s.u_scale,1),n.uniform1f(s.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Dn||Me)}return!0}finally{o&&l&&(n.deleteFramebuffer(o.fb),n.deleteTexture(o.t)),Yf(),n.bindTexture(n.TEXTURE_2D,null),yi()}}function zo(){return kt=!0,ut=!0,eg(ee,on),!1}function eg(e,t){if($||Xt)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:a=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(a):0;if(!r)return;const i=r(()=>{let a=!1;me(e,()=>{if(!($||on!==t||Xt!==i)){if(Xt=0,!n||!pn||n.isContextLost&&n.isContextLost()){e===0&&dr(qe),sr=0,ko=0,Wi=!1,kt=!1,a=!0;return}Dm(!0)&&ip(),!Xt&&!kt&&(a=!0)}}),a&&ki()});Xt=i}function qt(e,t,r){if(Xi)return;const i=a=>{me(e,()=>{on===t&&(Xi=0,Na=!1,Wv(e,t,a))})};r>0?typeof setTimeout=="function"&&(Na=!1,Xi=setTimeout(i,r)):typeof requestIdleCallback=="function"?(Na=!0,Xi=requestIdleCallback(i,{timeout:Fv})):typeof setTimeout=="function"&&(Na=!1,Xi=setTimeout(i,Bo))}function In(){Ie&&(Ie.nonKhrEligible=!1),De&&De.drawFence&&Nn(De.drawFence,!0),De=null,Qt=0,su(Ln,n),ki(!0)}function rp(){for(const e of Bc)if(Ft[Ul[e]]&&!Ft[e]&&!wt[e])return e;return-1}function np(e,t){return Ie.cursor<t||e&&rp()>=0}function _u(){su(Ln,n),Ca=!1}function Wv(e,t,r){if($||!n||!Ie||on!==t||!tp()||n.isContextLost&&n.isContextLost()){$l();return}const i=!tr();if(i){if(!$_(e)){In();return}if(Xt||kt){Ca=!1;return}}else if(Xt){qt(e,t,Xd);return}const a=i?Math.min(Ie.items.length,I_):Ie.items.length;if(De&&De.phase!=="draw"){if(De.phase==="drawWait"){const d=De.drawFence;let p=!1;try{p=Xo(d)}catch{In(),$l();return}if(!d||d.failed){In();return}if(!p){if(++Qt>=G_){In();return}qt(e,t,Qt>=O_?B_:Bo);return}De=null,Qt=0,np(i,a)?(zi=typeof requestIdleCallback=="function",qt(e,t,Gd)):_u(),ki(!0);return}const u=De.type==="kind"?wt[De.idx]:De.type==="post"?Or[De.mode]:De.peak?Fr:Sr;if(u&&u===De.pend&&!u.done){let d=!1;try{d=Qd(u)}catch{In(),$l();return}if(i&&(!u.fence||u.fence.failed)){In();return}if(!d){if(++Qt>=G_){i&&In();return}qt(e,t,Qt>=O_?B_:Bo);return}if(i&&De.type==="kind"&&!Ft[De.idx]){De.phase="draw",Qt=0,zi=typeof requestIdleCallback=="function",qt(e,t,0);return}}else if(i&&De.pend?.fence?.failed){In();return}De=null,Qt=0,np(i,a)?(zi=typeof requestIdleCallback=="function",qt(e,t,Gd)):i&&_u(),ki(!0);return}if(zi&&(zi=!1,typeof requestIdleCallback=="function")){qt(e,t,0);return}const o=u=>{if((Ie.retries=(Ie.retries||0)+1)>=Mv){Ca=!1,Ie.retries=0;return}qt(e,t,u)};if(i){if(!r||typeof r.timeRemaining!="function"){qt(e,t,0);return}if(Zl()||r.didTimeout||r.timeRemaining()<Av){o(Ka);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!Ie.checked){try{if(X_.test(x.renderInfo()))return}catch{return}Ie.checked=!0}if(vt.size||l<Ie.wheelUntil){i?o(Ka):qt(e,t,Ka);return}const f=l-wf;if(i&&f<Ka){o(Math.ceil(Ka-Math.max(0,f)));return}if(!i&&f>0&&f<Xd){qt(e,t,Math.ceil(Xd-f));return}if(i&&De&&De.phase==="draw"){if(Ei){o(Ka);return}const{idx:u,pend:d}=De;if(Ft[u]||!wt[u]||wt[u]!==d){De=null,Qt=0,np(i,a)?(zi=typeof requestIdleCallback=="function",qt(e,t,Gd)):_u(),ki(!0);return}try{const p=uu(u);if(!n||n.isContextLost()){In();return}if(p&&Gi&&Il&&Me&&Z_(d,p,!1,!1,!0)&&!n.isContextLost()){const _=Go();if(!_.failed&&_.sync){De.phase="drawWait",De.drawFence=_,Qt=0,Ie.retries=0,qt(e,t,Bo);return}}}catch{}In();return}const s=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const u=Ie.cursor<a?-1:i?rp():-1;if(Ie.cursor>=a&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Ie.items[Ie.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!Ft[Pa]||Ft[0]||wt[0]||Ft[16]||wt[16])&&(p=0),Ft[p]||wt[p])continue;const _=Wd(p);if(wt[p]=_,i){if(mu([_]),!_.fence||_.fence.failed||!_.fence.sync){In();return}Ie.retries=0}else s();De={type:"kind",idx:p,pend:_},Qt=0,qt(e,t,Bo);return}else if(d.type==="post"){if(Oi[d.mode]||Or[d.mode])continue;const p=qd(d.mode);Or[d.mode]=p,s(),De={type:"post",mode:d.mode,pend:p},Qt=0,qt(e,t,Bo);return}else{if(d.peak?vi||Fr:bi||Sr)continue;const p=d.peak?Fr=er(ji(),Cd,"ad_peak"):Sr=er(ji(),Nd,"adaptive");s(),De={type:"ad",peak:d.peak,pend:p},Qt=0,qt(e,t,Bo);return}}i&&_u()}function ip(){$||!Do||!Ie||Ca||!tp()||!tr()&&(!$_(ee)||Xt||kt||Ie.cursor>=I_&&!De&&rp()<0)||(Ca=!0,qt(ee,on,Ka))}let Pr=null;function ap(e){Pr&&Pr.u.u_img_mips&&n.uniform1i(Pr.u.u_img_mips,e>0?e:1)}function Wo(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function gu(){return Xe&&Qe&&Le&&Qe===Le[0].fb?le[1]:0}function tg(){return Qe!=null&&(Ur.includes(Qe)||Le&&Qe===Le[0].fb)?1:0}function es(e){const t=uu(e);if(!t)return;Pr=t;const r=t.gen!==ht,i=!!t.u.u_ad_cur&&t.adCurSent!==mn;if(ft===t.p&&!r&&!i)return;if(ft!==t.p&&(ft=t.p,Lt(t.p)),!r){i&&(t.adCurSent=mn,n.uniform1i(t.u.u_ad_cur,mn));return}t.gen=ht;const a=t.u,o=Un(),l=Cn(),f=ui();if(a.u_vp&&n.uniform2f(a.u_vp,Va>0?Va:o/f,Ya>0?Ya:l/f),a.u_origin&&n.uniform2f(a.u_origin,qo,Ko),a.u_scale&&n.uniform1f(a.u_scale,f),a.u_blur_layer&&n.uniform1i(a.u_blur_layer,tg()),a.u_gamut){const s=Je?1:0;n.uniform1f(a.u_gamut,s),t.gamutSent=s}a.u_top&&n.uniform1f(a.u_top,ja>0?ja:l-gu()),a.u_map&&n.uniform4fv(a.u_map,Ot),a.u_uvc&&n.uniform4fv(a.u_uvc,xt),a.u_gb&&n.uniform4fv(a.u_gb,qf),a.u_shape&&n.uniform4fv(a.u_shape,lp),a.u_rad&&n.uniform4fv(a.u_rad,sp),a.u_n&&n.uniform1i(a.u_n,Kf),a.u_through&&n.uniform1f(a.u_through,gi),a.u_glight&&n.uniform2f(a.u_glight,Math.cos(nr),Math.sin(nr)),a.u_ad_box&&n.uniform4fv(a.u_ad_box,wi),a.u_ad_n&&n.uniform1i(a.u_ad_n,ds),a.u_ad_cur&&(t.adCurSent=mn,n.uniform1i(a.u_ad_cur,mn))}let ts=0;function op(){$||ts||typeof setTimeout!="function"||(ts=setTimeout(()=>{ts=0,!$&&vh()},kb))}function Of(e,t,r=Ae,i=!0){Mt(e);const a=e.createTexture();if(!a)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,a),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,r,r,Math.max(1,t));let o=e.isContextLost()===!0;for(let l=0;l<8&&!o;l++){const f=e.getError();if(typeof f!="number"||f===e.NO_ERROR)break;o=!0}return o?(e.deleteTexture(a),Mt(e),i&&op(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a)}function rg(e,t,r,i){const a=vf?Ae:4096,o=od(a,r);let l=o;for(;l>0;){const f=Of(e,t,l,!1);if(f)return l!==Ae&&(Ae=l,x.log("invar webgl2 atlas side="+l+" (desired="+a+" initial="+o+" max2d="+r+" max3d="+i+")")),f;if(e.isContextLost()===!0)break;l=ld(l,i)}return op(),null}function Ha(){if(n=u_(J).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");fw(n),Id(),Bl=n.getExtension("KHR_parallel_shader_compile"),Ie={items:U_,cursor:0,checked:!1,wheelUntil:0},md=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256;const e=n.getParameter(n.MAX_TEXTURE_SIZE)|0,t=n.MAX_3D_TEXTURE_SIZE?n.getParameter(n.MAX_3D_TEXTURE_SIZE)|0:0;Ji=e||2048,Ep.delete(n);try{const r=Sg();r&&Ep.set(n,r)}catch{}n.activeTexture(n.TEXTURE0),Ar=ee===0&&_t===1?rg(n,_t,e,t):Of(n,_t,Ae),Re=null,it=null,at=!1,Cr=!1,Ft=new Array(fi).fill(null),Oi=new Array(Fn+1).fill(null),Gl=!1,Ua=null,mf=null,jf=-1,$f=-1,Bi=null,hf=_f=gf=xf=null,bi=null,vi=null,Ol=null,pd=null,Pr=null,Td={},un={},ra={},ci=ou(n.VERTEX_SHADER,M_),an=er(ci,Ud,"rect"),nn=er(ci,Pd,"flat"),ue=wu(),ht++,ft=null,ms(),bf=null,Gi=n.createVertexArray(),n.bindVertexArray(Gi),Oc=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Oc),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),Dn=null,Nl=0,Il=sg(16,1),Me=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Me),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),vo=!1,bo=!1,Je=0,Sl()}let ye=null,$i=0,Qi=0,pt=null,Et=null,Bn=0,On=0,qo=0,Ko=0,Va=0,Ya=0,ja=0;const xu=4,ng=8,qv=64;function Kv(e,t){const r=Math.min(t-1,e+ng+1);for(let i=e+1;i<=r;i++){const a=Math.round(c[i*P+5]);if(a===15)return i>e+1;if(a!==0||c[i*P+20]!==0)return!1}return!1}function ig(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<P;t++)if(c[e+t]!==0)return!1;return!0}function ag(e,t,r=!1){const i=Math.min(t-1,e+(r?qv:ng)+1);for(let a=e+1;a<=i;a++){const o=a*P,l=Math.round(c[o+5]);if(l===15){if(r){for(let s=40;s<60;s++)if(c[o+s]!==0)return-1}return a}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||c[o+20]!==0)return-1}return-1}let fn=[null,null,null,null],Ur=[null,null,null,null],Gf=0,Xf=0,Le=null,Gn=0,Xn=0,pr=null;function og(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*P;if(c[i+5]!==0&&c[i+5]!==2||c[i+23]!==0||c[i+32]!==0||c[i+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*P*4,(t-e-1)*P)}function lg(e,t,r,i,a){const o=r/a,l=i/a,f=Math.fround(a);if(e.length!==t.length||t.length%P!==0)return!1;const s=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=P){const _=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=s[p+60]!==0||s[p+61]!==0||s[p+62]!==0||s[p+63]!==0,h=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,g=s[p+44]!==0||s[p+45]!==0||s[p+46]!==0||s[p+47]!==0;if(_!==m||h!==g)return!1;for(let b=0;b<P;b++){const v=s[p+b],E=u[p+b];if(Number.isNaN(v)||Number.isNaN(E))return!1;if(b===0){if(!(Math.abs(E-(v+o))<=d))return!1}else if(b===1){if(!(Math.abs(E-(v+l))<=d))return!1}else if(b>=16&&b<=19){const y=b&1?l:o;if(Math.abs(v)>=1e8){if(t[p+b]!==e[p+b])return!1}else{if(!(Math.abs(E-(v+y))<=d))return!1;const w=b&1?i:r,A=v*a,R=E*a,M=b<18,F=M?Math.ceil:Math.floor;if(F(R-.5)-F(A-.5)!==w)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let k=-1;k<=1;k++){const U=Math.fround((S+k+.5)/f),K=Math.fround((S+w+k+.5)/f);if((M?U>=v:U<=v)!=(M?K>=E:K<=E))return!1}}}else if(b>=40&&b<=43){const y=b&1?l:o;if(h){if(Math.abs(v)>=1e8){if(t[p+b]!==e[p+b])return!1}else if(!(Math.abs(E-(v+y))<=d))return!1}else if(t[p+b]!==e[p+b]&&!(Math.abs(E-(v+y))<=d))return!1}else if(b>=60&&b<=63){if(_){const y=b&1?l:o;if(Math.abs(v)>=1e8){if(t[p+b]!==e[p+b])return!1}else if(!(Math.abs(E-(v+y))<=d))return!1}}else if(b===33||b===34){const y=b===33?o:l;if(t[p+b]!==e[p+b]&&!(Math.abs(E-(v+y))<=d))return!1}else if(b===52||b===54||b===56||b===58){const y=b===56||b===58?o:l;if(u[p+b+1]!==0||s[p+b+1]!==0){if(!(Math.abs(E-(v+y))<=d))return!1}else if(t[p+b]!==e[p+b])return!1}else if(t[p+b]!==e[p+b])return!1}}return!0}function Hv(e,t,r,i){const a=pr;if(!a||a.gamutP3!==(Je?1:0)||a.tw!==t||a.th!==r||a.sc!==i||a.sigma!==e.sigma||a.w!==e.w||a.h!==e.h||a.blPyW!==Gn||a.blPyH!==Xn||!Le?.[a.k]?.t||a.k!==Ql(e.sigma*i,3,!1).k||a.bits.length!==e.bits.length)return!1;if(a.px0===e.px0&&a.py0===e.py0&&a.pb0===e.pb0){for(let s=0;s<a.bits.length;s++)if(a.bits[s]!==e.bits[s])return!1;return!Qf()}if(x.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const o=e.px0-a.px0,l=e.py0-a.py0;return e.pb0-a.pb0!==-l?!1:lg(a.bits,e.bits,o,l,i)&&!Qf()}let Ji=2048;function sg(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const fg=new WeakMap;function Lt(e){n.useProgram(e),bf=e}function cg(e){const t=bf;if(!t)return;let r=fg.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},fg.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function ug(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Il),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),cg(0)}const tt=new Float32Array(P);function zf(e,t){if(!(Le&&Gn>=e&&Xn>=t)){if(pr=null,Le&&n)for(const r of Le)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Gn=Math.min(Math.max(Un(),e),Math.ceil(Math.max(e,Gn)/256)*256),Xn=Math.min(Math.max(Cn(),t),Math.ceil(Math.max(t,Xn)/256)*256),Le=[];for(let r=0;r<4;r++)Le.push(zn(n.RGBA8,Gn+(1<<r)-1>>r,Xn+(1<<r)-1>>r));Le.push(zn(n.RGBA8,Gn,Xn));for(let r=1;r<4;r++)Le.push(zn(n.RGBA8,Le[r].w,Le[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function dg(e){return e>0?Le[4+e]:Le[4]}function Vv(e,t,r){if(Gf!==t||Xf!==r){if(n)for(let i=0;i<xu;i++)fn[i]&&(n.deleteTexture(fn[i]),fn[i]=null),Ur[i]&&(n.deleteFramebuffer(Ur[i]),Ur[i]=null);else fn=[null,null,null,null],Ur=[null,null,null,null];Gf=t,Xf=r}if(!fn[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),fn[e]=i,Ur[e]=a}}let yt=dd(),rs=0,cn=new Int32Array(256),Pt=new Int32Array(64);const Zi=[0,0,0,0];let ea=0,ta=0,ns=0;const pg=new Float32Array(32),mg=new Float32Array(32),Yv=new Float32Array(36),Wf=new Float32Array(36);let $a=0;const Ot=new Float32Array(4),xt=new Float32Array(4),qf=new Float32Array(4),lp=new Float32Array(32),sp=new Float32Array(32);let Kf=0,gi=0,bu=!1;function zn(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:a,w:Math.max(1,t),h:Math.max(1,r),format:e}}const fp=180,Hf=1.5,cp=3.5,hg=32768,up=1.45,Tt=16,vu=32,jv=.42,$v=64,xi=32,_g=.09,gg=.5;function dp(){const e=[];for(let t=0;t<Tt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let bi=null,un={},vi=null,ra={},na=[null,null],ia=[null,null],aa=null,Ho=null,Vo=0,He=dp(),is=0,dn=0,oa=!1,Qa=0,as=0,mr=1,os=0,ls=!1,ss=!1;function wu(){const e=[];for(let t=0;t<xi;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ue=wu();function Qv(){for(const e of ue.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function Jv(){if(!ue.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,xi,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),ue.tex[e]=t,ue.fb[e]=r}ue.cur=0}}function xg(){if(ue.prog)return;const e=ue.pending;ue.pending=null;const t=No(e||er(ji(),P_,"veil"));if(t){ue.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ue.U[r]=n.getUniformLocation(t,r)}}function pp(e,t){if(mr<0)return;if(mr===0){for(let i=0;i<e;i++){const a=i*P;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||!(c[a+6]>0))continue;const l=ue.slots.findIndex(f=>f.who===c[a+6]);l>=0&&(c[a+6]=-(l+1),Vt=-1)}return}let r=!1;for(let i=0;i<e;i++){const a=i*P;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||c[a+6]===0)continue;if(c[a+6]<0){const s=Math.round(-c[a+6])-1;s>=0&&s<xi&&(ue.slots[s].seen=t);continue}r=!0;const l=c[a+6];let f=ue.slots.findIndex(s=>s.who===l);if(f<0){let s=1/0;for(let u=0;u<xi;u++){const d=ue.slots[u];if(d.who===0){f=u;break}d.seen!==t&&d.seen<s&&(s=d.seen,f=u)}if(f<0)continue;Object.assign(ue.slots[f],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ue.slots[f].seen=t,c[a+6]=-(f+1),Vt=-1}r&&!gt()&&(!ue.prog&&!ue.pending&&(ue.pending=er(ji(),P_,"veil")),Jv())}function Zv(e,t,r,i,a,o,l=null){if(mr<=0||!pt||!ue.tex[0])return;const f=c[e*P+20];let s=!1,u=!1;for(let d=t;d<r;d++){const p=d*P,_=Math.round(c[p+5]);if((_===5||_===6)&&c[p+20]<0&&c[p+20]!==f){if(!l)break;u=!0;continue}if(_!==7||c[p+23]>=0||c[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(f|0):m<0)continue;const h=Math.round(-c[p+6])-1;if(h<0||h>=xi)continue;const g=ue.slots[h];if(g.updated===o)continue;if(!s){if(!ue.prog&&(xg(),!ue.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,ue.fb[ue.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.fb[1-ue.cur]),n.blitFramebuffer(0,0,xi,1,0,0,xi,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ue.fb[1-ue.cur]),n.viewport(0,0,xi,1),n.enable(n.SCISSOR_TEST),Lt(ue.prog),ft=ue.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,pt),n.uniform1i(ue.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]),n.uniform1i(ue.U.u_prev,1),n.uniform4fv(ue.U.u_map,Ot),n.uniform4fv(ue.U.u_uvc,xt),s=!0}const[b,v,E,y]=Cl(c,p);n.scissor(h,0,1,1),n.uniform4f(ue.U.u_box,b,v,E,y),n.uniform4f(ue.U.u_ink,c[p+8],c[p+9],c[p+10],1),n.uniform4f(ue.U.u_param,g.isNew?1:0,a,h,_g),n.drawArrays(n.TRIANGLES,0,3),g.isNew?g.settleLeft=0:i?g.settleLeft=gg:g.settleLeft=Math.max(g.settleLeft-a,0),g.isNew=!1,g.updated=o,g.cx=b,g.cy=v,g.hx=E,g.hy=y}return s&&(ue.cur=1-ue.cur),s}function ew(e,t){let r=!1;for(let i=0;i<xi;i++){const a=ue.slots[i];if(a.who!==0){if(e&&a.seen!==t){Object.assign(a,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}a.settleLeft>0&&(r=!0)}}return r}let Ja=0,fs=0,cs=0,us=0,pn=!1;const wi=new Float32Array(Tt*4);let ds=0,mn=0,ps=0,Za=!1;function tw(){for(let e=0;e<Tt;e++){const t=He[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}is=0,oa=!1,ds=0,mn=0}function rw(){if(!na[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Tt,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),na[e]=t,ia[e]=r}Vo=0}}function nw(){if(aa)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,vu,Tt),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),aa=e,Ho=t}function mp(){if(mr<0){ds=0;return}let e=0;for(let t=0;t<Tt;t++){const r=He[t];r.active?(wi[t*4]=r.cx,wi[t*4+1]=r.cy,wi[t*4+2]=r.hx,wi[t*4+3]=r.hy,e=t+1):(wi[t*4]=-1e9,wi[t*4+1]=-1e9,wi[t*4+2]=-1e9,wi[t*4+3]=-1e9)}ds=e}function bg(e,t,r,i,a,o,l,f=!1,s=null){if(mr<=0||o<0)return[];const u=e*P;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,_=[];if(p){const g=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!g){const v=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&v<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const g=c[u+20];for(let b=e;b<t&&_.length<Tt;b++){const v=b*P;if(c[v+20]!==g||Math.round(c[v+5])!==6||c[v+23]>0)continue;const E=c[v+7]<=.1&&c[v+11]<.12;if(!(c[v+14]<-.5)||E)continue;const w=.2126*c[v+8]+.7152*c[v+9]+.0722*c[v+10];_.push({cx:c[v]+c[v+2]*.5,cy:c[v+1]+c[v+3]*.5,hx:Math.max(c[v+2]*.5,1),hy:Math.max(c[v+3]*.5,1),isDark:c[v+11]>=.05&&w<.35?c[v+11]>.42?2:1:0,isInverting:c[v+6]<0?1:0,tintA:Math.min(Math.max(c[v+11],0),1)})}}const m=r&&r.through?1:0,h=[];for(const g of _){let b=-1,v=0,E=!1;for(let R=0;R<Tt;R++){const M=He[R];if(M.active&&M.seenSerial===l&&M.isDark>0==g.isDark>0&&Math.hypot(g.cx-M.cx,g.cy-M.cy)<=2){b=R,(M.isDark!==g.isDark||M.isInverting!==g.isInverting||Math.abs(M.tintA-g.tintA)>.002||M.through!==m)&&(M.isDark=g.isDark,M.isInverting=g.isInverting,M.tintA=g.tintA,M.through=m,E=!0);break}}if(b<0){let R=$v+.001;for(let F=0;F<Tt;F++){const S=He[F];if(!S.active||S.seenSerial===l||S.isDark>0!=g.isDark>0)continue;const k=Math.hypot(g.cx-S.cx,g.cy-S.cy);k<=R&&(R=k,b=F)}if(b<0){for(let S=0;S<Tt;S++)if(!He[S].active){b=S;break}if(b<0){let S=1/0;for(let k=0;k<Tt;k++)He[k].seenSerial!==l&&He[k].seenSerial<S&&(S=He[k].seenSerial,b=k);b<0&&(b=0)}v=1;const F=He[b];F.active=!0,F.isDark=g.isDark,F.isInverting=g.isInverting,F.through=m,F.tintA=g.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(He[b].isDark!==g.isDark||He[b].isInverting!==g.isInverting||Math.abs(He[b].tintA-g.tintA)>.002||He[b].through!==m)&&(He[b].isDark=g.isDark,He[b].isInverting=g.isInverting,He[b].through=m,He[b].tintA=g.tintA,E=!0);const M=He[b];M.cx=g.cx,M.cy=g.cy,M.hx=g.hx,M.hy=g.hy,M.seenSerial=l}const y=He[b];if(!v&&!E&&y.updatedSerial===l)continue;const w=s&&y.lastKey?s!==y.lastKey:y.lastBd!==a,A=i||E||!f&&w;y.lastKey=s,(v||A||y.settleLeft>0)&&(v||y.tintA>=.88?y.settleLeft=0:A?y.settleLeft=jv:y.settleLeft=Math.max(0,y.settleLeft-o),y.lastBd=a,y.updatedSerial=l,h.push({sid:b,isNew:v,isDark:y.isDark,isInverting:y.isInverting,through:y.through,tintA:y.tintA,cx:y.cx,cy:y.cy,hx:y.hx,hy:y.hy}))}return h}function vg(e,t,r,i,a){let o=a?0:mn;if(mr>=0&&e<t){const l=e*P;if(Math.round(c[l+5])===6){const f=c[l+23]>0,s=f?e+1:t;for(let u=e;u<s;u++){const d=u*P;if(Math.round(c[d+5])!==6||!f&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const _=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],m=c[d+11]>=.05&&_<.35?c[d+11]>.42?2:1:0,h=f?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,g=f?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let b=-1;for(let v=0;v<Tt;v++){const E=He[v];if(E.active&&(mr===0||E.seenSerial===i)&&E.isDark>0==m>0&&Math.hypot(h-E.cx,g-E.cy)<=2){b=v;break}}if(b>=0){for(let v=0;v<Tt;v++)o&1<<v&&He[v].active&&Math.hypot(h-He[v].cx,g-He[v].cy)<=2&&(o&=~(1<<v));o|=1<<b}}}}return o!==mn?(mn=o,!0):!1}function iw(e,t){if(!e.length||!pt||!q_())return;rw();const r=Vo,i=1-r,a=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let o=!1;if(a&&K_()){nw(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.bindFramebuffer(n.FRAMEBUFFER,Ho),n.viewport(0,0,vu,Tt),n.enable(n.SCISSOR_TEST),Lt(vi),ft=vi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,pt),n.uniform1i(ra.u_bd,0),n.uniform4fv(ra.u_map,Ot),n.uniform4fv(ra.u_uvc,xt);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,vu,1),n.uniform4f(ra.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),o=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,ia[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ia[i]),n.blitFramebuffer(0,0,Tt,1,0,0,Tt,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ia[i]),n.viewport(0,0,Tt,1),n.enable(n.SCISSOR_TEST),Lt(bi),ft=bi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,pt),n.uniform1i(un.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,na[r]),n.uniform1i(un.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,o&&aa?aa:Me),n.uniform1i(un.u_peak,2),n.uniform4fv(un.u_map,Ot),n.uniform4fv(un.u_uvc,xt);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(un.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(un.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.activeTexture(n.TEXTURE0),Vo=i}function hp(){if(ct>=0)return 1/60;const e=performance.now()/1e3,t=is>0?Math.min(Math.max(e-is,0),.1):1/60;return is=e,t}function _p(e){if(Qa||ct>=0||Ei)return;Qa=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{me(e,()=>{if(Qa=0,!($||!oa&&!g0()||Ja<=0)&&!(Xt||kt)){if(e===0?pi:ae[e]?.pending){_p(e);return}rr=!0,ut=!1,Kt=[],gt()?Ee.backend.presentFromCache():Dm(!0)}})})}function gp(e,t){let r=!1;for(let i=0;i<Tt;i++){const a=He[i];if(a.active){if(e&&a.seenSerial!==t){a.active=!1,a.settleLeft=0,a.lastBd=null;continue}a.settleLeft>0&&(r=!0)}}ew(e,t)&&(r=!0),oa=r,r&&_p(ee)}function Eu(){for(const e of yt)e.valid=!1,e.refs=null;if(Ue&&Ue.glassSlots)for(let e=0;e<Ue.glassSlots.length;e++)Ue.glassSlots[e].valid=!1,Ue.glassSlots[e].refs=null}function Yo(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(r[i*P+20]===t)return!0;return!1}function hn(e){const t=Math.fround(e);for(let r=0;r<rn;r++)Yo(yt[r],t)&&(yt[r].valid=!1,yt[r].refs=null);if(Ue&&Ue.glassSlots)for(let r=0;r<Ue.glassSlots.length;r++)Yo(Ue.glassSlots[r],t)&&(Ue.glassSlots[r].valid=!1,Ue.glassSlots[r].refs=null);if(Bt)for(let r=0;r<et;r++){const i=ae[r];if(!(!i||r===ee)){if(i.glassSlots)for(let a=0;a<rn;a++)Yo(i.glassSlots[a],t)&&(i.glassSlots[a].valid=!1,i.glassSlots[a].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let a=0;a<i.wgpuWin.glassSlots.length;a++)Yo(i.wgpuWin.glassSlots[a],t)&&(i.wgpuWin.glassSlots[a].valid=!1,i.wgpuWin.glassSlots[a].refs=null)}}}function ms(e=!1){ye=null,$i=0,Qi=0,pt=null,Et=null,Bn=0,On=0,qo=0,Ko=0,Va=0,Ya=0,ja=0,fn=[null,null,null,null],Ur=[null,null,null,null],Gf=0,Xf=0,Le=null,Gn=0,Xn=0,pr=null;for(let t=0;t<rn;t++){const r=yt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}na=[null,null],ia=[null,null],aa=null,Ho=null,Vo=0,Eu(),tw(),e||(ue.tex=[null,null],ue.fb=[null,null],ue.cur=0,Qv(),pn=!1)}function wg(e=!1){if(ye&&n)for(const t of ye)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(Et&&n)for(const t of Et)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(pr=null,Le&&n)for(const t of Le)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<xu;t++)fn[t]&&n.deleteTexture(fn[t]),Ur[t]&&n.deleteFramebuffer(Ur[t]);for(let t=0;t<rn;t++){const r=yt[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ia[t]&&n.deleteFramebuffer(ia[t]),na[t]&&n.deleteTexture(na[t]),!e&&ue.fb[t]&&n.deleteFramebuffer(ue.fb[t]),!e&&ue.tex[t]&&n.deleteTexture(ue.tex[t]);Ho&&n.deleteFramebuffer(Ho),aa&&n.deleteTexture(aa)}ms(e)}function yu(){if($a++,Za){if(Ie&&Ie.items!==Od&&(Ie.items=Od,Ie.cursor=0),ps=0,n)for(let e=0;e<rn;e++){const t=yt[e];t.bt&&$a-t.lastFrame>=fp&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else ps<fp&&++ps===fp&&(ye||yt.some(e=>e.bt))&&wg();if(Za=!1,ee===0&&io.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of io)(!e.flip||$a-e.flip.lastFrame>=Zw)&&ua(e)}function aw(){for(let e=0;e<et;e++){const t=ae[e];!t||e!==0&&t.closed||me(e,()=>{wg(e===0&&qe&&kt&&pn),ps=0,Re&&n&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),it&&n&&(n.deleteTexture(it.t),n.deleteFramebuffer(it.fb)),Re=null,it=null,at=!1,Cr=!1})}xr.length>P*8192&&(xr=new Float32Array(0)),cn.length>4096&&(cn=new Int32Array(256)),Oe.kind.length>16384&&vw(),c.length>P*8192&&!(ee===0&&qe&&kt)&&(c=new Float32Array(P*4096))}function xp(){qe&&(dr(qe),me(0,()=>{Uf(),sr=0,Wi=!1}))}function bp(){me(0,()=>{sr>0&&(Wi=!0)})}function vp(){!qe||Zl()||me(0,()=>{!kt||!pn||!n||n.isContextLost()||(qe.fence&&(qe.started=performance.now()),eg(0,on))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)bp(),xp(),aw();else{vp();for(const e of Se.values())hl(e)&&e.doc===document&&e.videoDirty&&bc(e)}}),document.addEventListener("freeze",()=>{yd=!0,bp(),xp()}),document.addEventListener("resume",()=>{yd=!1,vp()}),window.addEventListener("pagehide",e=>{Ed=!0,bp(),xp(),qe&&!e.persisted&&me(0,()=>Cf(Ga))}),window.addEventListener("pageshow",()=>{Ed=!1,vp()});function Eg(e,t){if(!(ye&&$i>=e&&Qi>=t)){if(ye)for(const r of ye)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);$i=Math.min(Math.max(Un(),e),Math.max(512,Math.ceil(Math.max(e,$i)/256)*256)),Qi=Math.min(Math.max(Cn(),t),Math.max(512,Math.ceil(Math.max(t,Qi)/256)*256)),ye=[];for(let r=0;r<4;r++)ye.push(zn(r===0?n.RGBA8:n.RGB10_A2,$i+(1<<r)-1>>r,Qi+(1<<r)-1>>r));ye.push(zn(n.RGB10_A2,$i,Qi));for(let r=1;r<4;r++)ye.push(zn(n.RGB10_A2,ye[r].w,ye[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function Vf(e){return e>0?ye[4+e]:ye[4]}function ow(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||Qh()?!1:t?!!(Le&&Le.includes(e)):!!(ye&&e!==ye[0]&&ye.includes(e))}function yg(e,t){if(Et&&Bn>=e&&On>=t)return;if(Et)for(const l of Et)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(Un(),2048),i=Math.max(Cn(),2048),a=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(i,t+255&-256));Bn=Math.max(a,Bn),On=Math.max(o,On),Et=[zn(n.RGBA8,Bn,On),zn(n.RGBA8,Bn+1>>1,On+1>>1),zn(n.RGBA8,Bn+3>>2,On+3>>2),zn(n.RGBA8,Bn,On)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function je(e,t,r,i,a,o,l,f,s,u,d=!1,p=null,_=0,m=0){const h=Hd(l);if(!h)return!1;ft!==h.p&&(ft=h.p,Lt(h.p));const g=h.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),ow(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,a,o),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),g.u_a&&n.uniform4f(g.u_a,1/e.w,1/e.h,l,f),g.u_b&&(l===1||l===8?n.uniform4f(g.u_b,(_+t-.5)/e.w,(m+r-.5)/e.h,_/e.w,m/e.h):n.uniform4f(g.u_b,(t-.5)/e.w,(r-.5)/e.h,s,u)),p&&g.u_c&&n.uniform4fv(g.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function Yf(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Re=null,it=null,at=!1,Qe=null,jf=-1,$f=-1,Ei=!1,Kt=[],ut=!1,rr=!1,Wn=!1,hr=!1,Xe=!1,Cr=!1,jo=0,$o=0,hs=0,_s=0,Qo=0,Jo=0;const le=[0,0,0,0];let nr=0;function wp(e=!1){if(Ue&&(Ue.cvOk=!1,Ue.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function Tg(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==nr&&(nr=t,ht++,at=!1,wp(!1))}function Rg(e,t,r,i){rr=!0,r<0||i<0?ut=!0:r>0&&i>0&&Kt.push([e,t,r,i])}function Ag(e,t,r,i,a,o){const l=a|0,f=o|0;if(!(l===0&&f===0)){if(rr=!0,Cr){ut=!0,Cr=!1;return}Cr=!0,jo=e,$o=t,hs=r,_s=i,Qo=l,Jo=f}}function lw(){const e=J.width,t=J.height,r=e*4,i=new Uint8Array(r*t),a=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let o=0;o<t;o++)a.set(i.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:a}}const sw=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],qn={calls:0,ms:0,open:0,started:0},gs=new Float64Array(5),Tu=new WeakSet;function Ru(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const Mg=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{qn.calls++,qn.ms+=performance.now()-r}};function fw(e){if(!Tu.has(e)){Tu.add(e);for(const t of sw)Ru(e,t,r=>{const i=Mg(r);return t==="getProgramParameter"?function(a,o){return o===37297?r.call(this,a,o):i.call(this,a,o)}:t==="readPixels"?function(...a){return(typeof a[6]=="number"?r:i).apply(this,a)}:i});Ru(e,"linkProgram",t=>function(r){return qn.started++,t.call(this,r)})}}function cw(e){if(!(!e||Tu.has(e))){Tu.add(e),Ru(e,"createRenderPipeline",t=>{const r=Mg(t);return function(i){return qn.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])Ru(e,t,r=>function(i){const a=r.call(this,i);qn.started++,qn.open++;const o=()=>{qn.open--};return Promise.resolve(a).then(o,o),a})}}const Zo=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return Qd(e)?0:1}catch{return 0}};x.gpuWaits=()=>{const e=Z==="webgl2"?1:Z==="webgpu"?2:0;if(!e)return null;let t=qn.open;if(e===1){t=Zo(nn)+Zo(an)+Zo(Sr)+Zo(Fr)+Zo(ue&&ue.pending);for(let r=0;r<wt.length;r++)t+=Zo(wt[r]);for(let r=0;r<Or.length;r++)t+=Zo(Or[r])}return gs[0]=e,gs[1]=qn.calls,gs[2]=qn.ms,gs[3]=t,gs[4]=qn.started,gs};const Ep=new WeakMap;function Sg(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function uw(){return!Qf()&&Ep.get(n)||Sg()}function dw(e){return e===11?of:e!==10||(af=n.getExtension("WEBGL_lose_context"),!af)?!1:(of=!1,af.loseContext(),!0)}function Qf(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const Au={kind:"webgl2",info:uw,readCanvasRgba:lw,drive:dw,present:zE,canPresentQuiet:Fx,renderDirty:Rg,renderScrollShift:Ag,glassLightAngle:Tg,isLost:Qf};let ot=Au;x.backendKind=()=>Z,x.backendInfo=()=>{let e="";if(Z==="webgpu"||Z==="webgl2"&&n)try{e=String(ot.info()??"")}catch{e=""}return{backend:Z,requested:zc(),fallbackReason:Ne,renderer:e}},x.glassLightAngle=e=>ot.glassLightAngle(e),x.renderDirty=(e,t,r,i)=>ot.renderDirty(e,t,r,i),x.renderScrollShift=(e,t,r,i,a,o)=>ot.renderScrollShift(e,t,r,i,a,o);function Fg(e,t,r){const i=rr,a=ut,o=Kt;if(rr=!1,ut=!1,Kt=[],!i||a||!e||Wn)return null;const l=J.width,f=J.height,s=[];for(let u=0;u<o.length;u++){const[d,p,_,m]=o[u];if(d*he>=l||p*he>=f||(d+_)*he<=0||(p+m)*he<=0)continue;const h=Math.max(0,Math.floor(d*he)-1),g=Math.max(0,Math.floor(p*he)-1),b=Math.min(l,Math.ceil((d+_)*he)+1),v=Math.min(f,Math.ceil((p+m)*he)+1);b>h&&v>g&&(s.push([h,f-v,b-h,v-g]),t&&u>=r&&t.push([h,f-v,b,f-g]))}return s}function Mu(e,t,r,i){let a,o;try{if(a=n.createTexture(),!a)return null;if(n.bindTexture(n.TEXTURE_2D,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),o=n.createFramebuffer(),o&&(n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:a,fb:o,w:t,h:r}}catch(l){if(!i)throw l}return o&&n.deleteFramebuffer(o),a&&n.deleteTexture(a),null}function pw(e=!1){const t=J.width,r=J.height;if(Re&&Re.w===t&&Re.h===r||(Re&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),it&&(n.deleteTexture(it.t),n.deleteFramebuffer(it.fb),it=null),Re=null,at=!1,!(t>0&&r>0)))return;const i=ee===0&&qe;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Re=Mu(n.RGBA8,t,r,e),e&&!Re&&(i.failedCanvas={w:t,h:r})}function kg(){const e=J.width,t=J.height;it&&it.w===e&&it.h===t||(it&&(n.deleteTexture(it.t),n.deleteFramebuffer(it.fb)),it=null,e>0&&t>0&&(it=Mu(n.RGBA8,e,t,!0)))}function Su(){return!(fr>0)||!(Wt>0)||!(he>0)||Math.abs(fr*he-J.width)>=.5||Math.abs(Wt*he-J.height)>=.5}function Jf(e,t,r,i,a,o,l){let f=!0;for(;f&&r>e&&i>t;){f=!1;for(let s=0;s<l.length&&r>e&&i>t;s++){const u=l[s];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],f=!0),u[3]>=i&&u[1]<i&&(i=u[1],f=!0)),i>t&&u[1]<=t&&u[3]>=i&&(u[0]<=e&&u[2]>e&&(e=u[2],f=!0),u[2]>=r&&u[0]<r&&(r=u[0],f=!0))}}r>e&&i>t&&n.blitFramebuffer(e+a,t+o,r+a,i+o,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const mw=3,hw=8,_w=32;function Dg(e,t,r){if(!t)return e&&{...e,parts:Lg(e.parts.concat(r))};const i=J.width,a=J.height,o=Math.max(0,Math.ceil(jo*he-1e-6)),l=Math.min(i,Math.floor((jo+hs)*he+1e-6)),f=a-Math.max(0,Math.ceil($o*he-1e-6)),s=a-Math.min(a,Math.floor(($o+_s)*he+1e-6)),u=Qo,d=-Jo;if(!e)return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:u,dy:d,parts:r,spent:0};const p=Pg(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==s||e.by1Gl!==f)return null;const _=[],m=(g,b,v,E)=>{v>g&&E>b&&_.push([g,b,v-g,E-b])};for(const[g,b,v,E]of e.parts){const y=g+v,w=b+E,A=Math.max(g,o),R=Math.max(b,s),M=Math.min(y,l),F=Math.min(w,f);if(M<=A||F<=R){m(g,b,y,w);continue}m(Math.max(o,A+u),Math.max(s,R+d),Math.min(l,M+u),Math.min(f,F+d)),m(g,b,y,R),m(g,F,y,w),m(g,R,A,F),m(M,R,y,F)}const h=Lg(_.concat(r));return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:e.dx+u,dy:e.dy+d,parts:h,spent:e.spent+mw*Math.max(0,Pg(h)-p)}}function Lg(e){if(e.length>_w)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],a=e[r],o=Math.min(i[0],a[0]),l=Math.min(i[1],a[1]),f=Math.max(i[0]+i[2],a[0]+a[2])-o,s=Math.max(i[1]+i[3],a[1]+a[3])-l;if(!(f*s>i[2]*i[3]+a[2]*a[3]+4096)){e[t]=[o,l,f,s],e.splice(r,1),t=-1;break}}return e}const Pg=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function Ug(e,t){return t.length<=hw&&e.spent<=J.width*J.height&&Rn===null&&!Ei&&ct<0}function gw(e,t,r,i){const a=J.width,o=J.height;if(!(a>0&&o>0)||Su())return!1;const{bx0:l,by0Gl:f,bx1:s,by1Gl:u,dx:d,dy:p}=i,_=s-l,m=u-f;if(_<=0||m<=0||Math.abs(d)>=_||Math.abs(p)>=m)return!1;const h=[];for(let y=0;y<r.length;y++){const w=r[y],A=Math.max(0,w[0]),R=Math.max(0,w[1]),M=Math.min(a,w[0]+w[2]),F=Math.min(o,w[1]+w[3]);M>A&&F>R&&h.push([A,R,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),f>0&&Jf(0,0,a,f,0,0,h),u<o&&Jf(0,u,a,o,0,0,h),l>0&&Jf(0,f,l,u,0,0,h),s<a&&Jf(s,f,a,u,0,0,h);const g=Math.max(l,l+d),b=Math.min(s,s+d),v=Math.max(f,f+p),E=Math.min(u,u+p);return b>g&&E>v&&Jf(g,v,b,E,-d,-p,h),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function el(e,t,r,i=null,a=!1,o=bu){const l=e*P,f=Math.round(c[l+5]),s=ui(),u=H_(l,f,s),{isContained:d,isProgressive:p,blur:_,dualW:m,isDual:h,dualWsp:g,sp:b,k:v,sg:E}=u,y=f===6&&c[l+23]>0,w=f===6&&!y,A=f===6&&Math.abs(c[l+7])<.01&&c[l+11]>.005&&c[l+11]<.31?2.2:1;let R=d||p?0:3*_+(f===6?c[l+21]*A*(1+Math.abs(c[l+22]))+Math.max(c[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,k=-1e9,U=0;a||(pg.fill(0),mg.fill(0));const K=pg,D=mg;for(let be=e;be<t;be++){const N=be*P;let Q=Math.max(c[N],c[N+16]),oe=Math.max(c[N+1],c[N+17]),_e=Math.min(c[N]+c[N+2],c[N+18]),Te=Math.min(c[N+1]+c[N+3],c[N+19]);if(f===6){const T=Math.max(w?c[N+23]:c[l+23],0)+(w&&c[N+23]<=-2.5?13:w&&c[N+23]<-.5?8:0);if(Q=c[N]-T,oe=c[N+1]-T,_e=c[N]+c[N+2]+T,Te=c[N+1]+c[N+3]+T,!a&&y&&U<8){for(let L=0;L<4;L++)K[U*4+L]=c[N+L];if(Math.max(Math.abs(c[N+36]),Math.abs(c[N+37]),Math.abs(c[N+38]),Math.abs(c[N+39]))>0)for(let L=0;L<4;L++)D[U*4+L]=c[N+36+L];else for(let L=0;L<4;L++)D[U*4+L]=c[N+4];U++}if(w){const L=3*_+c[N+21]*A*(1+Math.abs(c[N+22]))+Math.max(c[N+23],0)+2;L>R&&(R=L)}}else if(f===5&&c[N+21]===0&&c[N+22]===0&&c[N+23]<-.5){const T=c[N+23]<=-2.5?13:8;Q=Math.max(c[N]-T,c[N+16]),oe=Math.max(c[N+1]-T,c[N+17]),_e=Math.min(c[N]+c[N+2]+T,c[N+18]),Te=Math.min(c[N+1]+c[N+3]+T,c[N+19])}M=Math.min(M,Q),F=Math.min(F,oe),S=Math.max(S,_e),k=Math.max(k,Te)}const I=xs(r),B=(f===5||w)&&c[l+20]<0?I.tidAt.get(c[l+20]):null;for(let be=0;B&&be<B.length;be++){const N=B[be];if(N<t)continue;const Q=N*P;if(w){const oe=Math.max(c[Q+23],0)+(c[Q+23]<=-2.5?13:c[Q+23]<-.5?8:0);M=Math.min(M,c[Q]-oe),F=Math.min(F,c[Q+1]-oe),S=Math.max(S,c[Q]+c[Q+2]+oe),k=Math.max(k,c[Q+1]+c[Q+3]+oe);{const _e=3*_+c[Q+21]*A*(1+Math.abs(c[Q+22]))+Math.max(c[Q+23],0)+2;_e>R&&(R=_e)}}else{const oe=c[Q+21]===0&&c[Q+22]===0&&c[Q+23]<-.5?c[Q+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(c[Q]-oe,c[Q+16])),F=Math.min(F,Math.max(c[Q+1]-oe,c[Q+17])),S=Math.max(S,Math.min(c[Q]+c[Q+2]+oe,c[Q+18])),k=Math.max(k,Math.min(c[Q+1]+c[Q+3]+oe,c[Q+19]))}}let q=M,z=F,W=S,X=k;p&&([q,z,W,X]=Bv(l,_,[q,z,W,X]));for(let be=t;be<r;){const N=be*P,Q=Math.round(c[N+5]);if(Q===8){let oe=Math.round(c[N+12]);oe<0&&(oe=0),be+1+oe>r&&(oe=r-be-1),be+=1+oe;continue}if((Q===5||Q===6)&&c[N+20]<0&&c[N+20]!==c[l+20])break;if((Q===2||Q===7||Q===10||Q===11||Q===18)&&c[N+23]<0&&(!i||i[be]>=0)){let oe,_e,Te,T;Q===2||Q===7?[oe,_e,Te,T]=Cl(c,N):Q===10?(oe=c[N]+c[N+2]*.5,_e=c[N+1]+c[N+3]*.5,Te=T=Math.max(-c[N+23]*.5,1)):(oe=c[N]+c[N+2]*.5+c[N+6],_e=c[N+1]+c[N+3]*.5+c[N+7],Te=T=Math.max(-c[N+23]*.5,1)),q=Math.min(q,oe-Te),z=Math.min(z,_e-T),W=Math.max(W,oe+Te),X=Math.max(X,_e+T)}be++}const H=Un(),j=Cn(),se=Math.max(0,Math.floor((q-R)*s)),ne=Math.min(H,Math.ceil((W+R)*s)),de=Math.max(0,j-Math.ceil((X+R)*s)),ge=Math.min(j,j-Math.floor((z-R)*s));if(ne<=se||ge<=de||S<=M||k<=F)return null;if(a)return{px0:se,pb0:de,w:ne-se,h:ge-de,top:j};if(Xe&&(ne<=le[0]||le[0]+le[2]<=se||ge<=le[1]||le[1]+le[3]<=de))return null;const xe=ne-se,te=ge-de,G=(d||p)&&(c[l+4]!==0||[24,25,26,27,44,45,46,47].some(be=>c[l+be]>0));let Y=null;if(G){Y=Yv,Y.set([se/s,(j-de)/s,1/s,-1/s],0),Y.set([c[l],c[l+1],c[l]+c[l+2],c[l+1]+c[l+3]],4),p&&(Y[4]=Math.min(Y[4],q),Y[5]=Math.min(Y[5],z),Y[6]=Math.max(Y[6],W),Y[7]=Math.max(Y[7],X));for(let be=0;be<4;be++)Y[8+be]=c[l+36+be],Y[12+be]=c[l+(c[l+24]>0||c[l+25]>0||c[l+26]>0||c[l+27]>0?60:16)+be],Y[16+be]=c[l+24+be],Y[20+be]=c[l+28+be],Y[24+be]=c[l+40+be],Y[28+be]=c[l+44+be],Y[32+be]=c[l+48+be]}const fe=p?[c[l+52],c[l+53],c[l+54],c[l+55]]:null,pe=p?[c[l+56],c[l+57],c[l+58],c[l+59]]:null;let Fe=0,Ve=0,Ce=xe,Ye=te;if(p){let be=Math.floor(M*s)-se-2,N=j-Math.ceil(k*s)-de-2,Q=Math.ceil(S*s)-se+2,oe=j-Math.floor(F*s)-de+2;be<0&&(be=0),N<0&&(N=0),Q>xe&&(Q=xe),oe>te&&(oe=te),Q<=be&&(be=0,Q=xe),oe<=N&&(N=0,oe=te),Fe=be,Ve=N,Ce=Q-be,Ye=oe-N}let dt=(f===6||p)&&o;if(f===6||p){const be=q-R,N=z-R,Q=W+R,oe=X+R;for(let _e=0;_e<I.holesN;_e++){const Te=I.holes[_e];if(Te>=e)break;if(I.kind[Te]!==9)continue;const T=Te*P,L=Math.max(c[T],c[T+16]),ie=Math.max(c[T+1],c[T+17]),C=Math.min(c[T]+c[T+2],c[T+18]),re=Math.min(c[T+1]+c[T+3],c[T+19]);if(L<C&&ie<re&&L<Q&&be<C&&ie<oe&&N<re){dt=!0;break}}}return{px0:se,pb0:de,w:xe,h:te,top:j,k:v,contained:G,progressive:p,dualScale:h,dualW:m,dualWsp:g,n:U,through:dt,sg:E,sp:b,fade:fe,fadex:pe,visX:Fe,visY:Ve,visW:Ce,visH:Ye,gb:[M-2,F-2,S+2,k+2],shape:K,rad:D,edge:Y}}function yp(e,t){let r=Math.round(c[e*P+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function Tp(e){return e===8||e===14||e===15}function Rp(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function Cg(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||Rp(t,r)))for(let i=0;i<2;i++){const a=1-i;r[a]>t[a]||r[a+2]<t[a+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function Ap(e,t,r,i,a=null,o=null,l=null){if(!e||!e.length||t<=0)return;const f=Un(),s=Cn(),u=[],d=Xe;Xe=!1,_r.clear();const p=new Set;let _=t,m=0,h=0;for(;_>0&&Math.round(c[(_-1)*P+5])===12;)_--;for(let b=0;b<_;){const v=Math.round(c[b*P+5]),E=c[b*P+20]|0;if(v===12){b++;continue}if(Tp(v)&&(h=0),v===8){b+=1+yp(b,_);continue}if(v===14||v===15){v===14?m++:m&&m--,b++;continue}if(E>=0||E===h){b++;continue}const y=c[b*P+20];p.has(y)?_r.set(y,null):p.add(y);let w=b+1;for(;w<_&&(c[w*P+20]|0)===E&&Math.round(c[w*P+5])===v;)w++;h=E;const A=el(b,w,t,r,!0);if(A){a&&!m&&(v===5||v===6)&&a.set(b,{end:w,m:A});const R=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(f,A.px0+A.w+1),Math.min(s,A.pb0+A.h+1)],M=i&&!m&&(v===5||v===6)&&!o?.some(F=>R[0]<F[2]&&R[2]>F[0]&&R[1]<F[3]&&R[3]>F[1]);u.push({start:b,end:w,box:R,probe:M,hit:!1})}b=w}for(const b of e)b[2]+=b[0],b[3]+=b[1];let g;do{g=!1;for(let b=0;b<2;b++){b===1&&Cg(e);for(const v of e)for(const E of u){const y=E.box;if(!(v[0]>=y[2]||v[2]<=y[0]||v[1]>=y[3]||v[3]<=y[1])){if(E.probe){E.probe=!1;const w=el(E.start,E.end,t,r),A=Sp(E.start,t,_,w,r)&&(l?l(w,i,E.start):Kg(w,i,E.start));A&&(l?A.tex:A.bt)&&(rl.has(A)||rl.size<rn-Vg-1)?(rl.add(A),tc.set(E.start,A),rc(E.start,A),E.hit=!0):rc(E.start,null)}E.hit||v[0]<=y[0]&&v[1]<=y[1]&&v[2]>=y[2]&&v[3]>=y[3]||b===0&&!Rp(v,y)||(v[0]=Math.min(v[0],y[0]),v[1]=Math.min(v[1],y[1]),v[2]=Math.max(v[2],y[2]),v[3]=Math.max(v[3],y[3]),g=!0)}}if(b===0&&g)break}for(let b=0;b<e.length;b++){const v=e[b];for(let E=b+1;E<e.length;){const y=e[E];Rp(v,y)?(v[0]=Math.min(v[0],y[0]),v[1]=Math.min(v[1],y[1]),v[2]=Math.max(v[2],y[2]),v[3]=Math.max(v[3],y[3]),e.splice(E,1),g=!0):E++}}}while(g);for(const b of e)b[2]-=b[0],b[3]-=b[1];Xe=d}function Mp(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function Ng(e){const t=e.k>0?.55:.3;return e.useRgba8Py?Le[4]:e.progressive||e.contained&&e.k===0?ye[4]:e.dualScale&&e.sg<=t?Vf(e.k):ye[e.k]}function xw(e,t,r,i){const[a,o]=Mp(e),l=e.progressive?0:e.k,f=1<<l,s=ui();for(let u=0;u<4;u++)qf[u]=e.gb[u];lp.set(e.shape),sp.set(e.rad),Kf=e.n,gi=e.through?1:0,pt=t,Ot[0]=s/f/r,Ot[1]=-s/f/i,Ot[2]=-e.px0/f/r,Ot[3]=(e.top-e.pb0)/f/i,e.progressive?(xt[0]=(e.visX+.5)/r,xt[1]=(e.visY+.5)/i,xt[2]=(e.visX+e.visW-.5)/r,xt[3]=(e.visY+e.visH-.5)/i):(xt[0]=.5/r,xt[1]=.5/i,xt[2]=(a[l]-.5)/r,xt[3]=(o[l]-.5)/i)}function Ig(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const a=Math.exp(i),o=Math.exp(4*i),l=Math.exp(9*i),f=.5+a,s=o+l,u=a/f,d=(2*o+3*l)/Math.max(s,1e-6),p=.5/(f+s);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=s*p,r[5]=f*p,r[6]=f*p,r[7]=s*p,r[17]=1}else{const a=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=a&&o<7;l+=2,o++){const f=Math.exp(l*l*i),s=Math.exp((l+1)*(l+1)*i);r[o*2]=(l*f+(l+1)*s)/(f+s),r[o*2+1]=f+s}r[16]=o}}function bw(e){const t=e.w,r=e.h,i=e.k,a=e.contained,o=x.env("INVAR_BLUR_FUSED")!=="0"&&!(qe&&ee===0),l=!!(Qe&&Re&&Qe===Re.fb&&Re.t&&i>=1&&!e.progressive&&!a),f=!!(e.progressive&&e.through&&!(Le&&Qe===Le[0].fb));e.useRgba8Py=f,f?(zf(t,r),pr=null):Eg(t,r);const s=f?Le:ye,u=f?dg:Vf;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,Qe),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),!Qh()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),Yf();const[d,p]=Mp(e);if(e.dualScale){if(!je(l?Re:ye[0],d[0],p[0],ye[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*ui()/8,h=.75*(1-1/64)/3+1/6,g=Math.sqrt(Math.max(m*m-h,0));if(i===1&&g>=Hf&&o){if(!je(ye[1],d[1],p[1],ye[3],d[3],p[3],8,0,0,0))return}else for(let R=2;R<=3;R++)if(!je(ye[R-1],d[R-1],p[R-1],ye[R],d[R],p[R],1,0,0,0))return;if(g>.3){const R=Vf(3);if(!je(ye[3],d[3],p[3],R,d[3],p[3],6,g,1,0)||!je(R,d[3],p[3],ye[3],d[3],p[3],6,g,0,1))return}const b=Wf;b.fill(0);const v=1<<3-i,E=ye[3].w,y=ye[3].h;b[16]=(d[3]-.5)/E,b[17]=(p[3]-.5)/y,b[18]=1-e.dualW,b[19]=i>0?.277:0,b[20]=1/(v*E),b[21]=1/(v*y),b[22]=1/E,b[23]=1/y;const w=i>0?.55:.3,A=Vf(i);if(e.sg>w){if(!je(ye[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),je(A,d[i],p[i],ye[i],d[i],p[i],5,e.sg,0,1,!1,b)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),je(ye[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,b);Yf();return}if(e.progressive){if(a){if(!je(s[0],t,r,s[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,s[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let _=0;for(let g=1;g<=i;g++){const b=Vd(e.sp,g,i),v=_+.75*(1<<2*g-2),E=Math.max(b*b-v,0),y=Math.sqrt(E)/(1<<g),w=d[g]*p[g]<=hg,A=o&&y>.3&&(w?y<=cp:y<=up),R=u(g);if(A){if(!je(s[g-1],d[g-1],p[g-1],R,d[g],p[g],1,0,0,0)||(Ig(y,!w,Wf),!je(R,d[g],p[g],s[g],d[g],p[g],7,y,0,0,!1,Wf)))return}else if(!je(s[g-1],d[g-1],p[g-1],s[g],d[g],p[g],1,0,0,0)||y>.3&&(!je(s[g],d[g],p[g],R,d[g],p[g],2,y,1,0)||!je(R,d[g],p[g],s[g],d[g],p[g],2,y,0,1)))return;_=Math.max(v,b*b)}const m=ui(),h=Wf;h.fill(0),h[0]=e.px0/m,h[1]=(e.top-e.pb0)/m,h[2]=1/m,h[3]=-1/m;for(let g=0;g<4;g++)h[4+g]=e.fade[g],h[8+g]=e.fadex[g];h[12]=e.sp,h[13]=i;for(let g=0;g<4;g++){const b=1<<g,v=s[g].w,E=s[g].h;h[16+g*4+0]=1/(b*v),h[16+g*4+1]=1/(b*E),h[16+g*4+2]=(d[g]-.5)/v,h[16+g*4+3]=(p[g]-.5)/E}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,s[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,s[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,s[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),je(s[0],t,r,s[4],t,r,4,0,0,0,!1,h),n.disable(n.SCISSOR_TEST),Yf();return}if(!(a&&!je(ye[0],t,r,ye[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!a&&e.sg>.3&&(i>=3||e.sg>=Hf)&&o){if(!je(l?Re:ye[0],d[0],p[0],ye[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let _=3;_<=i;_++)if(!je(ye[_-1],d[_-1],p[_-1],ye[_],d[_],p[_],1,0,0,0))return}else for(let _=1;_<=i;_++){const m=_===1&&l;if(!je(m?Re:_===1&&a?ye[4]:ye[_-1],d[_-1],p[_-1],ye[_],d[_],p[_],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const _=Ng(e),m=a&&i===0?ye[0]:Vf(i);if(!je(_,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;je(m,d[i],p[i],_,d[i],p[i],2,e.sg,0,1)}}}function Bg(e,t,r,i){const a=e*P,o=Math.round(c[a+5]),l=o===17?0:c[a+32];if(l!==0&&o===6&&(c[a+23]>0||c[t*P+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let f=o===2||o===14||o===15?Math.abs(c[a+7])*3+(o===2&&c[a+20]<=-2.5?14:2):1;const s=(o===0||o===5)&&c[a+21]===0&&c[a+22]===0&&c[a+23]<-.5;o===6?f=Math.max(c[a+23],c[t*P+23],0)+(c[a+23]<=-2.5?14:c[a+23]<-.5?9:2):s&&(f=c[a+23]<=-2.5?14:9),f+=1;const u=Math.min(c[a],c[a]+c[a+2])-f,d=Math.max(c[a],c[a]+c[a+2])+f,p=Math.min(c[a+1],c[a+1]+c[a+3])-f,_=Math.max(c[a+1],c[a+1]+c[a+3])+f;let m=u,h=d,g=p,b=_;if(l!==0){const v=Math.cos(l),E=Math.sin(l),y=c[a+33],w=c[a+34],A=u-y,R=d-y,M=p-w,F=_-w,S=y+v*A-E*M,k=w+E*A+v*M,U=y+v*R-E*M,K=w+E*R+v*M,D=y+v*A-E*F,I=w+E*A+v*F,B=y+v*R-E*F,q=w+E*R+v*F;m=Math.min(S,U,D,B)-1,h=Math.max(S,U,D,B)+1,g=Math.min(k,K,I,q)-1,b=Math.max(k,K,I,q)+1}if(o!==14&&o!==15&&(l===0||c[a+35]>.5)){const v=o===6&&(c[a+23]>0||c[t*P+23]>0)?t*P:a;if(c[v+16]>m&&(m=c[v+16]),c[v+17]>g&&(g=c[v+17]),c[v+18]<h&&(h=c[v+18]),c[v+19]<b&&(b=c[v+19]),(c[v+24]>0||c[v+25]>0||c[v+26]>0||c[v+27]>0)&&(c[v+60]-1>m&&(m=c[v+60]-1),c[v+61]-1>g&&(g=c[v+61]-1),c[v+62]+1<h&&(h=c[v+62]+1),c[v+63]+1<b&&(b=c[v+63]+1)),(c[v+44]>0||c[v+45]>0||c[v+46]>0||c[v+47]>0)&&(c[v+40]-1>m&&(m=c[v+40]-1),c[v+41]-1>g&&(g=c[v+41]-1),c[v+42]+1<h&&(h=c[v+42]+1),c[v+43]+1<b&&(b=c[v+43]+1)),h<=m||b<=g){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=g,r[i+2]=h,r[i+3]=b}const Zf=new Float64Array(4);function Og(e,t,r){return Bg(e,t,Zf,0),Zf[2]>r[0]&&Zf[0]<r[2]&&Zf[3]>r[1]&&Zf[1]<r[3]}let qr=0;const Oe={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function vw(){Oe.f32=null,Oe.gen=-1,Oe.n=-1,Oe.sc=-1,Oe.kind=new Int32Array(0),Oe.box=new Float64Array(0),Oe.wide=new Int32Array(0),Oe.holes=new Int32Array(0),Oe.tidAt.clear(),Oe.ext.clear()}function xs(e){if(Oe.f32===c&&Oe.gen===qr&&Oe.n===e)return Oe;if(Oe.kind.length<e){const f=Math.max(e,Oe.kind.length+(Oe.kind.length>>1),256);Oe.kind=new Int32Array(f),Oe.box=new Float64Array(f*4),Oe.wide=new Int32Array(f),Oe.holes=new Int32Array(f)}const t=Oe.kind,r=Oe.wide,i=Oe.holes,a=Oe.tidAt;a.clear(),Oe.ext.clear(),Oe.boxed=!1;let o=0,l=0;for(let f=0;f<e;f++){const s=f*P,u=c[s+20],d=Math.round(c[s+5]);if(t[f]=d,u<0){const p=a.get(u);p?p.push(f):a.set(u,[f])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[s+23]>0)&&(r[o++]=f),d===9&&(i[l++]=f)}return Oe.wideN=o,Oe.holesN=l,Oe.f32=c,Oe.gen=qr,Oe.n=e,Oe}function ec(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&c[i*P+20]!==c[(i-1)*P+20]&&(r=i),Bg(i,r,t,i*4);return e.boxed=!0,t}function tl(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function Gg(e,t,r,i,a){(e.sc!==i||e.donorOf!==a)&&(e.ext.clear(),e.sc=i,e.donorOf=a);const o=e.ext.get(t);if(o!==void 0)return o;const f=e.tidAt.get(t)[0];let s=f+1;for(;s<r&&c[s*P+20]===t;){const p=e.kind[s];if(p===8||p===14||p===15)break;s++}const u=el(f,s,r,a,!0),d=u?[u.px0/i,(u.top-(u.pb0+u.h))/i,(u.px0+u.w)/i,(u.top-u.pb0)/i]:null;return e.ext.set(t,d),d}function Xg(e){const t=c[e*P+20]|0,r=gt();if(t>=Rt)return!0;if(t>ve){const i=Ge.get(t-ve);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&ee!==0){const a=ae[ee],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>br)return!0;if(t>0&&Math.round(c[e*P+5])!==9){const i=lt.get(t);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&ee!==0){const a=ae[ee],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function Sp(e,t,r,i,a=null){const o=ui(),l=Zi;l[0]=i.px0/o,l[1]=(i.top-(i.pb0+i.h))/o,l[2]=(i.px0+i.w)/o,l[3]=(i.top-i.pb0)/o;const f=xs(t),s=ec(f),u=f.kind,d=f.wide,p=[];let _=!1;for(let y=0;y<32;y++){let w=!1;const A=(y&1)===1;for(let R=A?0:f.wideN-1;A?R<f.wideN:R>=0;R+=A?1:-1){const M=d[R];if(M>=e||!tl(s,M,l))continue;const F=M*P,S=c[F+20];if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const k=Gg(f,S,t,o,a);k&&(k[0]<l[0]&&(l[0]=k[0],w=!0),k[1]<l[1]&&(l[1]=k[1],w=!0),k[2]>l[2]&&(l[2]=k[2],w=!0),k[3]>l[3]&&(l[3]=k[3],w=!0))}else if(u[M]===8){let k=Math.round(c[F+12]);k<0&&(k=0),M+1+k>e&&(k=e-M-1);for(let U=M+1;U<=M+k;U++){const K=u[U],D=U*P;if(K===7&&c[D+23]<0){const[I,B,q,z]=Cl(c,D);I-q<l[0]&&(l[0]=I-q,w=!0),B-z<l[1]&&(l[1]=B-z,w=!0),I+q>l[2]&&(l[2]=I+q,w=!0),B+z>l[3]&&(l[3]=B+z,w=!0)}else if(K===7||(K===10||K===11||K===18)&&c[D+23]>0){const I=c[D+23]+4;c[D+21]-I<l[0]&&(l[0]=c[D+21]-I,w=!0),c[D+22]-I<l[1]&&(l[1]=c[D+22]-I,w=!0),c[D+21]+I>l[2]&&(l[2]=c[D+21]+I,w=!0),c[D+22]+I>l[3]&&(l[3]=c[D+22]+I,w=!0)}}}else if(u[M]===7&&c[F+23]<0){const[k,U,K,D]=Cl(c,F);k-K<l[0]&&(l[0]=k-K,w=!0),U-D<l[1]&&(l[1]=U-D,w=!0),k+K>l[2]&&(l[2]=k+K,w=!0),U+D>l[3]&&(l[3]=U+D,w=!0)}else{const k=c[F+23]+4,U=c[F+21]-k,K=c[F+22]-k,D=c[F+21]+k,I=c[F+22]+k;U<l[0]&&(l[0]=U,w=!0),K<l[1]&&(l[1]=K,w=!0),D>l[2]&&(l[2]=D,w=!0),I>l[3]&&(l[3]=I,w=!0)}}if(!w){_=!0;break}}if(!_)return!1;cn.length<e&&(cn=new Int32Array(Math.max(e,cn.length*2)));const m=t-r;let h=0,g=!1,b=0,v=0,E=0;for(let y=0;y<e;y++){const w=u[y];if(w===8){let R=Math.round(c[y*P+12]);if(R<0&&(R=0),y+1+R>e&&(R=e-y-1),g||tl(s,y,l))for(let M=y;M<=y+R;M++){if(Xg(M))return!1;cn[b++]=M,E+=P}y+=R;continue}w===14&&(h===0&&(g=tl(s,y,l)),h++);const A=g||tl(s,y,l);if(w===15&&h>0&&--h===0&&(g=!1),!!A){if(Xg(y))return!1;cn[b++]=y,E+=P}}v=ww(v);for(let y=0;y<v;y+=2)E+=(Pt[y+1]-Pt[y])*P;return ea=E,ta=b,ns=v,!0}function zg(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function ww(e){if(e<=2)return e;let t=!0;for(let a=2;a<e;a+=2)if(Pt[a]<=Pt[a-1]){t=!1;break}if(t)return e;const r=[];for(let a=0;a<e;a+=2)r.push([Pt[a],Pt[a+1]]);r.sort((a,o)=>a[0]-o[0]||a[1]-o[1]);let i=0;for(const[a,o]of r)i>0&&a<=Pt[i-1]?o>Pt[i-1]&&(Pt[i-1]=o):(Pt[i++]=a,Pt[i++]=o);return i}function Wg(e,t,r,i){if(x.env("INVAR_GLASS_SHIFT")==="0")return null;const a=e.grab;if(!a||a.contained||t.contained||a.progressive||t.progressive||a.w!==t.w||a.h!==t.h||a.top!==t.top||a.visX!==t.visX||a.visY!==t.visY||a.visW!==t.visW||a.visH!==t.visH||a.k!==t.k||a.dualScale!==t.dualScale||a.dualW!==t.dualW||a.dualWsp!==t.dualWsp||a.n!==t.n||a.through!==t.through||a.sg!==t.sg||a.sp!==t.sp)return null;const o=r*P;if(e.gkind!==c[o+5]||e.gw!==c[o+2]||e.gh!==c[o+3])return null;const l=c[o]-e.gx,f=c[o+1]-e.gy;if(l===0&&f===0||!(i>0))return null;const s=l*i,u=-f*i,d=Math.round(s),p=Math.round(u);if(Math.abs(s-d)>1/256||Math.abs(u-p)>1/256||t.px0-a.px0!==d||t.pb0-a.pb0!==p)return null;const _=1e-4;if(Math.abs(t.gb[0]-(a.gb[0]+l))>_||Math.abs(t.gb[2]-(a.gb[2]+l))>_||Math.abs(t.gb[1]-(a.gb[1]+f))>_||Math.abs(t.gb[3]-(a.gb[3]+f))>_)return null;for(let m=0;m<t.n;m++){const h=m*4;if(Math.abs(t.shape[h]-(a.shape[h]+l))>_||Math.abs(t.shape[h+1]-(a.shape[h+1]+f))>_||t.shape[h+2]!==a.shape[h+2]||t.shape[h+3]!==a.shape[h+3])return null;for(let g=0;g<4;g++)if(t.rad[h+g]!==a.rad[h+g])return null}return[l,f]}function Ew(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function yw(e,t,r,i,a){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<i||c[e+1]+c[e+3]<a||c[e+16]>t||c[e+17]>r||c[e+18]<i||c[e+19]<a)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const f=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),s=f>0?1.75*f+1:0;if(c[e+60]>t-s||c[e+61]>r-s||c[e+62]<i+s||c[e+63]<a+s)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const f=1.75*l+1;if(c[e+40]>t-f||c[e+41]>r-f||c[e+42]<i+f||c[e+43]<a+f)return!1}return!0}function Fp(e,t,r,i,a,o,l,f,s,u,d,p){let m=0;if(a>=0)for(let g=0;g<4;g++){const b=c[e+a+g],v=t[r+a+g];if(b!==v)return!1;b<0&&(p=!0),b>m&&(m=b)}const h=m>0?1.75*m+1:0;for(let g=0;g<4;g++){const b=c[e+i+g],v=t[r+i+g],E=g&1?l:o;if(Math.abs(v)>=1e8){if(b!==v)return!1;continue}if(Math.abs(b-(v+E))<=1e-4)continue;if(p||b!==v)return!1;const y=g===0?f:g===1?s:g===2?u:d;if(g<2?!(b<=y-h):!(b>=y+h))return!1}return!0}function Fu(e,t,r,i,a,o){const l=Math.fround(i),f=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,s=Math.fround(f*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+f)*l),_=Math.fround(Math.fround(e[t+3]+f)*l),m=Math.max(0,Math.floor(u-s)),h=Math.max(0,Math.floor(d-s)),g=Math.min(a,Math.ceil(u+p)),b=Math.min(o,Math.ceil(d+_));return[m,h,g,b]}function qg(e,t,r,i,a,o,l,f,s,u){const p=Math.min(o.px0/f,l.px0/f,Zi[0],Zi[0]-i),_=Math.min((o.top-o.pb0-o.h)/f,(l.top-l.pb0-l.h)/f,Zi[1],Zi[1]-a),m=Math.max((o.px0+o.w)/f,(l.px0+l.w)/f,Zi[2],Zi[2]-i),h=Math.max((o.top-o.pb0)/f,(l.top-l.pb0)/f,Zi[3],Zi[3]-a),g=o.px0-l.px0,b=l.pb0-o.pb0;let v=0,E=0;for(let y=0;y<ta;y++){const w=cn[y]*P,A=c[w+20];if(t&&t[y]&&(!(A<0)||A===c[r*P+20]||_r.get(A)!==t[y]))return!1;let R=!0;for(let B=0;B<P;B++)if(!(B===20&&t&&t[y])&&e[E+B]!==c[w+B]){R=!1;break}const M=Math.round(c[w+5]);if(M===15&&v>0&&v--,R){if(v>0||!yw(w,p,_,m,h))return!1;E+=P;continue}if(M===17)return!1;if(M===14){const B=Fu(c,w,Math.abs(c[w+7]),f,s,u),q=Fu(e,E,Math.abs(e[E+7]),f,s,u);if(B[0]-q[0]!==g||B[2]-q[2]!==g||B[1]-q[1]!==b||B[3]-q[3]!==b)return!1}const S=c[w+32]!==0&&c[w+35]<=.5||v>0||M===14,k=Ew(w),U=c[w+60]!==0||c[w+61]!==0||c[w+62]!==0||c[w+63]!==0,K=e[E+60]!==0||e[E+61]!==0||e[E+62]!==0||e[E+63]!==0,D=c[w+44]!==0||c[w+45]!==0||c[w+46]!==0||c[w+47]!==0,I=e[E+44]!==0||e[E+45]!==0||e[E+46]!==0||e[E+47]!==0;if(U!==K||D!==I)return!1;for(let B=0;B<P;B++){if(B===20&&t&&t[y])continue;const q=e[E+B],z=c[w+B];if(B===0){if(Math.abs(z-(q+i))>1e-4)return!1}else if(B===1){if(Math.abs(z-(q+a))>1e-4)return!1}else if(B===16){if(!Fp(w,e,E,16,-1,i,a,p,_,m,h,S))return!1}else{if(B===17||B===18||B===19)continue;if(B===40)if(D){if(!Fp(w,e,E,40,44,i,a,p,_,m,h,S))return!1}else for(let W=0;W<4;W++){const X=W&1?a:i;if(c[w+40+W]!==e[E+40+W]&&Math.abs(c[w+40+W]-(e[E+40+W]+X))>1e-4)return!1}else{if(B===41||B===42||B===43)continue;if(B===60){if(U&&!Fp(w,e,E,60,24,i,a,p,_,m,h,S))return!1}else{if(B===61||B===62||B===63)continue;if(B===33||B===34){const W=B===33?i:a;if(c[w+32]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q&&Math.abs(z-(q+W))>1e-4)return!1}else if(B===52||B===54||B===56||B===58){const W=B===56||B===58?i:a;if(c[w+B+1]!==0||e[E+B+1]!==0){if(Math.abs(z-(q+W))>1e-4)return!1}else if(z!==q)return!1}else if(k&&B===21){if(Math.abs(z-(q+i))>1e-4)return!1}else if(k&&B===22){if(Math.abs(z-(q+a))>1e-4)return!1}else if(z!==q)return!1}}}}M===14&&v++,E+=P}for(let y=0;y<ns;y+=2){const w=Pt[y]*P,A=Pt[y+1]*P;for(let R=w;R<A;R++)if(e[E++]!==c[R])return!1}return!0}function Kg(e,t,r){const i=Je?1:0;for(let a=0;a<rn;a++){const o=yt[a];if(!o.valid||o.gamutP3!==i||o.underN!==ea||o.picked!==ta)continue;let l=!0;for(let f=0;f<6;f++)if(o.key[f]!==t[f]){l=!1;break}if(!(!l||!zg(o.grab,e))&&Hg(o.under,o.refs,r))return o}for(let a=0;a<rn;a++){const o=yt[a];if(!o.valid||o.gamutP3!==i||o.underN!==ea||o.picked!==ta)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!l)continue;const f=Wg(o,e,r,t[2]);if(f&&qg(o.under,o.refs,r,f[0],f[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function Hg(e,t,r){let i=0;for(let a=0;a<ta;a++){const o=cn[a]*P,l=c[o+20];if(t&&t[a]){if(!(l<0)||l===c[r*P+20]||_r.get(l)!==t[a])return!1;for(let f=0;f<P;f++)if(f!==20&&e[i+f]!==c[o+f])return!1}else for(let f=0;f<P;f++)if(e[i+f]!==c[o+f])return!1;i+=P}for(let a=0;a<ns;a+=2){const o=Pt[a]*P,l=Pt[a+1]*P;for(let f=o;f<l;f++)if(e[i++]!==c[f])return!1}return!0}const Vg=16;let Kn=new Int32Array(0);const la=new Set,ku=new Set,rl=new Set,tc=new Map,bs=new Map;function kp(e,t){return e.px0+e.w+t<=le[0]||e.px0>=le[0]+le[2]+t||e.pb0+e.h+t<=le[1]||e.pb0>=le[1]+le[3]+t}let vs=0,ws=!1,Du=-1;function Lu(e,t,r,i){if(la.clear(),vs=0,e<=0)return 0;Kn.length<e&&(Kn=new Int32Array(e)),Kn.fill(0,0,e);const a=new Map;let o=!1;for(let _=0;_<e;){const m=_*P,h=Math.round(c[m+5]);if(h===8){let b=Math.round(c[m+12]);b<0&&(b=0),_+1+b>e&&(b=e-_-1),_+=1+b;continue}const g=c[m+20]|0;g<0&&(a.set(g,(a.get(g)||0)+1),h===5&&c[m+22]<-.5&&(o=!0)),_++}if(!o)return 0;const l=[];let f=-1,s=0,u=0,d=0;const p=1/(i>0?i:1);for(let _=0;_<e;){const m=_*P,h=Math.round(c[m+5]);if(h===8){let b=Math.round(c[m+12]);b<0&&(b=0),_+1+b>e&&(b=e-_-1),_+=1+b;continue}const g=c[m+20]|0;if(g<0&&h===5&&c[m+22]<-.5&&l.length<Vg&&c[m+11]<=.001&&c[m+15]>=.999&&Math.abs(c[m+6]-1)<=.001&&c[m+12]===0&&c[m+13]===0&&c[m+14]===0&&c[m+32]===0&&c[m+24]===0&&c[m+25]===0&&c[m+26]===0&&c[m+27]===0&&c[m+44]===0&&c[m+45]===0&&c[m+46]===0&&c[m+47]===0&&c[m+4]===0&&c[m+36]===0&&c[m+37]===0&&c[m+38]===0&&c[m+39]===0){const b=Math.max(c[m],c[m+16]),v=Math.max(c[m+1],c[m+17]),E=Math.min(c[m]+c[m+2],c[m+18]),y=Math.min(c[m+1]+c[m+3],c[m+19]);E>b&&y>v&&a.get(g)===1&&(l.push({idx:_,tid:g,vx0:b,vy0:v,vx1:E,vy1:y}),la.add(g))}if((h===5||h===6)&&g<0){let b=0;if(h===6){const v=c[m+7]<0?0:Math.abs(c[m+7]),y=c[m+7]>=-.001&&c[m+7]<=.1&&c[m+11]<.12&&c[m+11]>.01&&v<.1?1.2:v,w=Math.abs(c[m+7])<.01&&c[m+11]>.005&&c[m+11]<.31?2.2:1;b=3*y+c[m+21]*w*(1+Math.abs(c[m+22]))+Math.max(c[m+23],0)+2}g!==u?(f=_,s=h,u=g,d=b):h===6&&b>d&&(d=b)}else if((h===2||h===7||h===10||h===11||h===18)&&c[m+23]<0&&c[m+32]===0&&s===6&&l.length>0){const b=Math.max(c[m],0),v=Math.max(c[m+1],0),E=Math.min(c[m]+c[m+2],t),y=Math.min(c[m+1]+c[m+3],r);if(E>b&&y>v){let w,A,R,M;h===2||h===7?[w,A,R,M]=Cl(c,m):h===10?(w=c[m]+c[m+2]*.5,A=c[m+1]+c[m+3]*.5,R=M=Math.max(-c[m+23]*.5,1)):(w=c[m]+c[m+2]*.5+c[m+6],A=c[m+1]+c[m+3]*.5+c[m+7],R=M=Math.max(-c[m+23]*.5,1));const F=[Math.max(w-.76*R-p,0),Math.max(A-.6*M-p,0),Math.min(w+.76*R+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(b,F[0]),k=Math.min(v,F[1]),U=Math.max(E,F[2]),K=Math.max(y,F[3]),D=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let I=l.length-1;I>=0;I--){const B=l[I];if(!(B.idx>=f)&&B.vx0<=S&&B.vy0<=k&&B.vx1>=U&&B.vy1>=K){let q=!1,z=B.idx+1,W=0,X=!1;for(let H=B.idx+1;H<f;){const j=H*P,se=Math.round(c[j+5]);if(se===12){X=!1,H++;continue}if(se===8){let de=Math.round(c[j+12]);if(de<0&&(de=0),H+1+de>e&&(de=e-H-1),c[j+32]!==0){q=!0;break}const ge=Math.max(c[j+7],0)*3+Math.max(c[j+14],0)+4;let xe=c[j],te=c[j+1],G=c[j]+c[j+2],Y=c[j+1]+c[j+3];for(let fe=H+1;fe<H+1+de;fe++){const pe=fe*P;Math.round(c[pe+5])===12||c[pe+2]<=0||c[pe+3]<=0||(c[pe]<xe&&(xe=c[pe]),c[pe+1]<te&&(te=c[pe+1]),c[pe]+c[pe+2]>G&&(G=c[pe]+c[pe+2]),c[pe+1]+c[pe+3]>Y&&(Y=c[pe+1]+c[pe+3]))}if(G+ge>D[0]&&xe-ge<D[2]&&Y+ge>D[1]&&te-ge<D[3]){q=!0;break}X=!1,H+=1+de;continue}if(se===9){if(Og(H,H,D)){q=!0;break}X=!1,H++;continue}const ne=c[j+20];if(ne<0?(!X||ne!==W)&&(z=H,W=ne,X=!0):(z=H,X=!1),Og(H,z,D)){q=!0;break}H++}q||(Kn[_]=B.tid,vs++);break}}}}}_++}return vs}function Tw(e,t){const r=Ng(e);let i=-1,a=-1,o=-1,l=-1,f=-1,s=-1;for(let p=0;p<rn;p++){if(ku.has(p)||rl.has(yt[p]))continue;const _=yt[p];if((s<0||_.used<yt[s].used)&&(s=p),_.used>t)continue;const m=_.bt!==null,h=m&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?h&&(o<0||_.used<yt[o].used)&&(o=p):h?i<0&&(i=p):m?l<0&&(l=p):a<0&&(a=p),(f<0||_.used<yt[f].used)&&(f=p)}const u=i>=0?i:a>=0?a:o>=0?o:l>=0?l:f>=0?f:s,d=yt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=_}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=zn(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function Rw(e,t){t.used=++rs,t.lastFrame=$a+1,xw(e,t.bt,t.bw,t.bh)}const _r=new Map;function rc(e,t){const r=c[e*P+20],i=t&&t.valid?t.key:null;_r.has(r)?_r.get(r)!==i&&_r.set(r,null):_r.set(r,i)}function Aw(e,t,r,i){(!e.under||e.under.length<ea||e.under.length>Math.max(ea*4,P*64))&&(e.under=new Float32Array(Math.max(ea,P)));const a=e.under;let o=null,l=0;for(let s=0;s<ta;s++){const u=cn[s]*P,d=c[u+20];if(d<0){const p=_r.get(d);if(!p||d===c[i*P+20])return;(o??=[])[s]=p}for(let p=0;p<P;p++)a[l+p]=c[u+p];l+=P}for(let s=0;s<ns;s+=2){const u=Pt[s]*P,d=Pt[s+1]*P;a.set(c.subarray(u,d),l),l+=d-u}e.underN=ea,e.picked=ta,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const f=i*P;e.gx=c[f],e.gy=c[f+1],e.gw=c[f+2],e.gh=c[f+3],e.gkind=c[f+5],e.key=r,e.refs=o,e.gamutP3=Je?1:0,e.valid=!0}function Mw(e,t,r,i,a,o,l,f,s=null){Du=-1;const u=el(e,t,r,s);if(!u)return rc(e,null),!1;const d=[Un(),Cn(),ui(),a,o,l];let p=Qe===Re?.fb?tc.get(e):null,_=p||Sp(e,r,i,u,s);!p&&_&&(p=Kg(u,d,e));let m=!1;if(!p){m=!0,bw(u),p=Tw(u,f);const E=!Xe||u.px0>=le[0]&&u.px0+u.w<=le[0]+le[2]&&u.pb0>=le[1]&&u.pb0+u.h<=le[1]+le[3];_&&!hr&&E&&(Aw(p,u,d,e),p.valid||(_=!1))}rc(e,p),Du=yt.indexOf(p),Rw(u,p);const h=m&&(_||!ls),g=bg(e,r,u,h,pt,as,dn,m&&!h,p.valid?p.key:null),b=g.length>0;b&&iw(g,as);const v=Zv(e,t,r,h,as,dn,s);return mp(),m||b||v?yi():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pt||Me),ht++),!0}function yi(){n.bindFramebuffer(n.FRAMEBUFFER,Qe);const e=gu();n.viewport(0,0-e,Un(),Cn()),Xe?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1]-e,le[2],le[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(Gi),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Dn||Me),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,Ar),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pt||Me),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,na[Vo]||Me),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,ue.tex[ue.cur]||Me),ht++,ft=null}const Es=4096,Yg=16384,jg=2,Sw=8,$g=140,sa=new Int32Array($g*5),ir=new Int32Array($g*5),_n={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},gn={x0:0,y0:0,x1:0,y1:0},Gt=new Float32Array(4),Ti=[0,0],xn=new Int32Array(11),bn=new Int32Array(11),vn=new Int32Array(11),wn=new Int32Array(11);function Qg(e,t,r,i){const a=e.x0+r,o=e.y0+r,l=e.x1-r,f=e.y1-r;if(t<o||t>f||l<=a)return!1;const s=t<(e.y0+e.y1)*.5,u=s?e.r0:e.r3,d=s?e.r1:e.r2,p=s?t-o:f-t;let _=0,m=0;const h=u-r;if(h>0&&p<h){const E=h-p;_=h-Math.sqrt(Math.max(h*h-E*E,0))}const g=d-r;if(g>0&&p<g){const E=g-p;m=g-Math.sqrt(Math.max(g*g-E*E,0))}const b=a+_,v=l-m;return Ti[i]=b,Ti[i+1]=v,b<v}function Fw(e,t,r,i){const a=Qg(e,t,i,0),o=Ti[0],l=Ti[1],f=Qg(e,r,i,0),s=Ti[0],u=Ti[1],d=Math.max(o,s),p=Math.min(l,u);return Ti[0]=d,Ti[1]=p,a&&f&&d<p}function Dp(e,t,r,i,a){const o=c[e+2]*.5,l=c[e+3]*.5,f=Math.min(o,l);if(f<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){Gt[u]=Math.min(-d,f)*i;continue}const p=Math.min(d,f);if(p<=0){Gt[u]=0;continue}if(f-p<.25*p)return!1;Gt[u]=Math.min(p*1.25,f)*i}const s=r*i;return a.x0=c[e]*i+s,a.y0=(c[e+1]-t)*i+s,a.x1=(c[e]+c[e+2])*i-s,a.y1=(c[e+1]-t+c[e+3])*i-s,a.r0=Math.max(Gt[0]-s,0),a.r1=Math.max(Gt[1]-s,0),a.r2=Math.max(Gt[2]-s,0),a.r3=Math.max(Gt[3]-s,0),a.x0<a.x1&&a.y0<a.y1}function kw(e,t){for(let r=16;r<P;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function Jg(e,t,r,i,a,o,l){const f=t===2?c[e+7]*3+2:1;let s=Math.floor((c[e]-f)*r),u=Math.floor((c[e+1]-f)*r),d=Math.ceil((c[e]+c[e+2]+f)*r),p=Math.ceil((c[e+1]+c[e+3]+f)*r);c[e+35]<.5&&(s=Math.max(s,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(s=Math.max(s,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),gn.x0=Math.max(s,i),gn.y0=Math.max(u,a),gn.x1=Math.min(d,o),gn.y1=Math.min(p,l)}function Dw(e,t,r,i,a,o,l,f){for(let W=0;W<4;W++)if(c[e+24+W]>0||c[e+44+W]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;Jg(e,0,t,r,i,a,o);const s=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(s,u);for(let W=0;W<4;W++){const X=c[e+36+W];if(X<0){Gt[W]=Math.min(-X,d)*t;continue}const H=Math.min(X,d);if(H<=0){Gt[W]=0;continue}if(d-H<.25*H)return-1;Gt[W]=Math.min(H*1.25,d)*t}const p=jg,_=c[e]*t,m=c[e+1]*t,h=(c[e]+c[e+2])*t,g=(c[e+1]+c[e+3])*t,b=Math.max(Math.ceil(c[e+16]*t)+1,r),v=Math.max(Math.ceil(c[e+17]*t)+1,i),E=Math.min(Math.floor(c[e+18]*t)-1,a),y=Math.min(Math.floor(c[e+19]*t)-1,o),w=gn.x0,A=gn.x1,R=gn.y0,M=gn.y1;let F=Math.ceil(_+p),S=Math.floor(h-p),k=Math.ceil(m+p),U=Math.floor(g-p);if(F<b&&(F=b),S>E&&(S=E),k<v&&(k=v),U>y&&(U=y),F<w||k<R||S>A||U>M||F>=S||k>=U)return-1;let K=Math.ceil(_+Math.max(Gt[0],Gt[3])),D=Math.floor(h-Math.max(Gt[1],Gt[2])),I=Math.ceil(m+Math.max(Gt[0],Gt[1])),B=Math.floor(g-Math.max(Gt[3],Gt[2]));if(K<F&&(K=F),D>S&&(D=S),I<k&&(I=k),B>U&&(B=U),K>D){const W=(K+D)/2|0;K=D=W<F?F:W>S?S:W}if(I>B){const W=(I+B)/2|0;I=B=W<k?k:W>U?U:W}xn[0]=K,bn[0]=k,vn[0]=D,wn[0]=I,xn[1]=F,bn[1]=I,vn[1]=S,wn[1]=B,xn[2]=K,bn[2]=B,vn[2]=D,wn[2]=U,xn[3]=w,bn[3]=R,vn[3]=A,wn[3]=k,xn[4]=w,bn[4]=k,vn[4]=K,wn[4]=I,xn[5]=D,bn[5]=k,vn[5]=A,wn[5]=I,xn[6]=w,bn[6]=I,vn[6]=F,wn[6]=B,xn[7]=S,bn[7]=I,vn[7]=A,wn[7]=B,xn[8]=w,bn[8]=B,vn[8]=K,wn[8]=U,xn[9]=D,bn[9]=B,vn[9]=A,wn[9]=U,xn[10]=w,bn[10]=U,vn[10]=A,wn[10]=M;let q=0,z=0;for(let W=0;W<11;W++){const X=xn[W],H=bn[W],j=vn[W],se=wn[W];if(j<=X||se<=H)continue;const ne=z*5;l[ne]=X,l[ne+1]=H,l[ne+2]=j,l[ne+3]=se,l[ne+4]=W<3?1:0,W<3&&(q+=(j-X)*(se-H)),z++}return q<f||q<z*Yg?-1:z}function Lw(e){const t=Math.round(c[e*P+5]);return t===0||t===2}let Pu=!0,nc=!0;function Zg(e,t,r,i,a,o,l,f,s){if(!Pu)return-1;const u=e*P,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!Dp(u,c[u+13],0,r,_n))return-1}else{if(e+1>=t)return-1;const X=u+P;if(Math.round(c[X+5])!==0||c[X+20]!==0||c[X+11]!==1||c[X+22]>0||c[X+6]>0&&c[X+15]!==1||!kw(u,X))return-1;for(let H=0;H<4;H++)if(c[X+24+H]>0||c[X+44+H]>0)return-1;if(c[X+53]!==0||c[X+55]!==0||c[X+57]!==0||c[X+59]!==0||!Dp(X,0,0,r,_n))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<Yg?-1:Dw(u,r,i,a,o,l,f,s);if(c[u+11]!==0||c[u+6]<=0||!Dp(u,0,c[u+6],r,_n))return-1}else return-1;Jg(u,d,r,i,a,o,l);const p=gn.x0,_=gn.y0,m=gn.x1,h=gn.y1,g=m>p&&h>_?(m-p)*(h-_):0;if(g<=Es)return-1;const b=jg,v=_,E=h;let y=Math.ceil(_n.y0+b),w=Math.floor(_n.y1-b);const A=Math.max(_n.r0,_n.r1),R=Math.max(_n.r2,_n.r3),M=Math.max(p,Math.ceil(_n.x0+b)),F=Math.max(_,y),S=Math.min(m,Math.floor(_n.x1-b)),k=Math.min(h,w);if((S>M&&k>F?(S-M)*(k-F):0)<=2*Es)return-1;let K=y+Math.ceil(A),D=w-Math.ceil(R);K>D&&(K=D=(K+D)/2|0);const I=X=>X<v?v:X>E?E:X;y=I(y),w=I(w),K=I(K),D=I(D);let B=g+Es,q=-1,z=-1;const W=Math.max(K-y,w-D);for(let X=1;X<=32&&(X===1||(W/X|0)>=Sw);X*=2){let H=0,j=0;for(let se=0;se<2*X+3;se++){let ne,de;if(y>=w){if(se>0)break;ne=v,de=E}else if(se===0)ne=v,de=y;else if(se<=X)ne=y+((K-y)*(se-1)/X|0),de=y+((K-y)*se/X|0);else if(se===X+1)ne=K,de=D;else if(se<=2*X+1){const te=se-X-2;ne=D+((w-D)*te/X|0),de=D+((w-D)*(te+1)/X|0)}else ne=w,de=E;if(ne>=de)continue;let ge=0,xe=0;if(ne>=y&&de<=w&&Fw(_n,ne,de,b)&&(ge=Math.max(p,Math.ceil(Ti[0])),xe=Math.min(m,Math.floor(Ti[1]))),ge>=xe){if(m>p){const te=H*5;ir[te]=p,ir[te+1]=ne,ir[te+2]=m,ir[te+3]=de,ir[te+4]=0,H++,j+=(m-p)*(de-ne)+Es}}else{if(ge>p){const te=H*5;ir[te]=p,ir[te+1]=ne,ir[te+2]=ge,ir[te+3]=de,ir[te+4]=0,H++,j+=(ge-p)*(de-ne)+Es}if(m>xe){const te=H*5;ir[te]=xe,ir[te+1]=ne,ir[te+2]=m,ir[te+3]=de,ir[te+4]=0,H++,j+=(m-xe)*(de-ne)+Es}}}if(j<B&&(B=j,z=H,f.set(ir.subarray(0,H*5),0)),q>=0&&j>=q)break;q=j}return z}function Ri(e,t){cg(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function ic(e){if(!nc)return!1;const t=e*P;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function Lp(e,t,r,i,a,o){if(!(t>0&&r>0))return!1;const l=e*P;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-i)<=1e-6&&Math.abs(c[l+9]-a)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function Pw(e,t,r){const i=Un(),a=Cn(),o=ui(),l=gu(),f=Xe?le[0]:0,s=Xe?a-(le[1]+le[3]):0,u=Xe?le[0]+le[2]:i,d=Xe?a-le[1]:a,p=qe&&ee===0||x.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let m=e;m<t;m++){if(!Lw(m))continue;if(p){const E=m*P;if(Math.round(c[E+5])===0&&c[E+11]>0&&c[E+6]<=0&&(c[E+2]*c[E+3]*o*o<p||c[E+36]===0&&c[E+37]===0&&c[E+38]===0&&c[E+39]===0||c[E+22]!==0||c[E+23]!==0))continue}const h=Zg(m,r,o,f,s,u,d,sa,p);if(h<0)continue;m>_&&Ri(_,m-_),n.enable(n.SCISSOR_TEST);let g=!1;const b=i/o,v=a/o;for(let E=0;E<h;E++){const y=E*5,w=!!(sa[y+4]&&z_());(E===0||w!==g)&&(Lt(w?Ua:ft),w&&(jf!==b||$f!==v)&&(n.uniform2f(mf,b,v),jf=b,$f=v),g=w),n.scissor(sa[y],a-sa[y+3]-l,sa[y+2]-sa[y],sa[y+3]-sa[y+1]),Ri(m,1)}g&&Lt(ft),Xe?n.scissor(le[0],le[1]-l,le[2],le[3]):n.disable(n.SCISSOR_TEST),_=m+1}t>_&&Ri(_,t-_)}const ve=12582912,Rt=16777216,eo=20971520,Uu=4194303,e1=1,Pp=2,Up=4,Cp=8,Np=16,t1=32,xR=64,Cu=-1,r1=1,n1=2,i1=4,a1=8,Uw=65536,o1=8,Cw=16777216,En=16,Nw=256,Ip=268435456,Bp=1048576,l1=1572863,Iw=2097151,Ge=new Map;let nl=new Float32Array(P*256);const Hn=new Map;let ac=null,Vn=null;const Op=new Float32Array(64),Gp=new Float32Array(4);function to(e){if(e>=Rt)return null;if(e>ve)return Ge.get(e-ve);if(e>ml)return Se.get(e-ml);if(e>br){const t=mt.get(e-br);return t&&t.shown&&t.uploadedGen!==t.shownGen&&gl(t),t}return e?lt.get(e):null}function s1(e,t){for(let r=0;r<t;r++){const i=r*P,a=Math.round(e[i+5]),o=e[i+20]|0;if(o>ve&&o<Rt&&(a===4||a===17)){const l=Ge.get(o-ve);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const Bw=4,Ow=1e4,Gw=100,f1=1e3,Ht=new Set,ys=new Set;let Ai=[],Xp=0,oc=1/0,c1=0,u1=0,zp=-1/0;function Xw(){let e=0;for(const t of Ge.values())e+=t.w*t.h*(t.isF16?8:4);return e}function d1(){Ge.clear(),Ht.clear(),ys.clear(),Ai=[],oc=1/0,zp=-1/0}function p1(e){Ut(e),ua(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function zw(e,t,r){performance.now()-c1>=Ow&&(oc=1/0);const i=Xw()+t*r*4;if(i>=oc||n.isContextLost&&n.isContextLost())return null;const a=n.createTexture(),o=n.createFramebuffer();if(!a||!o)return a&&n.deleteTexture(a),o&&n.deleteFramebuffer(o),null;n.bindTexture(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0);const l={tex:a,fb:o,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return Ai.push({id:e,L:l,bytes:i,fence:null}),l}function Wp(){if(Xp||!Ai.length)return;const e=Ai[Ai.length-1];e.fence||(e.fence=Go()),Xp=setTimeout(()=>{Xp=0,me(0,qp)},Bw)}function m1(e,t,r){p1(t),Ge.delete(e);for(const i of Ht){const a=Ge.get(i);a?.job?.tids.has(ve+e)&&m1(i,a,!0)}r&&(u1=performance.now(),ys.add(e),V1(e))}function qp(e=!0,t=0){if($||!n||!Ai.length)return;if(n.isContextLost&&n.isContextLost()){Ai=[];return}if(e&&!Ai.some(l=>l.fence&&Xo(l.fence))){Wp();return}const r=Ai;Ai=[];const i=Mt(n),a=performance.now(),o=a-zp<f1;for(const l of r){if(l.fence&&Nn(l.fence,!1),Ge.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const f=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(f&&!i){l.L.unsure=!1;continue}!f||o?(oc=Math.min(oc,l.bytes),c1=a):zp=a,m1(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function Kp(e){for(const t of Ht){const r=Ge.get(t)?.job;r&&e(r,t)&&fa(t)}}function Nu(e,t,r){const i=e.get(r);return i?(Ht.size&&Kp(a=>a.tids.has(t+r)),e.delete(r),Ro(t+r),i):null}function h1(e,t,r,i){Kp(({cells:a})=>{for(let o=0;o<a.length;o+=4)if(a[o]<e+r&&e<a[o]+a[o+2]&&a[o+1]<t+i&&t<a[o+1]+a[o+3])return!0;return!1})}function lc(e,t,r){const i=Ge.get(e);if(!i||!Ht.size)return i;const a=i.w!==t||i.h!==r;return Kp((o,l)=>l!==e&&o.tids.has(ve+e)&&(a||l>=Bp&&l<=Iw)),Ge.get(e)}function Ww(e,t,r,i,a,o){const l=performance.now(),f=lc(e,t,r),s=f&&f.job?f.job.at:l;let u=f;ys.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(u.unsure&&qp(!1,e),Ge.get(e)===u);if((!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps)&&(u&&p1(u),Ge.delete(e),u=zw(e,t,r),!u||(Ge.set(e,u),f&&l-f.made<Gw&&!p())))return d();const _=mr>=0&&e>=Bp&&e<=l1&&Math.abs(i-Pn)<.001&&t===Xr&&r===zr,m={f64:a,count:o,scale:i,whole:_,angle:nr,at:s,pends:null,tids:new Set,cells:[],going:!1},h=()=>{for(let b=0;b<o*P;b+=P){const v=a[b+20]|0,E=Math.round(a[b+5]);(v>br||v>0&&(E===4||E===17))&&m.tids.add(v),(E===1||E===3||E===7||E===11)&&m.cells.push(a[b+12],a[b+13],a[b+14],a[b+15])}},g=Ht.size>0;return g&&h(),Hp(u,m)?(m.f64=Float32Array.from(typeof a.subarray=="function"?a.subarray(0,o*P):a),g||h(),u.job=m,Ht.delete(e),Ht.add(e),Ro(ve+e),hn(ve+e),at=!1,Wp(),1):p()?(Wp(),Iu(e,u,m),1):d()}function Hp(e,t,r=new Set){if(r.add(t),ee!==0||Bt||qe||!Bf()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(tr()?zd:Nf))return!1;if(!t.pends){const a=c;try{c=t.f64,qr++,t.pends=jd(t.count,t.scale).slice(),mu(t.pends)}finally{c=a,qr++,ln=-1,qi=0}}let i=!!e.unsure;for(const a of t.pends)Zd(a)||(i=!0);if(Ht.size)for(const a of t.tids){const o=a>ve?Ge.get(a-ve):null;o&&o.job&&!r.has(o.job)&&Hp(o,o.job,r)&&(i=!0)}return i}function qw(){let e=!1;for(const t of Ht){const r=Ge.get(t)?.job?.pends;r&&!r.links&&r.every(Zd)&&ep(r)}for(const t of Ht){const r=Ge.get(t);!r||!r.job?Ht.delete(t):Hp(r,r.job)?e=!0:Iu(t,r,r.job)}return e}function _1(e,t){for(let r=0;r<e;r++){const i=c[r*P+20]|0;if(i>ve&&i<Rt&&t(i-ve))return!0}return!1}function fa(e){const t=Ge.get(e);return!t||!t.job||me(0,()=>Iu(e,t,t.job)),t}const Vp=e=>e>ve&&e<Rt?fa(e-ve):to(e);function Iu(e,t,r){const{f64:i,count:a,scale:o}=r,l=t.w,f=t.h;r.going=!0;for(const R of r.tids){const M=R>ve?Ge.get(R-ve):null;M&&M.job&&!M.job.going&&Iu(R-ve,M,M.job)}if(Ge.get(e)!==t||(t.job=null,Ht.delete(e),t.unsure&&(qp(!1),Ge.get(e)!==t)))return;r.pends&&r.pends.links&&pu(r.pends,!1),ep(r.pends);const s=a*P;if(nl.length<s+P&&(nl=new Float32Array(s*2+P)),s>0){if(typeof i.subarray=="function")nl.set(i.subarray(0,s),0);else for(let R=0;R<s;R++)nl[R]=i[R];s1(nl,a)}nl.fill(0,s,s+P),qr++;const u=c,d=Qe,p=Xr,_=zr,m=Pn,h=Xe,g=le[0],b=le[1],v=le[2],E=le[3],y=hr,w=mr,A=nr;try{c=nl,Qe=t.fb,r.angle!==A&&(nr=r.angle,ht++),mr=r.whole?0:-1,r.whole&&pp(a,dn),Vt=-1,h0(a),_0(a,0,0,0,!1,0,l,f,o,!1)}finally{qe?.turn?.pend.done&&!qe.fence&&dr(qe),nr=A,c=u,qr++,ln=-1,qi=0,Qe=d,mr=w,Vt=-1,Xr=p,zr=_,Pn=m,Xe=h,le[0]=g,le[1]=b,le[2]=v,le[3]=E,hr=y,ht++,n.bindFramebuffer(n.FRAMEBUFFER,null)}j_(),t.gamutP3=Je?1:0,t.topDown=!1,Ut(t),Ro(ve+e),hn(ve+e),at=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!$&&we&&we(dv,e,0)}))}x.layerSupported=()=>Z==="webgpu"?gt()?1:0:Mn()?1:0,x.layerRender=(e,t,r,i,a,o)=>{Um(a,o)&&(a=xr,o=or);const l=nr;return me(0,()=>{const f=nr,s=l!==f;s&&(nr=l,gt()||ht++);try{if(gt())return JT(e,t,r,i,a,o);if(!n||e<=0||e>=Rt-ve||t<=0||r<=0||!(i>0)||o<0)return 0;for(let u=0;u<o;u++)if((a[u*P+20]|0)>=Rt)return 0;return Ww(e,t,r,i,a,o)}finally{s&&(nr=f,gt()||ht++)}})||0},x.layerReady=e=>{if(gt())return 1;const t=Ge.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},x.layerDestroy=e=>{me(0,()=>{const t=Nu(Ge,ve,e);t&&(t.gpu3dWgpu&&Ee&&Ee.backend&&Ee.backend.gpu3dDestroyLayer&&Ee.backend.gpu3dDestroyLayer(t),Ut(t),ua(t),t.wgpuTex&&Tr(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),hn(ve+e),at=!1,wp(!0))})},x.layerReadRgba=(e,t)=>me(0,()=>{if(Z==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=fa(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,a=r.h|0,o=i*4,l=o*a;if(l<=0||t.byteLength<l)return 0;const f=n.getParameter(n.READ_FRAMEBUFFER_BINDING),s=n.getParameter(n.PACK_ALIGNMENT);try{if(Mt(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.FLOAT,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=u[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<a;d++){const p=(a-1-d)*o,_=d*o;for(let m=0;m<o;m++){const h=u[p+m];t[_+m]=h>0?h>=1?255:Math.round(h*255):0}}}else{const u=new Uint8Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.UNSIGNED_BYTE,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(u);else for(let d=0;d<a;d++){const p=(a-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,s||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,f)}})||0,x.layerUploadRgba=(e,t,r,i)=>me(0,()=>{if(Z==="webgpu")return Ee&&Ee.backend&&Ee.backend.layerUploadRgba&&Ee.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const a=t|0,o=r|0;if(!n||(e|0)<=0||a<=0||o<=0||a>16384||o>16384||!i)return 0;const l=a*4,f=l*o;if(i.byteLength<f)return 0;fa(e|0);let s=lc(e|0,a,o);if(s&&s.isF16)return 0;const u=!!(s&&s.tex&&s.fb&&s.w===a&&s.h===o);if(!u){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||a>S||o>S)return 0}const d=new Uint8Array(f);for(let S=0;S<o;S++){const k=(o-1-S)*l;d.set(i.subarray(k,k+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),h=n.getParameter(n.UNPACK_ALIGNMENT),g=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),b=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),v=n.getParameter(n.UNPACK_ROW_LENGTH),E=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const w=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,R=null,M=null;try{if(!u)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),u?(n.bindTexture(n.TEXTURE_2D,s.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),s.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,a,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),A=!!R&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!u&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,h||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!g),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!b),n.pixelStorei(n.UNPACK_ROW_LENGTH,v|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,E|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_)}let F=w;return u||(A?(s&&(Ut(s),ua(s),F===s.tex&&(F=null),s.fb&&n.deleteFramebuffer(s.fb),s.tex&&n.deleteTexture(s.tex)),s={tex:R,fb:M,w:a,h:o,isF16:!1,f16Oom:!1,topDown:!1},Ge.set(e|0,s)):(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(s.gamutP3=Je?1:0,s.topDown=!1,Ut(s),Ro(ve+(e|0)),hn(ve+(e|0)),at=!1,1):0})||0;const Nr=new Map;let Kw=1;function Bu(e,t=!1){if(!Nr.size)return;const r=[...Nr.entries()];Nr.clear();const i=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(o)));if(!i.length||$||!we)return;const a=()=>{for(let o=0;o<i.length&&!($||!we);o++)we(Pf,i[o],-1);$||x.requestFrame()};t?queueMicrotask(a):a()}x.layerReadStart=e=>{const t=e|0;if(t<=0||$)return 0;const r=Ge.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,a=r.h|0,o=Kw++;if(gt()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Dt,cancelled:!1,notified:!1,data:null,w:i,h:a};return Nr.set(o,u),h2(t).then(d=>{if(!(u.cancelled||u.notified||$||Nr.get(o)!==u)){if(u.deviceGen!==Dt||!d||!d.px){Nr.delete(o),u.notified=!0,we&&we(Pf,o,-1),x.requestFrame();return}u.data=d.px,u.notified=!0,we&&we(Pf,o,d.px.byteLength),x.requestFrame()}},()=>{u.cancelled||u.notified||$||Nr.get(o)!==u||(Nr.delete(o),u.notified=!0,we&&we(Pf,o,-1),x.requestFrame())}),o}const l=new Uint8Array(i*a*4);if(x.layerReadRgba(t,l)!==l.byteLength)return 0;const s={layerId:t,layerGen:0,deviceGen:Dt,cancelled:!1,notified:!1,data:l,w:i,h:a};return Nr.set(o,s),queueMicrotask(()=>{s.cancelled||s.notified||$||Nr.get(o)!==s||(s.notified=!0,we&&we(Pf,o,l.byteLength),x.requestFrame())}),o},x.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=Nr.get(r);if(!i||i.cancelled||!i.data)return 0;const a=i.data.byteLength;return t.byteLength<a?0:(t.set(i.data),i.data=null,Nr.delete(r),a)},x.layerReadCancel=e=>{const t=e|0,r=Nr.get(t);r&&(r.cancelled=!0,r.data=null,Nr.delete(t))},x.layerReadRgbaAsync=async e=>{if(gt())return h2(e|0);const t=Ge.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return x.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Hw=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Vw=`#version 300 es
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
`,Yw=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function g1(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,Hw),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,Vw+e.src+Yw),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function Yp(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function jp(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=Yp();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}x.shaderCreate=(e,t,r="")=>me(0,()=>{if($||!J||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(Z==="webgpu"||Z==="pending"){const a=Z==="webgpu"?Yp():null;if(i.wgsl&&(Z==="pending"||a&&a.shaderCreate(i)))return jp(Hn.get(e)),Hn.set(e,i),1;if(i.wgpu=null,!ii("wgpu-custom-shader",Z==="webgpu"||yf,!0))return 0}return!n||!g1(i)?0:(jp(Hn.get(e)),Hn.set(e,i),1)})||0,x.shaderDestroy=e=>{me(0,()=>{const t=Hn.get(e);t&&(Hn.delete(e),jp(t))})},x.shaderRun=(e,t,r,i,a,o,l,f,s)=>me(0,()=>{if(Z==="webgpu"){const y=Hn.get(e);if(!y||e<=0||t<=0||r<=0||i<=0)return 0;const w=Yp(),A=w&&y.wgsl?w.shaderRun(y,t,r,i,a,o,l,f,s):-1;if(A!==-1)return A?1:0;if(Z==="webgpu"&&!ii("wgpu-custom-shader",!0,!0))return 0}if(Z==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const u=Math.min(4,Math.max(0,f|0)),d=ve+t;for(let y=0;y<u;y++){const w=l[y]|0;if(w===d||w>=Rt)return 0;if(w>=ve){const A=fa(w-ve);if(!A||!A.tex)return 0}}const p=Hn.get(e);if(!p||!p.prog&&!g1(p))return 0;Vn===null&&(Vn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),fa(t);let _=lc(t,r,i);const m=!_||_.w!==r||_.h!==i,h=!m&&!!_.f16Oom,g=(s&1)!==0&&Vn&&!h,b=(s&2)!==0;if(!m&&_.topDown&&_.isF16===g&&!!_.mipmaps===b&&!Ku(_,t,!1))return 0;if(m||_.isF16!==g||!!_.mipmaps!==b){const y=b?32-Math.clz32(Math.max(r,i)):1;_&&(Ut(_),ua(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex));let w=g,A=!1,R=null,M=null;if(w){Mt(n),R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA16F,r,i);let F=!1,S=!1,k;for(;(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;let U=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,b?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0);(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(U=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||U!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R),R=null,M=null,w=!1,F&&!S?A=!0:Vn=!1;n.getError()!==n.NO_ERROR;);}if(!R&&(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,b?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(R),n.bindFramebuffer(n.FRAMEBUFFER,null),0;_={tex:R,fb:M,w:r,h:i,isF16:w,mipmaps:b,mips:y,f16Oom:A,topDown:!1},Ge.set(t,_)}ac||(ac=n.createVertexArray()),Op.fill(0);const v=Math.min(64,Math.max(0,o|0));for(let y=0;y<v;y++)Op[y]=a[y];Gp.fill(0);const E=[Me,Me,Me,Me];for(let y=0;y<u;y++){const w=l[y]|0;if(w<=0)continue;const A=to(w);A&&A.tex&&(E[y]=A.tex,w>ve&&!A.topDown&&(Gp[y]=1))}n.bindFramebuffer(n.FRAMEBUFFER,_.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),Lt(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,Op),p.uFlip&&n.uniform4fv(p.uFlip,Gp);for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,E[y]),p.uTex[y]&&n.uniform1i(p.uTex[y],y);n.bindVertexArray(ac),n.drawArrays(n.TRIANGLES,0,3),b&&(n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D));for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,Me);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),Lt(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),ft=null,ht++,_.gamutP3=void 0,_.topDown=!1,Ut(_),Ro(ve+t),hn(ve+t),at=!1,1})||0;let $p=null,Ts=null,Rs=null,As=null,Ms=null,At=null;function jw(){if($p===n&&Ts&&Rs&&As&&Ms)return!0;$p=null,Ts=null,Rs=null,As=null,Ms=null,At=null;const e=`#version 300 es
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
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const a=n.createProgram();return n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(a,n.LINK_STATUS)?(Ts=a,At={view:n.getUniformLocation(a,"u_view"),sel1:n.getUniformLocation(a,"u_sel1"),sel2:n.getUniformLocation(a,"u_sel2"),tint:n.getUniformLocation(a,"u_tint"),params:n.getUniformLocation(a,"u_params"),flip:n.getUniformLocation(a,"u_flip"),t0:n.getUniformLocation(a,"u_t0"),t1:n.getUniformLocation(a,"u_t1")},Rs=n.createVertexArray(),As=n.createBuffer(),Ms=n.createBuffer(),$p=n,!0):(n.deleteProgram(a),!1)}function ro(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}x.meshDrawBatch=(e,t,r,i,a,o,l,f,s,u)=>me(0,()=>{if(Z==="webgpu")return Ee&&Ee.backend&&Ee.backend.meshDrawBatch(e,t,r,i,a,o,l,f,s,u)?1:0;if(!n||e<=0||t<=0||r<=0||o<0||f<0||u<0||o>0&&(!a||a.length<o*4)||f>0&&(!l||l.length<f)||u>0&&(!s||s.length<u*24))return 0;const d=ve+e;for(let m=0;m<u;m++){const h=m*24,g=ro(s[h]),b=ro(s[h+1]),v=ro(s[h+2]),E=ro(s[h+3]),y=ro(s[h+4]),w=ro(s[h+5]),A=ro(s[h+6]);if(g===null||b===null||v===null||E===null||y===null||w===null||A===null||E===d||y===d||E>=Rt||y>=Rt||w<0||w>6||A<0||A>2||b<3||g<0||b>f-g||v<0||v>=o)return 0;const R=o-v;for(let M=0;M<b;M++){const F=l[g+M];if(F<0||F>=R)return 0}}if(Ht.size)for(let m=0;m<u;m++)Vp(s[m*24+3]),Vp(s[m*24+4]);if(!jw())return 0;fa(e);let p=lc(e,t,r);if(p&&p.isF16)return 0;let _=!1;if(!p||p.w!==t||p.h!==r){_=!0,p&&(Ut(p),ua(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const h=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(h),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:h,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},Ge.set(e,p)}if(!i&&!_&&p.topDown&&!Ku(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||_)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),u>0&&o>0&&f>0&&a&&l){n.enable(n.BLEND),Lt(Ts),n.bindVertexArray(Rs),n.bindBuffer(n.ARRAY_BUFFER,As),n.bufferData(n.ARRAY_BUFFER,a.subarray(0,o*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,Ms),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,f),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),At.t0&&n.uniform1i(At.t0,0),At.t1&&n.uniform1i(At.t1,1);let m=-1,h=-1;for(let g=0;g<u;g++){const b=g*24,v=s[b]|0,E=s[b+1]|0,y=s[b+2]|0;if(E<3||v<0||v+E>f||y<0||y>=o)continue;const w=s[b+3]|0,A=s[b+4]|0;let R=s[b+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):R===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):R===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(R===3,R===4,R===5,R===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=R),y!==h){const S=y*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),h=y}At.view&&n.uniform4f(At.view,s[b+8],s[b+9],s[b+10],s[b+11]),At.sel1&&n.uniform4f(At.sel1,s[b+12],s[b+13],s[b+14],s[b+15]),At.sel2&&n.uniform4f(At.sel2,s[b+16],s[b+17],s[b+18],s[b+19]),At.tint&&n.uniform4f(At.tint,s[b+20],s[b+21],s[b+22],s[b+7]),At.params&&n.uniform4f(At.params,s[b+6],w>0?1:0,0,0);const M=w>0?to(w):null,F=A>0?to(A):null;At.flip&&n.uniform2f(At.flip,w>ve&&w<Rt&&!(M&&M.topDown)?1:0,A>ve&&A<Rt&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Me),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Me),n.drawElements(n.TRIANGLES,E,n.UNSIGNED_INT,v*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Me),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),Lt(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Me)),ft=null,ht++,p.gamutP3=void 0,p.topDown=!1,Ut(p),Ro(ve+e),hn(ve+e),at=!1,1})||0;const x1=[4,8,12,16,4];function b1(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const a=t.getInt32(i,!0);return i+=4,a},f32(){if(i+4>r)return null;const a=t.getFloat32(i,!0);return i+=4,a},bool(){const a=this.i32();return a===0||a===1?a===1:null},str(){const a=this.i32();if(a===null||a<0||a>r-i)return null;const o=a===0?"":j0(e.subarray(i,i+a));return i+=a,o}}}function Qp(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=b1(t),i=r.str(),a=r.str(),o=r.str(),l=r.str(),f=r.str();if(i===null||a===null||o===null||l===null||f===null)return null;const s=r.i32();if(s===null||s<0||s>En)return null;const u=[];let d=0;for(let G=0;G<s;G++){const Y=r.i32(),fe=r.str();if(Y===null||Y<0||Y>=En||d&1<<Y||fe===null)return null;d|=1<<Y,u.push({slot:Y,name:fe})}const p=r.i32();if(p===null||p<0||p>En)return null;const _=[];let m=0;for(let G=0;G<p;G++){const Y=r.i32(),fe=r.i32(),pe=r.str();if(Y===null||Y<0||Y>=En||fe===null||fe<0||fe>=En||m&1<<Y||pe===null)return null;m|=1<<Y,_.push({texSlot:Y,sampSlot:fe,name:pe})}const h=r.i32(),g=r.i32();if(h===null||h<0||g===null||g<0||g>En)return null;const b=[];let v=0;for(let G=0;G<g;G++){const Y=r.i32(),fe=r.i32(),pe=r.i32();if(Y===null||Y<0||Y>=En||v&1<<Y||fe===null||fe<0||fe>4||pe===null||pe<0)return null;v|=1<<Y,b.push({location:Y,format:fe,offset:pe})}const E=r.i32(),y=r.bool(),w=r.i32(),A=r.i32(),R=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),k=r.i32(),U=r.bool(),K=r.i32(),D=r.i32(),I=r.i32(),B=r.i32(),q=r.i32(),z=r.i32();if(E===null||E!==0&&E!==3&&E!==7||y===null||w!==1&&w!==4||A===null||A<0||A>2||R===null||R<0||R>2||M===null||M<0||M>1||F===null||S===null||k===null||k<0||k>8||U===null||K===null||D===null||I===null||B===null||q===null||z===null||K<0||K>9||D<0||D>9||I<0||I>4||B<0||B>9||q<0||q>9||z<0||z>4)return null;let W=!1,X=0,H=0,j=[{stride:h,stepMode:0,attrs:b.slice()}],se="",ne="",de="",ge="",xe="",te="";if(r.pos<r.len){const G=r.bool(),Y=r.f32(),fe=r.f32(),pe=r.i32();if(G===null||Y===null||!Number.isFinite(Y)||fe===null||!Number.isFinite(fe)||pe===null||pe<1||pe>o1)return null;W=G,X=Y,H=fe,j=[];for(let Fe=0;Fe<pe;Fe++){const Ve=r.i32(),Ce=r.i32();if(Ve===null||Ve<0||Ce!==0&&Ce!==1)return null;j.push({stride:Ve,stepMode:Ce,attrs:[]})}for(let Fe=0;Fe<g;Fe++){const Ve=r.i32();if(Ve===null||Ve<0||Ve>=pe)return null;j[Ve].attrs.push(b[Fe])}}for(let G=0;G<j.length;G++){const Y=j[G];for(let fe=0;fe<Y.attrs.length;fe++){const pe=Y.attrs[fe],Fe=x1[pe.format];if(pe.offset+Fe>Y.stride)return null}}return r.pos<r.len&&(se=r.str(),ne=r.str(),de=r.str(),se===null||ne===null||de===null)||r.pos<r.len&&(ge=r.str(),xe=r.str(),te=r.str(),ge===null||xe===null||te===null)||r.pos!==r.len?null:{glslVs:i,glslFs:a,mslSrc:o,mslVs:l,mslFs:f,hlslSrc:se,hlslVs:ne,hlslFs:de,wgslSrc:ge,wgslVs:xe,wgslFs:te,uniformBlocks:u,textureBindings:_,streams:j,attrs:b,colorFormat:E,hasDepth:y,sampleCount:w,topology:A,cullMode:R,frontFace:M,depthTest:F,depthWrite:S,depthCompare:k,blendEnabled:U,srcRgb:K,dstRgb:D,opRgb:I,srcAlpha:B,dstAlpha:q,opAlpha:z,polygonOffsetEnabled:W,polygonOffsetFactor:X,polygonOffsetUnits:H}}function v1(e,t){if(!t||t.byteLength<4||t.byteLength>Ip)return null;const r=e?e.length|0:0;if(r<0||r>Nw)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=i.byteLength;if(a.getInt32(0,!0)!==r)return null;if(r===0)return o===4?[]:null;const f=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||f.has(p))return null;f.add(p)}let s=4;const u=[];for(let d=0;d<r;d++){if(s+4>o)return null;const p=a.getInt32(s,!0);if(s+=4,p<=0||p>o-s)return null;const _=Qp(i.subarray(s,s+p));if(!_)return null;u.push(_),s+=p}return s===o?u:null}function w1(e,t,r,i,a,o,l){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||o!==1&&o!==4)return null;const f=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),s=b1(f),u=s.i32();if(u!==0&&u!==1)return null;const d=[s.f32(),s.f32(),s.f32(),s.f32()];for(let R=0;R<4;R++)if(d[R]===null||!Number.isFinite(d[R]))return null;const p=s.i32(),_=s.f32();if(p!==0&&p!==1||_===null||!Number.isFinite(_)||_<0||_>1||o===4&&u!==1||a&&p!==1)return null;const m=s.i32(),h=s.i32(),g=s.i32(),b=s.i32();if(m===null||h===null||g===null||b===null||m<0||h<0||g<=0||b<=0||m>t-g||h>r-b)return null;const v=s.i32();if(v===null||v<0||v>Uw||v*60>s.len-s.pos)return null;const E=ve+i,y=Rt+i,w=(l&Np)!==0,A=[];for(let R=0;R<v;R++){const M=s.i32(),F=s.i32();if(M===null||M<=0||F===null||F<1||F>o1)return null;const S=[];for(let te=0;te<F;te++){const G=s.i32();if(G===null||G<=0)return null;S.push(G)}const k=s.i32(),U=s.i32(),K=s.i32(),D=s.i32(),I=s.i32();if(k===null||k<0||U!==0&&U!==1||K===null||K<0||D===null||D<0||I===null||I<0||I>Cw)return null;const B=s.i32();if(B===null||B<0||B>En)return null;const q=[];let z=0;for(let te=0;te<B;te++){const G=s.i32(),Y=s.i32();if(G===null||G<0||G>=En||z&1<<G||Y===null||Y<=0)return null;z|=1<<G,q.push({slot:G,bufId:Y})}const W=s.i32();if(W===null||W<0||W>En)return null;const X=[];let H=0;const j=new Map;for(let te=0;te<W;te++){const G=s.i32(),Y=s.i32(),fe=s.i32(),pe=s.i32();if(G===null||G<0||G>=En||Y===null||Y<0||Y>=En||H&1<<G||fe===null||fe<=0||pe===null||pe<=0||j.has(Y)&&j.get(Y)!==pe||fe===E||fe===y||fe===Rt||fe===eo||fe>=eo+Uu+1||fe>Rt&&fe<eo&&!w)return null;H|=1<<G,j.set(Y,pe),X.push({tslot:G,sslot:Y,tid:fe,sid:pe})}const se=s.i32(),ne=s.i32(),de=s.i32(),ge=s.i32(),xe=s.i32();if(se!==0&&se!==1||ne===null||de===null||ge===null||xe===null||se===1&&(ge<0||xe<0))return null;A.push({pipeId:M,vbIds:S,ibId:k,ibU32:U===1,count:K,first:D,instCount:I,uniforms:q,textures:X,hasSc:se===1,sx:ne,sy:de,sw:ge,sh:xe})}return s.pos!==s.len?null:{hasCc:u===1,cc:d,hasCd:p===1,cd:_,vx:m,vy:h,vw:g,vh:b,draws:A}}function Jp(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function E1(e,t,r,i,a,o,l){if(!Number.isInteger(e)||e<=0||e>Uu||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const f=Jp(i);if(!f)return null;const s=!!a;if(i===6&&s||!o||!(o.byteLength>0))return null;const u=t*r*f.bpp;if(!Number.isSafeInteger(u)||u!==o.byteLength)return null;const d=o instanceof Uint8Array?o:new Uint8Array(o.buffer||o,o.byteOffset||0,o.byteLength);return{info:f,wantMips:s,u8:d}}const Zp=new Float32Array(1),y1=new Uint32Array(Zp.buffer);function Ou(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function $w(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function em(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function Gu(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,a;if(r===0)if(i===0)a=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,a=t|r<<23|i<<13}else r===31?a=t|2139095040|i<<13:a=t|r+112<<23|i<<13;return y1[0]=a>>>0,Zp[0]}function Qw(e){Zp[0]=e;const t=y1[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,a=t&8388607;if(i<=0){if(i<-10)return r;const f=a|8388608,s=14-i;let u=f>>>s;const d=f&(1<<s)-1,p=1<<s-1;return(d>p||d===p&&u&1)&&u++,r|u}if(i>=31)return i===143&&a!==0?r|32256:r|31744;let o=r|i<<10|a>>>13;const l=a&8191;return(l>4096||l===4096&&o&1)&&o++,o}function Jw(e,t,r,i,a,o){const l=Jp(e);if(!l||e===6)return null;const f=l.bpp,s=new Uint8Array(a*o*f),u=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(s.buffer,s.byteOffset,s.byteLength):null;for(let p=0;p<o;p++){const _=Math.min(p*2,i-1),m=Math.min(_+1,i-1);for(let h=0;h<a;h++){const g=Math.min(h*2,r-1),b=Math.min(g+1,r-1),v=(_*r+g)*f,E=(_*r+b)*f,y=(m*r+g)*f,w=(m*r+b)*f,A=(p*a+h)*f;if(e===0)for(let R=0;R<4;R++)s[A+R]=em((t[v+R]+t[E+R]+t[y+R]+t[w+R])*(.25/255));else if(e===1){for(let R=0;R<3;R++){const M=(Ou(t[v+R]/255)+Ou(t[E+R]/255)+Ou(t[y+R]/255)+Ou(t[w+R]/255))*.25;s[A+R]=em($w(M))}s[A+3]=em((t[v+3]+t[E+3]+t[y+3]+t[w+3])*(.25/255))}else{const R=e===2?2:4;for(let M=0;M<R;M++){const F=(Gu(u.getUint16(v+M*2,!0))+Gu(u.getUint16(E+M*2,!0))+Gu(u.getUint16(y+M*2,!0))+Gu(u.getUint16(w+M*2,!0)))*.25;d.setUint16(A+M*2,Qw(F),!0)}}}}return s}function T1(e,t,r,i,a){const o=[{w:t,h:r,data:i}];if(!a||t<=1&&r<=1)return o;let l=t,f=r,s=i;for(;l>1||f>1;){const u=l>1?l>>1:1,d=f>1?f>>1:1,p=Jw(e,s,l,f,u,d);if(!p)return null;o.push({w:u,h:d,data:p}),s=p,l=u,f=d}return o}let ca=null,Ss=0,tm=0,Xu=0,sc=0,R1=0,fc=null,il=null,al=null,Mi=null;const Si=new Map,ol=new Map,Yn=new Map,no=[],ll=new Map;function A1(){return x.env("INVAR_GPU3D_DEBUG")==="1"}const Zw=60,io=new Set;function Fs(){no.length=0,Si.clear(),ol.clear(),Yn.clear(),ll.clear(),ca=null,Ss=0,tm=0,Xu=0,sc=0,R1=0,fc=null,il=null,al=null,Mi=null}function Ut(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===ca&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function ua(e){if(io.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function eE(){const e=n&&n===ca&&!(n.isContextLost&&n.isContextLost());for(const t of Ge.values())Ut(t),ua(t);if(e){for(const t of Si.values())t.buf&&n.deleteBuffer(t.buf);for(const t of ol.values())t.samp&&n.deleteSampler(t.samp);for(const t of Yn.values())ao(t),t.was&&ao(t.was);for(const t of ll.values())t.tex&&n.deleteTexture(t.tex);Mi&&n.deleteVertexArray(Mi)}Fs()}function jn(){return!n||n.isContextLost&&n.isContextLost()?(Fs(),!1):(ca!==n&&(Fs(),ca=n,Ss=n.getParameter(n.MAX_SAMPLES)|0,tm=n.getParameter(n.MAX_TEXTURE_SIZE)|0,Xu=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,sc=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,R1=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,Vn===null&&(Vn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),al=n.DEPTH_COMPONENT32F),!0)}function M1(){if(!jn())return!1;if(fc!==null)return fc;if(!Vn||Ss<4)return fc=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,a=null;try{Mt(n);const o=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(o&&o.length>0&&o[0]>=4&&(i=n.createRenderbuffer(),a=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{a&&n.deleteFramebuffer(a),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return fc=e,e}function S1(){if(!jn())return!1;if(il!==null)return il;if(Ss<4)return il=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),a=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const o=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,f=null,s=null,u=null;try{for(Mt(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,al,2,2),f=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),s=n.createTexture(),n.bindTexture(n.TEXTURE_2D,s),n.texStorage2D(n.TEXTURE_2D,1,al,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),u=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{f&&n.deleteFramebuffer(f),u&&n.deleteFramebuffer(u),l&&n.deleteRenderbuffer(l),s&&n.deleteTexture(s),n.bindTexture(n.TEXTURE_2D,o),n.activeTexture(a),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return il=e,e}function rm(){if(!jn())return 0;let e=e1|Np;return Ss>=4&&(e|=Pp),Vn&&(e|=Up),M1()&&(e|=Cp),S1()&&(e|=t1),e}function tE(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function F1(e){return e===1?2:e===2?4:0}function k1(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function sl(e,t,r,i){let a=-1;const o=r+i;if(t===2)for(let l=r;l<o;l++){const f=l*2,s=e[f]|e[f+1]<<8;s!==65535&&s>a&&(a=s)}else for(let l=r;l<o;l++){const f=l*4,s=(e[f]|e[f+1]<<8|e[f+2]<<16|e[f+3]<<24)>>>0;s!==4294967295&&s>a&&(a=s)}return a}function rE(e,t,r,i){const a=e.sliceMaxCache;if(!a)return sl(e.shadow,t,r,i);const o=r+":"+i,l=a.get(o);if(l!==void 0)return l.max;const f=sl(e.shadow,t,r,i);return a.size>=256&&a.clear(),a.set(o,{first:r,end:r+i,max:f}),f}function nE(e,t,r){if(!jn()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>Ip)return 0;const i=F1(t),a=tE(t),o=i?k1(r).slice():null,l=o||r,f=n.getParameter(a===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:a===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),s=n.createBuffer();if(!s)return 0;let u=!0;try{Mt(n),n.bindBuffer(a,s),n.bufferData(a,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(u=!1)}catch{u=!1}finally{n.bindBuffer(a,f)}if(!u)return n.deleteBuffer(s),0;const d=Si.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),Si.set(e,{buf:s,usage:t,target:a,byteLen:l.byteLength,shadow:o,maxIndex:i?sl(o,i,0,Math.floor(o.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function iE(e,t,r){if(!jn()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=Si.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const a=F1(i.usage),o=a?k1(r).slice():null,l=o||r,f=A1();try{if(f&&Mt(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),f){const s=n.getError();if(s!==n.NO_ERROR){for(x.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+s.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(a){const s=Math.floor(i.byteLen/a);if(t===0&&o.byteLength===i.byteLen)i.shadow.set(o,0),i.maxIndex=sl(i.shadow,a,0,s),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const u=Math.floor(t/a),d=Math.min(s,Math.ceil((t+o.byteLength)/a));if(d>u){const p=i.maxIndex,_=sl(i.shadow,a,u,d-u);i.shadow.set(o,t);const m=sl(i.shadow,a,u,d-u);if(m>=p?i.maxIndex=m:_===p&&(i.maxIndex=sl(i.shadow,a,0,s)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[h,g]of i.sliceMaxCache)g.first<d&&u<g.end&&i.sliceMaxCache.delete(h)}else i.shadow.set(o,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function aE(e){const t=Si.get(e);t&&(Si.delete(e),n&&n===ca&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function D1(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function L1(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function P1(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function zu(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function U1(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function oE(e,t,r,i,a,o){if(!jn()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||a<0||a>5||o<0||o>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,D1(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,D1(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,L1(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,L1(a,!1)),o!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,P1(o))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const f=ol.get(e);f&&f.samp&&n.deleteSampler(f.samp);const s=(i===0||i===3||i===5)&&(a===0||a===3);return ol.set(e,{samp:l,compare:o!==0,minFilter:a,nearest:s}),1}function lE(e){const t=ol.get(e);t&&(ol.delete(e),n&&n===ca&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function sE(){return rm()!==0?"webgl2":""}function fE(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function cE(e,t,r,i,a,o){if(!jn())return 0;const l=E1(e,t,r,i,a,o,Ec(n));if(!l)return 0;const f=T1(i,t,r,l.u8,l.wantMips);if(!f)return 0;const s=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,u=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),h=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),g=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),b=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),v=n.getParameter(n.UNPACK_ROW_LENGTH),E=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS),w=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(Mt(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,f.length,s,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,f.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:f.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<f.length;M++){const F=f[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,u,d,fE(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,w),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!h),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!g),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b),n.pixelStorei(n.UNPACK_ROW_LENGTH,v|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,E|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,_)}const R=ll.get(e);return R&&R.tex&&n.deleteTexture(R.tex),ll.set(e,{tex:A,w:t,h:r,fmt:i,levels:f.length}),1}function uE(e){const t=ll.get(e);t&&(ll.delete(e),n&&n===ca&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function dE(e,t){let r=0;const i=e.length;for(;r<i;){const s=e.charCodeAt(r);if(s===32||s===9||s===13||s===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let a=r+8,o=-1,l=!1;for(;a<i;)if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===42){const s=e.indexOf("*/",a+2);if(s===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const u=e.indexOf(`
`,a);u!==-1&&u<s&&(l=!0),a=s+2}else if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===47)for(;a<i&&e.charCodeAt(a)!==10;)a++;else if(e.charCodeAt(a)===10){o=a+1;break}else if(l){const s=e.charCodeAt(a);if(s!==32&&s!==9&&s!==13){o=a;break}a++}else a++;if(o===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let f=1;for(let s=0;s<o;s++)e.charCodeAt(s)===10&&f++;return{at:o,line:f}}function C1(e,t,r,i){const a=dE(e,t);if(!a)return null;const o=a.at>0&&e.charCodeAt(a.at-1)===10?"":`
`;return e.slice(0,a.at)+o+r+"#line "+a.line+`
`+e.slice(a.at)+i}function pE(e){return C1(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function mE(e){return e.includes("gl_PointCoord")?C1(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function hE(e){if(!e.glslVs||!e.glslFs||e.colorFormat===3&&!Vn||e.sampleCount===4&&Ss<4||e.colorFormat===3&&e.sampleCount===4&&!M1())return null;const t=pE(e.glslVs);if(!t)return null;const r=mE(e.glslFs);return r?{prog:null,desc:e,job:null,was:null,src:[t,r],shaders:null,fence:null,since:0,step:Wu}:null}function N1(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function ao(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&Nn(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=am}function I1(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const a=i.findIndex(o=>!n.getShaderParameter(o,n.COMPILE_STATUS));return a>=0?console.error("invar gpu3d GLSL "+(a?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[a])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),ao(e),!1}for(const a of i)n.deleteShader(a);e.shaders=null;for(let a=0;a<r.uniformBlocks.length;a++){const o=r.uniformBlocks[a];if(!o.name)continue;const l=n.getUniformBlockIndex(t,o.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,o.slot)}Lt(t);for(let a=0;a<r.textureBindings.length;a++){const o=r.textureBindings[a];if(!o.name)continue;const l=n.getUniformLocation(t,o.name);l&&n.uniform1i(l,o.texSlot)}return ft=null,ht++,gE(e),!0}function _E(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function gE(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let s=0;s<i;s++){const u=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(u);(p===void 0||d>p)&&r.set(u,d>0?d:0)}const a=new Set,o=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let s=0;s<o;s++){const u=n.getActiveAttrib(e.prog,s);if(!u||!u.name||u.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,u.name);if(d<0)continue;const p=(u.size>0?u.size:1)*_E(u.type);for(let _=0;_<p;_++)a.add(d+_)}const l=[];for(let s=0;s<t.streams.length;s++){const u=t.streams[s];let d=0;for(let p=0;p<u.attrs.length;p++){const _=u.attrs[p];if(!a.has(_.location))continue;const m=_.offset+x1[_.format];m>d&&(d=m)}l.push({stride:u.stride,stepMode:u.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const f=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let s=0;s<f;s++){const{name:u,type:d}=n.getActiveUniform(e.prog,s),p=t.textureBindings.find(_=>_.name===u);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const Wu=0,nm=1,im=2,am=3,xE=4,bE=100;let qu=null;const vE=()=>ct<0&&!globalThis.__mbrender&&Jl();function B1(e,t){for(const o of e)if(om(o|0)===0)return 0;const r=[];for(const o of t){const l=hE(o);if(!l)return 0;r.push(l)}const i=vE();if(!i){for(let o=0;o<r.length;o++)if(N1(r[o]),!I1(r[o])){for(let l=0;l<o;l++)ao(r[l]);return 0}}const a={ids:Array.from(e,o=>o|0),pipes:r};for(let o=0;o<r.length;o++)r[o].job=a,r[o].was=Yn.get(a.ids[o])||null,Yn.set(a.ids[o],r[o]);return i?(no.push(a),qu||G1()):O1(a,!1),1}function O1(e,t){e.pipes.forEach((r,i)=>{const{was:a}=r;if(r.job=r.was=null,!t){a&&ao(a);return}ao(r),Yn.get(e.ids[i])===r&&(a?Yn.set(e.ids[i],a):Yn.delete(e.ids[i]))})}function G1(){if(!no.length||!jn())return;const e=performance.now(),t=tr();let r=!1,i=!1,a=!1;const o=()=>!r||performance.now()-e<xE,l=t?no.slice():no.slice(0,1),f=d=>e-d.since>zd,s=d=>l.some(p=>p.pipes.some(_=>_.step===d&&(d===Wu||!Xo(_.fence)&&!f(_))));let u=s(im)||!t&&(s(Wu)||s(nm));for(const d of l){let p=0,_=!1;for(const m of d.pipes){if(m.step===Wu&&o()&&(t||!i))N1(m),t||(m.fence=Go()),m.since=e,m.step=nm,r=i=!0;else if(m.step===nm&&!u&&o()&&(!t||n.getProgramParameter(m.prog,Bl.COMPLETION_STATUS_KHR)||f(m))){if(m.fence&&Nn(m.fence,!0),m.fence=null,r=!0,!I1(m)){_=!0;break}u=!0,m.warms&&wE(m),m.fence=Go(),m.since=e,m.step=im}else m.step===im&&(Xo(m.fence)||f(m))&&(Nn(m.fence,!0),m.fence=null,m.step=am);m.step!==am&&p++}p&&!_||(no.splice(no.indexOf(d),1),O1(d,_),a=!0)}if(a&&x.requestFrame(),no.length&&!qu){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),qu=null,me(0,G1)},p=qu={raf:requestAnimationFrame(d),timer:setTimeout(d,bE)}}}function wE(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),a={fb:null,rbs:[],bufs:[],texs:[],samps:[]},o=(f,s)=>{const u=n.createBuffer();return a.bufs.push(u),n.bindBuffer(f,u),n.bufferData(f,s,n.STATIC_DRAW),u},l=(f,s)=>{const u=n.createRenderbuffer();a.rbs.push(u),n.bindRenderbuffer(n.RENDERBUFFER,u),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,s,1,1):n.renderbufferStorage(n.RENDERBUFFER,s,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,f,n.RENDERBUFFER,u)};try{if(Mi||(Mi=n.createVertexArray()),n.bindVertexArray(null),a.fb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a.fb),l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,al),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),Lt(e.prog),n.bindVertexArray(Mi),z1(t,t.hasDepth),W1(t,t.streams.map(f=>({buf:o(n.ARRAY_BUFFER,Math.max(4,f.stride*3))}))),r.size){const f=o(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const s of r)n.bindBufferBase(n.UNIFORM_BUFFER,s,f)}for(const{texSlot:f,shadow:s}of e.samplers){if(i.add(f),n.activeTexture(n.TEXTURE0+f),n.bindSampler(f,null),!s){n.bindTexture(n.TEXTURE_2D,Me);continue}const u=lm(1,1);a.texs.push(u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(X1(t),0,3,1)}catch(f){x.log("invar webgl2 gpu3d first draw ahead: "+f)}finally{q1(r,i),ft=null,ht++,n.deleteFramebuffer(a.fb);for(const f of a.rbs)n.deleteRenderbuffer(f);for(const f of a.bufs)n.deleteBuffer(f);for(const f of a.texs)n.deleteTexture(f)}}function EE(e,t){if(!jn()||e<=0)return 0;const r=Qp(t);return r?B1([e],[r]):0}function yE(e,t){if(!jn())return 0;const r=v1(e,t);return r?r.length===0?1:B1(e,r):0}function om(e){const t=Yn.get(e);return t?t.job?0:t.prog?1:-1:-1}function TE(e){const t=Yn.get(e);t&&(Yn.delete(e),n&&n===ca&&!(n.isContextLost&&n.isContextLost())&&(ao(t),t.was&&ao(t.was)),t.was=null)}function lm(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,al,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function RE(e,t,r,i,a,o,l){if(!o&&l===1)return Ut(e),!0;const f=e.gpu3dGl;if(f&&f.w===t&&f.h===r&&f.isF16===i&&f.mips===a&&f.hasDepth===o&&f.sampleCount===l&&f.colorTex===e.tex)return!0;Ut(e);const s={w:t,h:r,isF16:i,mips:a,hasDepth:o,sampleCount:l,colorTex:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null};let u=!1;try{if(Mt(n),s.passFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb),l===4){if(s.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,s.msaaColorRb),o&&(s.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,al,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s.msaaDepthRb),S1())){if(s.resolvedDepthTex=lm(t,r),s.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=s,Ut(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),o&&(s.depthTex=lm(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.depthTex,0));for(u=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{u=!1}return u?(e.gpu3dGl=s,!0):(e.gpu3dGl=s,Ut(e),!1)}function Ku(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,a=e.h|0;if(i<=0||a<=0)return!1;const o=e.mipmaps?Wo(i,a):1,l=!!e.isF16,f=e.tex,s=e.fb,u=e.flip;if(u&&u.tex&&u.fb&&u.w===i&&u.h===a&&!!u.isF16===l&&!!u.mipmaps==!!e.mipmaps&&(u.mips||1)===o){n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,u.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Me)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ut(e),e.tex=u.tex,e.fb=u.fb,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:$a},io.add(e);const w=ve+t;return Bt?To(w):hn(w),at=!1,!0}ua(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),_=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),h=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const g=n.getParameter(n.TEXTURE_BINDING_2D);let b=null,v=null,E=!1;try{for(Mt(n),b=n.createTexture(),n.bindTexture(n.TEXTURE_2D,b),n.texStorage2D(n.TEXTURE_2D,o,l?n.RGBA16F:n.RGBA8,i,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),v=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,v),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,b,0),b&&v&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,b),n.generateMipmap(n.TEXTURE_2D)),E=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(E=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(h[0],h[1],h[2],h[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,E&&g===f?null:g),n.activeTexture(_),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!E)return v&&n.deleteFramebuffer(v),b&&n.deleteTexture(b),!1;Ut(e),e.tex=b,e.fb=v,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:$a},io.add(e);const y=ve+t;return Bt?To(y):hn(y),at=!1,!0}const X1=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function z1(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:P1(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(U1(e.opRgb),U1(e.opAlpha)),n.blendFuncSeparate(zu(e.srcRgb),zu(e.dstRgb),zu(e.srcAlpha),zu(e.dstAlpha))):n.disable(n.BLEND)}function W1(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const a=i.stepMode===1?1:0;for(let o=0;o<i.attrs.length;o++){const l=i.attrs[o];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,a)}}}function q1(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Me);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),Lt(null)}function AE(e,t,r,i,a){if(e<=0||e>=Rt-ve)return 0;const o=()=>{const F=Ge.get(e);F&&Ut(F)},l=()=>(o(),0);if(!jn())return l();const f=tm;if(f<=0||t<=0||r<=0||t>f||r>f)return l();const s=(i&r1)!==0,u=(i&n1)!==0,d=(i&i1)!==0?4:1,p=(i&a1)!==0,_=rm();if(d===4&&!(_&Pp)||s&&!(_&Up)||s&&d===4&&!(_&Cp))return l();const m=w1(a,t,r,e,u,d,_);if(!m)return l();const h=p?Wo(t,r):1;fa(e);let g=lc(e,t,r);const b=!g||!g.tex||!g.fb||g.w!==t||g.h!==r||!!g.isF16!==s||!!g.mipmaps!==p||(g.mips||1)!==h,v=[];let E=!1;for(let F=0;F<m.draws.length;F++){const S=m.draws[F],k=Yn.get(S.pipeId),U=om(S.pipeId);if(U<0)return l();U===0&&(E=!0);const K=k.desc;if(K.colorFormat===3!==s||K.hasDepth!==u||K.sampleCount!==d||S.vbIds.length<K.streams.length)return l();const D=[];for(let te=0;te<S.vbIds.length;te++){const G=Si.get(S.vbIds[te]);if(!G||!G.buf||G.usage!==0)return l();D.push(G)}let I=null;if(S.ibId>0){if(I=Si.get(S.ibId),!I||!I.buf||I.usage!==(S.ibU32?2:1))return l();if(S.count>0&&S.instCount>0){const te=S.ibU32?4:2,G=S.first*te,Y=S.count*te;if(G<0||Y<0||G>I.byteLen||Y>I.byteLen-G)return l()}}const B=new Map;for(let te=0;te<S.uniforms.length;te++){const G=Si.get(S.uniforms[te].bufId);if(!G||!G.buf||G.usage!==3)return l();B.set(S.uniforms[te].slot,G)}const q=[],z=new Map;for(let te=0;te<K.uniformBlocks.length;te++){const G=K.uniformBlocks[te].slot;if(Xu>0&&G>=Xu)return l();const Y=B.get(G);if(!Y)return l();z.set(G,Y.byteLen),q.push({slot:G,buf:Y.buf})}if(S.count>0&&S.instCount>0&&k.uboMinSizes)for(const[te,G]of k.uboMinSizes){const Y=z.get(te);if(Y===void 0)return x.log("invar webgl2 gpu3d missing active UBO binding at slot "+te),l();if(Y<G)return x.log("invar webgl2 gpu3d UBO size too small at slot "+te+": "+Y+" < "+G),l()}if(S.count>0&&S.instCount>0&&k.streamChecks){let te=1/0;for(let G=0;G<k.streamChecks.length;G++){const Y=k.streamChecks[G];if(Y.activeMaxEnd===0)continue;const fe=D[G].byteLen;if(Y.stepMode===1){const pe=(S.instCount-1)*Y.stride+Y.activeMaxEnd;if(fe<pe)return x.log("invar webgl2 gpu3d instance stream too small at stream "+G+": "+fe+" < "+pe),l()}else if(I){const pe=fe<Y.activeMaxEnd?0:1+Math.floor((fe-Y.activeMaxEnd)/Y.stride);pe<te&&(te=pe)}else{const pe=(S.first+S.count-1)*Y.stride+Y.activeMaxEnd;if(fe<pe)return x.log("invar webgl2 gpu3d vertex stream too small at stream "+G+": "+fe+" < "+pe),l()}}if(I&&I.maxIndex>=te){const G=S.ibU32?4:2,Y=rE(I,G,S.first,S.count);if(Y>=te)return x.log("invar webgl2 gpu3d index out of bounds: "+Y+" >= "+te),l()}}const W=new Map,X=new Map,H=new Map,j=new Map,se=new Map,ne=new Map;for(let te=0;te<S.textures.length;te++){const G=S.textures[te],Y=ol.get(G.sid);if(!Y||!Y.samp||ne.has(G.sslot)&&ne.get(G.sslot)!==G.sid)return l();let fe=null,pe=-1,Fe=0,Ve=null;if(G.tid>=eo){if(G.tid===eo||G.tid>=eo+Uu+1)return l();const Ce=ll.get(G.tid-eo);if(!Ce||!Ce.tex)return l();fe=Ce.tex,pe=Ce.fmt,Fe=Ce.fmt===0?0:Ce.fmt===1?1:Ce.fmt===2?2:Ce.fmt===3?3:4}else if(G.tid>=Rt){const Ce=G.tid-Rt,Ye=fa(Ce),dt=Ye&&Ye.gpu3dGl;if(!Ye||!dt||!dt.hasDepth||dt.colorTex!==Ye.tex||dt.w!==Ye.w||dt.h!==Ye.h||dt.isF16!==!!Ye.isF16||dt.mips!==(Ye.mips||1))return Ye&&Ut(Ye),l();if(dt.sampleCount===4){if(!il||!dt.resolvedDepthTex)return l();fe=dt.resolvedDepthTex}else{if(!dt.depthTex)return l();fe=dt.depthTex}Fe=5}else{const Ce=Vp(G.tid);if(!Ce||!Ce.tex)return l();fe=Ce.tex,G.tid>ve&&G.tid<Rt&&(Ve={id:G.tid-ve,layer:Ce},Fe=Ce.isF16?3:0)}if(g&&(fe===g.tex||g.gpu3dGl&&(fe===g.gpu3dGl.depthTex||fe===g.gpu3dGl.resolvedDepthTex)))return l();W.set(G.tslot,fe),X.set(G.tslot,pe),H.set(G.tslot,Fe),j.set(G.tslot,Ve),ne.set(G.sslot,G.sid),se.set(G.sslot,Y)}const de=[];let ge=(s?1:0)+(u?2:0)+(d===4?4:0)+(I?S.ibU32?16:8:0);const xe=K.textureBindings.length<=11;xe||(ge=""+ge);for(let te=0;te<K.textureBindings.length;te++){const G=K.textureBindings[te];if(sc>0&&(G.texSlot>=sc||G.sampSlot>=sc))return l();const Y=W.get(G.texSlot),fe=se.get(G.sampSlot);if(!Y||!fe||!fe.samp||X.get(G.texSlot)===6&&(fe.compare||!fe.nearest))return l();const pe=j.get(G.texSlot),Fe=H.get(G.texSlot)*2+(fe.compare?1:0);xe?ge=ge*16+Fe:ge+=":"+Fe,de.push({tslot:G.texSlot,tex:Y,samp:fe.samp,srcLayerInfo:pe})}v.push({dr:S,pipe:k,vbs:D,ib:I,ubs:q,texs:de,sigKey:ge})}if(E)return Cu;const y=A1(),w=new Set,A=new Set,R=F=>{if(!y)return!0;const S=n.getError();if(S===n.NO_ERROR)return!0;for(x.log("invar webgl2 gpu3d GL error at "+F+": 0x"+S.toString(16));n.getError()!==n.NO_ERROR;);return!1};let M=!1;try{y&&Mt(n);const F=new Set;for(let K=0;K<v.length;K++){const D=v[K].texs;for(let I=0;I<D.length;I++){const B=D[I];if(!B.srcLayerInfo)continue;const{id:q,layer:z}=B.srcLayerInfo;if(!z.topDown&&!F.has(q)&&(F.add(q),w.add(0),!Ku(z,q,!0)))return o(),0;B.tex=z.tex}}if(b){w.add(0),n.activeTexture(n.TEXTURE0),Mt(n);let K=null,D=null;try{if(K=n.createTexture(),n.bindTexture(n.TEXTURE_2D,K),n.texStorage2D(n.TEXTURE_2D,h,s?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,p?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),D=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,D),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0),!K||!D||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(D&&n.deleteFramebuffer(D),K&&n.deleteTexture(K);n.getError()!==n.NO_ERROR;);return o(),0}}catch{for(D&&n.deleteFramebuffer(D),K&&n.deleteTexture(K);n.getError()!==n.NO_ERROR;);return o(),0}g&&(Ut(g),ua(g),g.fb&&n.deleteFramebuffer(g.fb),g.tex&&n.deleteTexture(g.tex),Bt?To(ve+e):hn(ve+e)),g={tex:K,fb:D,w:t,h:r,isF16:s,mipmaps:p,mips:h,f16Oom:!1,topDown:!1},Ge.set(e,g)}else if(!m.hasCc&&!g.topDown&&(w.add(0),!Ku(g,e,!0)))return o(),0;if((u||d===4)&&w.add(0),!RE(g,t,r,s,h,u,d)||(Mi||(Mi=n.createVertexArray()),!Mi))return o(),0;const S=g.gpu3dGl?g.gpu3dGl.passFb:g.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,S),n.viewport(m.vx,m.vy,m.vw,m.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.depthMask(!0);let k=0;if(m.hasCc?(n.clearColor(m.cc[0],m.cc[1],m.cc[2],m.cc[3]),k|=n.COLOR_BUFFER_BIT):b&&(n.clearColor(0,0,0,0),k|=n.COLOR_BUFFER_BIT),u&&m.hasCd&&(n.clearDepth(m.cd),k|=n.DEPTH_BUFFER_BIT),k&&n.clear(k),!R("clear"))return o(),0;w.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Me)),n.bindVertexArray(Mi);let U=!0;for(let K=0;K<v.length;K++){const{dr:D,pipe:I,vbs:B,ib:q,ubs:z,texs:W,sigKey:X}=v[K];if(D.count===0||D.instCount===0)continue;const H=!I.drawSigs||!I.drawSigs.has(X),j=I.desc;Lt(I.prog),z1(j,u),D.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(D.sx,D.sy,D.sw,D.sh)):n.disable(n.SCISSOR_TEST),H&&Mt(n),W1(j,B);for(let ne=0;ne<z.length;ne++)A.add(z[ne].slot),n.bindBufferBase(n.UNIFORM_BUFFER,z[ne].slot,z[ne].buf);for(let ne=0;ne<W.length;ne++)w.add(W[ne].tslot),n.activeTexture(n.TEXTURE0+W[ne].tslot),n.bindTexture(n.TEXTURE_2D,W[ne].tex),n.bindSampler(W[ne].tslot,W[ne].samp);const se=X1(j);if(q){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,q.buf);const ne=D.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,de=D.ibU32?4:2;n.drawElementsInstanced(se,D.count,ne,D.first*de,D.instCount)}else n.drawArraysInstanced(se,D.first,D.count,D.instCount);if(H){const ne=n.getError();if(ne===n.NO_ERROR)I.drawSigs&&I.drawSigs.add(X);else{for(;n.getError()!==n.NO_ERROR;);ne!==n.OUT_OF_MEMORY&&ne!==n.CONTEXT_LOST_WEBGL&&I.loggedSigFails&&!I.loggedSigFails.has(X)&&(I.loggedSigFails.size>=64&&I.loggedSigFails.clear(),I.loggedSigFails.add(X),x.log("invar webgl2 gpu3d GL error at first draw (sig "+X+"): 0x"+ne.toString(16))),U=!1;break}}else if(!R("draw")){U=!1;break}for(let ne=0;ne<z.length;ne++)n.bindBufferBase(n.UNIFORM_BUFFER,z[ne].slot,null);for(let ne=0;ne<W.length;ne++)n.activeTexture(n.TEXTURE0+W[ne].tslot),n.bindSampler(W[ne].tslot,null),n.bindTexture(n.TEXTURE_2D,Me)}if(!U||d===4&&g.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,S),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!R("blit-color")||u&&il&&g.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!R("blit-depth")))||p&&(w.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,g.tex),n.generateMipmap(n.TEXTURE_2D),!R("mipmap")))return o(),0;M=!0}catch(F){x.log("invar webgl2 gpu3d pass error: "+F),o(),M=!1}finally{n.isContextLost&&n.isContextLost()||q1(A,w),ft=null,ht++}return M?(g.topDown=!0,g.gamutP3=void 0,Bt?To(ve+e):hn(ve+e),at=!1,1):0}function ar(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}x.gpu3dCaps=()=>me(0,()=>{if(Z==="webgpu"){const e=ar();return e?e.gpu3dCaps()|0:0}return Z==="pending"?0:rm()|0})||0,x.gpu3dBackendName=()=>me(0,()=>{if(Z==="webgpu"){const e=ar();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return Z==="pending"?"":sE()})||"",x.gpu3dTextureCreate=(e,t,r,i,a,o)=>me(0,()=>{if(Z==="webgpu"){const l=ar();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!a,o)?1:0}return Z==="pending"?0:cE(e|0,t|0,r|0,i|0,!!a,o)?1:0})||0,x.gpu3dTextureDestroy=e=>{me(0,()=>{const t=ar();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),H1(3,e|0),uE(e|0)})},x.gpu3dBufferCreate=(e,t,r)=>me(0,()=>{if(Z==="webgpu"){const i=ar();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return Z==="pending"?0:nE(e|0,t|0,r)?1:0})||0,x.gpu3dBufferUpdate=(e,t,r)=>me(0,()=>{if(Z==="webgpu"){const i=ar();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return Z==="pending"?0:iE(e|0,t|0,r)?1:0})||0,x.gpu3dBufferDestroy=e=>{me(0,()=>{const t=ar();t&&t.gpu3dBufferDestroy(e|0),H1(0,e|0),aE(e|0)})},x.gpu3dSamplerCreate=(e,t,r,i,a,o)=>me(0,()=>{if(Z==="webgpu"){const l=ar();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,a|0,o|0)?1:0}return Z==="pending"?0:oE(e|0,t|0,r|0,i|0,a|0,o|0)?1:0})||0,x.gpu3dSamplerDestroy=e=>{me(0,()=>{const t=ar();t&&t.gpu3dSamplerDestroy(e|0),lE(e|0)})},x.gpu3dPipelineCreate=(e,t)=>me(0,()=>{if(Z==="webgpu"){const r=ar();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return Z==="pending"?0:EE(e|0,t)?1:0})||0,x.gpu3dPipelinesCreate=(e,t)=>me(0,()=>{if(Z==="webgpu"){const r=ar();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return Z==="pending"?0:yE(e,t)?1:0})||0,x.gpu3dBatchGroupSet=e=>{me(0,()=>{const t=e|0,r=ar();Z==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},x.gpu3dPipelineDestroy=e=>{me(0,()=>{const t=ar();t&&t.gpu3dPipelineDestroy(e|0),TE(e|0)})},x.gpu3dPipelineStatus=e=>me(0,()=>{if(Z==="webgpu"){const t=ar();return t?t.gpu3dPipelineStatus(e|0):-1}return Z==="pending"?-1:om(e|0)})??-1;let K1=0;x.gpu3dLastError=()=>K1,x.gpu3dPassRun=(e,t,r,i,a)=>{const o=me(0,()=>{if(Z==="webgpu"){const l=ar();return l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,a):0}return Z==="pending"?0:AE(e|0,t|0,r|0,i|0,a)});return K1=o===Cu?4:o?0:2,o&&o!==Cu?1:0};let cc=[];function ME(e,t){cc.push([e,t]),queueMicrotask(()=>{!$&&we&&we(pv,0,0)})}function H1(e,t){cc=cc.filter(r=>r[0]!==e||r[1]!==t)}function V1(e){queueMicrotask(()=>{!$&&we&&we(uv,e,0)})}x.gpu3dTakeFailures=(e,t)=>{const r=cc.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},x.gpu3dReset=()=>{cc=[],me(0,()=>{const e=ar();e&&e.gpu3dReset(),eE()})};const Kr=512,Hu=16,Y1=new Float64Array(Kr);let j1=0;for(let e=0;e<Kr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(Kr-1)));Y1[e]=t,j1+=t*t}const SE=.5*Math.sqrt(Kr*j1),Vu=new Float64Array(Kr),Yu=new Float64Array(Kr),$1=new Float32Array(Kr),sm=new Float64Array(Hu),Q1=new Int32Array(Hu),J1=new Int32Array(Hu);let $n=0,ks=0,ju=8,fm=0,cm=0,gr=0,$u=null,Qn=null,Qu=null,uc=0,um=0,dm=0,fl=null;const Z1=16e3,Ds=16e3,ex=new Int16Array(Ds);let Ls=0,Ju=0,cl=0,Ps=0,dc=0,pm=!1,mm=0,hm=0,tx=0,rx=1,nx=0,ix=0,ax=0,ox=0,lx=1,sx=0,fx=0,cx=0,ux=0,Zu=0,_m=0,e0=0,gm=0,t0=0,xm=0,r0=0,bm=0,pc=null,mc=null,n0=null,hc=null;function FE(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,a=Math.min(6400,r*.45);i>a*.5&&(i=a*.5);const o=(Kr>>1)-1,l=a/i,f=r/Kr;let s=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:s+1;p>o-d&&(p=o-d),p<1&&(p=1);const _=i*Math.pow(l,(u+1)/t);let m=Math.floor(_/f+.5);m<p&&(m=p),m>o-d&&(m=o-d),Q1[u]=p,J1[u]=m,s=m}}function kE(e,t){const r=Kr;for(let i=1,a=0;i<r;i++){let o=r>>1;for(;a&o;o>>=1)a^=o;if(a^=o,i<a){const l=e[i];e[i]=e[a],e[a]=l;const f=t[i];t[i]=t[a],t[a]=f}}for(let i=2;i<=r;i<<=1){const a=-2*Math.PI/i,o=Math.cos(a),l=Math.sin(a),f=i>>1;for(let s=0;s<r;s+=i){let u=1,d=0;for(let p=0;p<f;p++){const _=s+p,m=_+f,h=e[m]*u-t[m]*d,g=e[m]*d+t[m]*u;e[m]=e[_]-h,t[m]=t[_]-g,e[_]+=h,t[_]+=g;const b=u*o-d*l;d=u*l+d*o,u=b}}}}function vm(){fm=0,cm=0,sm.fill(0),um=0,dm=0,Ls=0,Ju=0,cl=0,Ps=0,dc=0,pm=!1,mm=0,hm=0,Zu=0,_m=0,e0=0,gm=0,t0=0,xm=0,r0=0,bm=0}function dx(e,t,r){const i=2*Math.PI*t/e,a=Math.cos(i),l=Math.sin(i)/(2*r),f=1+l;return[(1-a)*.5/f,(1-a)/f,(1-a)*.5/f,-2*a/f,(1-l)/f]}function px(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>Z1;if(i&&tx!==r){const o=Math.min(6500,r*.45);[rx,nx,ix,ax,ox]=dx(r,o,.541196100146197),[lx,sx,fx,cx,ux]=dx(r,o,1.3065629648763766),tx=r}const a=Z1/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const f=l-mm+.995*hm;mm=l,hm=f;let s=f;if(i){const u=rx*s+nx*Zu+ix*_m-ax*e0-ox*gm;_m=Zu,Zu=s,gm=e0,e0=u;const d=lx*u+sx*t0+fx*xm-cx*r0-ux*bm;xm=t0,t0=u,bm=r0,r0=d,s=d}for(pm||(dc=s,pm=!0,Ps=0),Ps+=a;Ps>=1;){Ps-=1;let u=a>0?1-Ps/a:1;u<0?u=0:u>1&&(u=1);let d=dc+(s-dc)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),cl>=Ds&&(Ls=(Ls+1)%Ds,cl=Ds-1),ex[Ju]=p,Ju=(Ju+1)%Ds,cl++}dc=s}}function wm(){if(mc){try{mc.port.onmessage=null,mc.disconnect()}catch{}mc=null}if(n0){try{URL.revokeObjectURL(n0)}catch{}n0=null}if(pc){try{pc.onaudioprocess=null,pc.disconnect()}catch{}pc=null}if(hc){try{hc.disconnect()}catch{}hc=null}if(fl&&(fl(),fl=null),uc&&(cancelAnimationFrame(uc),uc=0),$u){for(const e of $u.getTracks())try{e.stop()}catch{}$u=null}if(Qu=null,Qn){const e=Qn;Qn=null;try{e.close().catch(()=>{})}catch{}}}function mx(){we&&we(fv,$n,ks),x.requestFrame()}function ul(e){$n=e,e!==2&&vm(),ks++,mx()}function hx(e){if($||e!==gr||$n!==2||!Qu)return;Qu.getFloatTimeDomainData($1);let t=0,r=0;for(let i=0;i<Kr;i++){let a=$1[i];Number.isFinite(a)?a>4?a=4:a<-4&&(a=-4):a=0;const o=a-um+.995*dm;um=a,dm=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),Vu[i]=o*Y1[i],Yu[i]=0}fm=Math.min(1,Math.max(0,Math.sqrt(t/Kr))),cm=Math.min(1,Math.max(0,r)),kE(Vu,Yu);for(let i=0;i<ju;i++){const a=Q1[i],o=J1[i];let l=0;for(let f=a;f<=o;f++)l+=Vu[f]*Vu[f]+Yu[f]*Yu[f];sm[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/SE:0))}ks++,mx(),uc=requestAnimationFrame(()=>hx(e))}x.micStart=e=>{if($)return 0;const t=Math.max(1,Math.min(Hu,e|0));gr++;const r=gr;wm(),ju=t,vm(),$n=1,ks++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!$&&r===gr&&ul(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if($||r!==gr)throw o;if(o&&o.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw o}).then(o=>{if($||r!==gr){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}ul(4);return}const f=new l,s=f.createMediaStreamSource(o),u=f.createAnalyser();u.fftSize=Kr,u.smoothingTimeConstant=0,s.connect(u);const d=()=>{if(typeof f.createScriptProcessor!="function")return!1;try{const m=f.createScriptProcessor(2048,1,1),h=f.createGain();return h.gain.value=0,m.onaudioprocess=g=>{if(r!==gr||$n!==2)return;const b=g.inputBuffer;b&&b.numberOfChannels>0&&px(b.getChannelData(0),f.sampleRate||48e3)},s.connect(m),m.connect(h),h.connect(f.destination),pc=m,hc=h,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(f.audioWorklet&&typeof f.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',h=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));n0=h,f.audioWorklet.addModule(h).then(()=>{if(r!==gr||!Qn)return;const g=new AudioWorkletNode(f,"invar-mic-pcm"),b=f.createGain();b.gain.value=0,g.port.onmessage=v=>{r!==gr||$n!==2||v.data&&v.data.length&&px(v.data,f.sampleRate||48e3)},s.connect(g),g.connect(b),b.connect(f.destination),mc=g,hc=b}).catch(()=>{r!==gr||!Qn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");$u=o,Qn=f,Qu=u,FE(f.sampleRate||48e3,ju);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===gr&&($n===1||$n===2)&&(wm(),ul(5))},{once:!0});const _=()=>{$||r!==gr||$n===2||!Qn||Qn.state!=="running"||(fl&&(fl(),fl=null),ul(2),uc=requestAnimationFrame(()=>hx(r)))};if(f.state==="running")_();else{const m=()=>{r!==gr||!Qn||typeof Qn.resume=="function"&&Qn.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const h=()=>m();window.addEventListener("pointerdown",h,{passive:!0}),window.addEventListener("keydown",h,{passive:!0}),fl=()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("keydown",h)}}m()}}).catch(o=>{if($||r!==gr)return;const l=o&&o.name?o.name:"";ul(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},x.micStop=()=>{gr++,wm(),$n=0,vm(),ks++},x.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(ju,Math.max(0,(t|0)-4));e[0]=$n,e[1]=ks,e[2]=fm,e[3]=cm;for(let i=0;i<r;i++)e[4+i]=sm[i];return 4+r},x.micReadPcm=(e,t)=>{if(!e||t<2||cl<=0)return 0;const r=(t|0)>>1,i=Math.min(cl,r);for(let a=0;a<i;a++){const o=ex[Ls]&65535;Ls=(Ls+1)%Ds,e[a*2]=o&255,e[a*2+1]=o>>8&255}return cl-=i,i*2};const Em=Math.PI/180;let dl=0,da=0,oo=0,ym=0,Tm=0,Rm=0,i0=null,a0=-1,_c=0;function Am(){ym=0,Tm=0,Rm=0}function _x(){if(_c){try{clearTimeout(_c)}catch{}_c=0}}function o0(){if(_x(),i0&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",i0)}catch{}i0=null,a0=-1}function gx(){we&&we(cv,da,oo),x.requestFrame()}function l0(e){da=e,e!==2&&Am(),oo++,gx()}function xx(e){const t=r=>{if(e!==dl)return;_x();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,a=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(a)&&!Number.isFinite(o)){o0(),l0(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(a0>=0&&l-a0<15)return;a0=l,ym=Number.isFinite(i)?i*Em:0,Tm=Number.isFinite(a)?a*Em:0;let f=Number.isFinite(o)?o:0;f=(f%360+360)%360,f>180&&(f-=360),Rm=f*Em,da=2,oo++,gx()};i0=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(_c=setTimeout(()=>{_c=0,!(e!==dl||da!==1)&&(o0(),l0(4))},1e3))}x.tiltStart=()=>{dl++;const e=dl;o0(),Am();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return da=4,oo++,0;if(da=1,oo++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===dl&&(i==="granted"?xx(e):l0(3))}).catch(()=>{e===dl&&l0(3)})}catch{return da=3,oo++,0}return 1}return xx(e),1},x.tiltStop=()=>{dl++,o0(),da=0,Am(),oo++},x.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=da,e[1]=oo,e[2]=ym,e[3]=Tm,e[4]=Rm,5);const DE=512;let lo=0,yn=0,pa=0,s0=0,so=null,f0="[]",c0=0;const fo=new Map;let Hr=[],Mm=!1;function LE(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function gc(){Mm||(Mm=!0,Promise.resolve().then(()=>{Mm=!1,we&&we(mv,yn,pa),x.requestFrame()}))}function bx(){const e=[],t=so&&so.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Sm(){return JSON.stringify(bx().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function vx(){fo.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(fo.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),fo.clear(),so)try{so.onstatechange=null}catch{}so=null,f0="[]",Hr=[],s0=0}function PE(e,t,r){if(t!==lo||yn!==1||!fo.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const a=LE(i[0]);if(a===0||a!==i.length)return;for(let f=1;f<a;f++)if(i[f]>=128)return;if(Hr.length>=DE*3){s0++,gc();return}const o=a*16777216+i[0]*65536+(a>1?i[1]:0)*256+(a>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:x.now();Hr.push(e,o,l),gc()}x.midiStart=()=>{if(yn===1)return 1;lo++;const e=lo;vx();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return yn=2,pa++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return yn=3,pa++,0}return yn=1,pa++,Promise.resolve(i).then(a=>{if(e===lo){so=a;try{a.onstatechange=()=>{if(e!==lo||yn!==1)return;const o=Sm();o!==f0&&(f0=o,pa++,gc())}}catch{}f0=Sm(),pa++,gc()}},a=>{e===lo&&(yn=a&&a.name==="NotSupportedError"?2:3,pa++,gc())}),1},x.midiStop=()=>{lo++,vx(),yn=0,pa++},x.midiInputs=()=>yn===1&&so?Sm():"[]",x.midiOpen=e=>{if(yn!==1||!so)return 0;const t=bx().find(o=>String(o.id)===String(e));if(!t)return 0;c0=c0>=2147483646?1:c0+1;const r=c0,i=lo,a=o=>PE(r,i,o);try{t.addEventListener("midimessage",a);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return fo.set(r,{port:t,listener:a}),r},x.midiClose=e=>{const t=fo.get(e);if(!t)return;fo.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(fo.forEach(a=>{a.port===t.port&&(r=!0)}),!r)try{const a=t.port.close&&t.port.close();a&&a.catch&&a.catch(()=>{})}catch{}const i=[];for(let a=0;a<Hr.length;a+=3)Hr[a]!==e&&i.push(Hr[a],Hr[a+1],Hr[a+2]);Hr=i},x.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,Hr.length/3);e[0]=yn,e[1]=pa,e[2]=s0,e[3]=i,s0=0;for(let a=0;a<i*3;a++)e[4+a]=Hr[a];return Hr=Hr.slice(i*3),4+i*3};function u0(e){try{e()}catch(t){try{console.error(t)}catch{}}}function UE(){const e=hd;if(hd=null,e&&u0(e),Ef.size>0){const t=Array.from(Ef);Ef.clear();for(const r of t)u0(r.fn)}ma()}function d0(){return ot.isLost()?!1:(j_(),wf=typeof performance<"u"&&performance.now?performance.now():0,Do||(Do=!0,ee===0&&(Xl=!0,Fi=null,UE())),!0)}let Fi=null;function Us(e,t=-1,r=0){if(!(!Fi||ee!==0||Do))try{Fi(e,t,r)}catch{}}const CE={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},xc={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},NE={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};x.setBootStage=e=>{Fi=typeof e=="function"?e:null},x.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const a=typeof i?.loading=="string"?i.loading.trim():"",o=typeof i?.starting=="string"?i.starting.trim():"",l=a!==""&&a!==xc.runtime,f=o!==""&&o!==xc.start;let s=!1,u=!1,d=-1,p=-1,_=-1,m=0,h=t&&t.textContent||(l?a:xc.runtime),g,b;r&&h&&r.setAttribute("aria-valuetext",h);const v=(y,w=-1,A=0)=>{if(s||u&&y!=="ready")return;const R=CE[y];if(R===void 0||R<d)return;let M=NE[y],F="";if(y==="shaders"&&w>=0&&A>0){if(A!==m)m=A,_=-1;else if(R===d&&w<_)return;const U=Math.min(w,A);_=Math.max(_,U),M=.65+U/A*.29,F=f?o:`Compiling shaders \xB7 ${U}/${A}`}else y!=="ready"&&(F=R<=3?l?a:xc[y]:f?o:xc[y]);const S=y!=="ready"&&M!=null;let k=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));k!==null&&(y!=="ready"&&k>=100&&(k=99),k<p&&(k=p),p=k),d=R,e&&(k===null?g!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),g=null,b=null):(k!==g||S!==b)&&(e.className=S?"run":"",e.style.width=k+"%",r?.setAttribute("aria-valuenow",""+k),g=k,b=S)),F&&F!==h&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),h=F),y==="ready"&&(s=!0,Fi===v&&(Fi=null))},E=()=>{u=!0,Fi===v&&(Fi=null)};return x.setBootStage(v),{step:v,stop:E}},x.isShaderWaiting=()=>!$&&(Xt!==0||Z==="pending"&&Wc()||Z==="webgpu"&&(!Xl||Gc>0||Ee?.glassAwaited?.())),x.setOnFirstPresented=e=>{Xl?typeof e=="function"&&u0(e):hd=typeof e=="function"?e:null},x.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Xl)return u0(e),()=>{};const t={fn:e};return Ef.add(t),()=>{Ef.delete(t)}};function p0(){return m_||$||ct>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function m0(){if(Zc=!1,Po){const e=Po,t=Ff;Po=0,Ff=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(Vi){try{document.removeEventListener("visibilitychange",Vi)}catch{}Vi=null}}function Fm(){if(Kl){const e=Kl;Kl=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function IE(){Kl||typeof setTimeout!="function"||(Kl=setTimeout(()=>{Kl=0,za&&(za=!1,Zt=3,_i=null,m0())},V2))}function km(){m_=!0,Zt=3,_i=null,za=!1,Fm(),m0()}function pl(){za&&St.size===0&&$r.size===0&&(za=!1,Fm(),ma())}function BE(){Vi||typeof document>"u"||typeof document.addEventListener!="function"||(Vi=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",Vi)}catch{}Vi=null,ma()}},document.addEventListener("visibilitychange",Vi))}function wx(e=!1){if(hi||pi||!e&&ee!==0||vt.size>0||Xt||kt||De&&!tr())return!0;if(!Bt)return!1;for(let t=0;t<et;t++){const r=ae[t];if(!(t===ee||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!$d(r.extParallel)))return!0}return!1}function ki(e=!1){Zc&&!wx(e)&&(Zc=!1,ma())}function OE(e){return!!(wx(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function GE(){const e=new Float32Array(P*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=P;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=c,i=Xe,a=xr,o=or,l=Di,f=_r.size>0?Array.from(_r.entries()):null,s=Kn,u=vs,d=la.size>0?Array.from(la):null;try{c=e,xr=new Float32Array(P*2),Kn=new Int32Array(2),Um(e,2),Cg([[0,0,10,100],[0,20,100,80]]),Ap([[0,0,8,8],[20,0,8,8]],1,null,null),ec({n:1,box:new Float64Array(4),boxed:!1}),Lu(1,16,16,1)}finally{if(c=r,Xe=i,xr=a,or=o,Di=l,_r.clear(),f)for(let p=0;p<f.length;p++)_r.set(f[p][0],f[p][1]);if(Kn=s,vs=u,la.clear(),d)for(let p=0;p<d.length;p++)la.add(d[p])}}function ma(){if(!(!Xl||Po||Vi||Zt>=3)){if(p0()){km();return}typeof requestIdleCallback=="function"?(Ff=!0,Po=requestIdleCallback(Ex)):typeof setTimeout=="function"&&(Ff=!1,Po=setTimeout(Ex,16))}}function Ex(e){if(Po=0,Ff=!1,p0()){km();return}if(typeof document<"u"&&document.hidden){BE();return}if(OE(e)){typeof requestIdleCallback=="function"?ma():Zc=!0;return}if(Zt===0){if(Zt=1,Z==="webgl2"&&n&&!n.isContextLost()&&Re&&!it&&J&&J.width>0&&J.height>0&&tp())try{kg()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}ma();return}if(Zt===1){Zt=2,GE(),_i?ma():Zt=3;return}if(Zt===2){const t=_i;if(!t){Zt=3;return}const r=Sd>=7;if(r){if(St.size>0||$r.size>0){za=!0,IE();return}if(wr.size===0){Zt=3,_i=null;return}}let i=0;r&&(eu=!0);try{i=t(Sd++)}catch{i=0}finally{r&&(eu=!1,Z==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!p0()?ma():(Zt=3,_i=null)}}x.setIdlePrewarm=e=>{za=!1,Fm(),m0(),Sd=0,_i=typeof e=="function"?e:null,_i&&!p0()&&Zt>=3?Zt=2:!_i&&Zt===2&&(Zt=3),_i&&Xl&&ma()};function Dm(e=!1){return e&&!pn?!1:Dx(Ja,()=>XE(e))}function XE(e){const t=Ja,r=fs,i=cs,a=us;ee===0&&qe===void 0&&t>0&&Rn===null&&(qe=Gv());let o=ee===0&&qe,l=!1;if(o){if(n.isContextLost())return dr(o),!1;if(!Bf()||typeof requestAnimationFrame!="function")dr(o),o.fence?.draw&&(Nn(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(Zl())return dr(o),kt=ut=!0,!1;if(o.fence){const S=o.fence.sync;if(Xo(o.fence))S&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Nf)return zo();o.overdue=!0,Nn(o.fence,!1)}o.fence.draw&&dr(o),o.fence.failed?(l=!0,o=qe=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}if(ys.size&&ee===0){if(e&&performance.now()-u1<f1&&_1(t,S=>ys.has(S)))return zo();e||ys.clear()}const f=Ht.size>0&&me(0,qw)&&_1(t,S=>!!Ge.get(S)?.job);mr=1,as=hp(),ls=(e||ss)&&os===ga,ss=!1,os=ga,(!o||!kt||ln!==qr||qi!==he)&&(dn++,pp(t,dn));const s=jd(t,he,!!o);if(o&&n.isContextLost())return dr(o),!1;if(o?.turn&&!s.includes(o.turn.pend)&&dr(o),f)return mu(s),zo();const u=ee===0&&!Do&&Fi!==null;if(t>0&&s.length>0&&!l&&Bf()&&!(n.isContextLost&&n.isContextLost())&&(ee===0?typeof requestAnimationFrame=="function":!!(ae[ee]&&!ae[ee].closed&&typeof ae[ee].win.requestAnimationFrame=="function"))){mu(s);const k=typeof performance<"u"&&performance.now?performance.now():0;let U=0,K;for(let D=0;D<s.length;D++){const I=s[D],B=o&&o.overdue&&!I.done&&I.fence?.sync;Zd(I)?(U++,B&&!I.fence.failed&&(o.overdue=!1)):K=I}if(o){if(s.some(D=>D.fence?.failed))dr(o),o=qe=null;else{if(K)return dr(o),o.fence=K.fence,o.started=k,u&&Us("shaders",-1,s.length),zo();if(zv(s,o))return zo()}if(n.isContextLost())return!1;if(o=qe,o&&s.links)return zo()}else if(U<s.length){u&&Us("shaders",tr()?U:-1,s.length),(!sr||U>ko)&&(sr=k||Number.MIN_VALUE,ko=U),ee===0&&Zl()&&(Wi=!0);const D=tr()?zd:Nf;if(!(sr>0&&k>sr&&k-sr>=D))return zo()}else u&&tr()&&Us("shaders",U,s.length);!o&&ee===0&&qe===null&&!l&&sr>0&&!Wi&&!Zl()&&U===s.length&&Q_()&&!s.some(D=>D.fence?.failed)&&k>sr&&k-sr>=kv&&(qe=J_())}Uf(),sr=0,ko=0,Wi=!1,s.links&&pu(s,!1),ep(s),u&&Us("draw"),Lu(t,J.width/he,J.height/he,he),ws=!0;let d=Cr;Cr=!1;const p=!rr||ut||Wn||kt;kt=!1,p&&(d=!1);const _=d&&!at&&!Su();d&&!_&&(!at||!Re||Re.w!==J.width||Re.h!==J.height||Su())&&(d=!1,ut=!0);const m=!p&&!ut&&oa,h=Kt.length,g=m?[]:null;if(m){for(let S=0;S<Tt;S++){const k=He[S];k.active&&k.settleLeft>0&&Kt.push([k.cx-k.hx-4,k.cy-k.hy-4,k.hx*2+8,k.hy*2+8])}for(const S of ue.slots)S.who!==0&&S.settleLeft>0&&Kt.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,ut=!0);const b=p||ut,v=!!(Re&&Re.w===J.width&&Re.h===J.height&&!n.isContextLost()&&Rn===null&&!Ei&&ct<0),E=!!(b&&o&&o.used&&!n.isContextLost()),y=E||b&&v||_;if((!b||y)&&pw(E),!Re||b&&!y)return rr=!1,ut=!1,Kt=[],at=!1,Qe=null,h0(t),Za=!1,_0(t,r,i,a,!1,1,J.width,J.height,he,!0),ws=!1,Wn=hr,gp(!0,dn),yu(),d0();let w=Fg(!b&&at,g,h),A=null,R=!1;w&&(d||Re.ride)&&(A=Dg(Re.ride,d,w),w=A&&A.parts),Re.ride=null,rl.clear(),tc.clear(),bs.clear(),Xr=J.width,zr=J.height,Pn=he,w&&Ap(w,t,t>0?Kn:null,[Xr,zr,he,r,i,a],bs,g);let M=!1;A&&(R=d&&!(o&&o.used)&&Ug(A,w),R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):kg(),M=(R||!!it)&&gw(Re.fb,R?null:it.fb,w,A),R=R&&M),Qe=R?null:M?it.fb:Re.fb;const F=M||!A;if(h0(t),Za=!1,!w||!F)_0(t,r,i,a,!1,1,J.width,J.height,he,!0),Wn=hr;else if(w.length){let S=!1;for(const k of w){for(let U=0;U<4;U++)le[U]=k[U];_0(t,r,i,a,!0,1,J.width,J.height,he,!0),S=S||hr}Wn=S}if(R)Re.ride=A;else if(M){const S=Re;Re=it,it=S}return ws=!1,rl.clear(),tc.clear(),bs.clear(),gp(!w||!F,dn),yu(),at=!Wn,Qe=null,R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),d0()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Re.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Re.w,Re.h,0,0,Re.w,Re.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),d0())}function zE(e,t,r,i,a){if(ss=Sx(),YE())return ss=!1,hp(),yu(),ip(),"quiet";const o=t*P;if(c.length<o+P&&(c=new Float32Array(o*2+P)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return s1(c,t),c.fill(0,o,o+P),c[o]=-16,c[o+1]=-16,c[o+2]=fr+32,c[o+3]=Wt+32,c[o+8]=r,c[o+9]=i,c[o+10]=a,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,qr++,Vt=-1,Ja=t,fs=r,cs=i,us=a,pn=!0,Dm(!1)?(ip(),"presented"):"deferred"}function Lm(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const a=i.createImageData(t.w,t.h);a.data.set(t.px),i.putImageData(a,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function WE(e){if(e){if(ot.kind==="webgpu"&&typeof ot.readCanvasRgbaAsync=="function"){const t=Dt,r=ee;ot.readCanvasRgbaAsync().then(i=>{!i||Dt!==t||$||r!==0&&(!ae[r]||ae[r].closed)||Lm(e,i)}).catch(()=>{});return}Lm(e,ot.readCanvasRgba())}}function qE(){if(Rn===null)return;const e=Rn;Rn=null,WE(e)}const Cs=new Map;let xr=new Float32Array(0),or=0,Di=0;const yx=8,Ir=new Float32Array(20*yx);function Pm(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function Tx(e,t,r){const i=e[t+16],a=e[t+17],o=e[t+18],l=e[t+19];if(o<i||l<a)return!0;const f=e[t],s=e[t+1],u=e[t+2],d=e[t+3],p=f+u,_=s+d;let m=Math.max(Math.min(f,p)-r,i-2),h=Math.max(Math.min(s,_)-r,a-2),g=Math.min(Math.max(f,p)+r,Math.max(i,o)+2),b=Math.min(Math.max(s,_)+r,Math.max(a,l)+2);if(g<m||b<h)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const v=e[t+60],E=e[t+61],y=e[t+62],w=e[t+63];if(m=Math.max(m,v-2),h=Math.max(h,E-2),g=Math.min(g,Math.max(v,y)+2),b=Math.min(b,Math.max(E,w)+2),g<m||b<h)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const v=e[t+40],E=e[t+41],y=e[t+42],w=e[t+43];if(m=Math.max(m,v-2),h=Math.max(h,E-2),g=Math.min(g,Math.max(v,y)+2),b=Math.min(b,Math.max(E,w)+2),g<m||b<h)return!0}return!1}function KE(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let a=1/0,o=1/0,l=-1/0,f=-1/0,s=1;for(let u=0;u<i;u++){const d=u*P,p=Pm(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const _=t[d],m=t[d+1],h=t[d+2],g=t[d+3],b=t[d+16],v=t[d+17],E=t[d+18],y=t[d+19];if(!Number.isFinite(_)||!Number.isFinite(m)||!Number.isFinite(h)||!Number.isFinite(g)||!Number.isFinite(b)||!Number.isFinite(v)||!Number.isFinite(E)||!Number.isFinite(y)){e.allCullable=0,e.allUnclipped=0;return}const w=_+h,A=m+g,R=Math.min(_,w)-p,M=Math.max(_,w)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(R<a&&(a=R),M>l&&(l=M),F<o&&(o=F),S>f&&(f=S),s){const k=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),U=r[u]&15,K=U===15?b<=R&&E>=M&&v<=F&&y>=S:U===0&&b<=-1e5&&E>=1e5&&v<=-1e5&&y>=1e5;(!k||!K)&&(s=0)}}e.minX=a,e.minY=o,e.maxX=l,e.maxY=f,e.allCullable=1,e.allUnclipped=s&&a>=-1e5&&l<=1e5&&o>=-1e5&&f<=1e5?1:0}function HE(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*P);for(let a=0;a<r;a++){const o=a*P;if(Math.round(t[o+5])===8)return 0;const l=Pm(t,o);if(l>=0&&Tx(t,o,l))return 0;for(let f=o,s=o+P;f<s;f++){const u=i[f];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}x.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*P||r.length<i){Cs.delete(e);return}const a=new Float32Array(i*P),o=new Int32Array(i);a.set(t.length===a.length?t:t.subarray(0,a.length));for(let f=0;f<i;f++)o[f]=r[f];let l=!1;for(let f=0;f<i;f++)if(a[f*P+5]===13){l=!0;break}Cs.set(e,{owner:ee,a,masks:o,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function Rx(e,t,r,i,a,o){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>a&&(e[t+18]=a),e[t+19]>o&&(e[t+19]=o)}function Ax(e,t,r,i,a,o,l,f,s,u,d){const p=Di?-1:Pm(e,t);if(p>=0&&d){const h=e[t],g=e[t+1],b=e[t+2],v=e[t+3];if(f<o||s<l||Math.max(h,h+b)+i+p<o-2||Math.min(h,h+b)+i-p>f+2||Math.max(g,g+v)+a+p<l-2||Math.min(g,g+v)+a-p>s+2)return}const _=or*P,m=xr;m.set(e.subarray(t,t+P),_),u&&(m[_]+=i,m[_+1]+=a,r!==0&&(r&15&&(r&1&&(m[_+16]+=i),r&2&&(m[_+17]+=a),r&4&&(m[_+18]+=i),r&8&&(m[_+19]+=a)),r&240&&(r&16&&(m[_+40]+=i),r&32&&(m[_+41]+=a),r&64&&(m[_+42]+=i),r&128&&(m[_+43]+=a)),r&245760&&(r&16384&&(m[_+60]+=i),r&32768&&(m[_+61]+=a),r&65536&&(m[_+62]+=i),r&131072&&(m[_+63]+=a))),p<0&&m[_+5]===17?(m[_+32]+=i,m[_+33]+=a,m[_+34]+=i,m[_+35]+=a,m[_+36]+=i,m[_+37]+=a,m[_+38]+=i,m[_+39]+=a):r&7936&&(r&256&&(m[_+33]+=i,m[_+34]+=a),r&512&&(m[_+52]+=a),r&1024&&(m[_+54]+=a),r&2048&&(m[_+56]+=i),r&4096&&(m[_+58]+=i)),d&&Rx(m,_,o,l,f,s)),!(p>=0&&Tx(m,_,p))&&(or++,Di?Di--:Math.round(m[_+5])===8&&(Di=Math.max(0,Math.trunc(Math.fround(m[_+12]+.5)))))}function Mx(e,t,r,i){const a=Math.min(r,Math.max(1,e[t+14]|0)),o=i<yx&&Cs.get(e[t+12]|0),l=e[t+13]|0;let f=0;if(o&&o.owner===ee&&(o.heads||l>=0&&l<=o.n-a)){const u=e[t],d=e[t+1],p=e[t+16],_=e[t+17],m=e[t+18],h=e[t+19],g=!!(p||_||m||h);if(!o.heads&&!Di){if((!i&&e[t+11]>=1||g)&&(o.allCullable<0&&KE(o),o.allCullable)){if(!i&&e[t+11]>=1)return a;if(g){if(m<p||h<_||o.maxX<=1e8&&o.minX>=-1e8&&o.maxY<=1e8&&o.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(o.maxX+u<p-2.0001||o.minX+u>m+2.0001||o.maxY+d<_-2.0001||o.minY+d>h+2.0001))return a;if(o.allUnclipped&&o.minX+u>=p&&o.maxX+u<=m&&o.minY+d>=_&&o.maxY+d<=h&&o.minX+u>=-1e5&&o.maxX+u<=1e5&&o.minY+d>=-1e5&&o.maxY+d<=1e5){const E=or*P,y=xr,w=o.masks;y.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),E);for(let A=0;A<a;A++){const R=E+A*P,M=w[l+A];y[R]+=u,y[R+1]+=d,M!==0&&(M&15&&(y[R+16]+=u,y[R+17]+=d,y[R+18]+=u,y[R+19]+=d),M&240&&(M&16&&(y[R+40]+=u),M&32&&(y[R+41]+=d),M&64&&(y[R+42]+=u),M&128&&(y[R+43]+=d)),M&245760&&(M&16384&&(y[R+60]+=u),M&32768&&(y[R+61]+=d),M&65536&&(y[R+62]+=u),M&131072&&(y[R+63]+=d)),M&7936&&(M&256&&(y[R+33]+=u,y[R+34]+=d),M&512&&(y[R+52]+=d),M&1024&&(y[R+54]+=d),M&2048&&(y[R+56]+=u),M&4096&&(y[R+58]+=u))),y[R+16]<p&&(y[R+16]=p),y[R+17]<_&&(y[R+17]=_),y[R+18]>m&&(y[R+18]=m),y[R+19]>h&&(y[R+19]=h)}return or+=a,a}}}if(!g&&u===0&&d===0&&(o.copy<0&&(o.copy=HE(o)),o.copy))return xr.set(l===0&&a===o.n?o.a:o.a.subarray(l*P,(l+a)*P),or*P),or+=a,a}const b=o.a,v=o.masks;for(let E=o.heads?0:l;E<o.n&&f<a;E++){const y=E*P;if(b[y+5]!==13){Ax(b,y,v[E],u,d,p,_,m,h,!0,g),f++;continue}const w=i*20;Ir.set(b.subarray(y,y+20),w),Ir[w]+=u,Ir[w+1]+=d,Ir[w+15]+=e[t+15],g&&(Ir[w+16]||Ir[w+17]||Ir[w+18]||Ir[w+19]?Rx(Ir,w,p,_,m,h):(Ir[w+16]=p,Ir[w+17]=_,Ir[w+18]=m,Ir[w+19]=h)),f+=Mx(Ir,w,a-f,i+1)}}const s=Math.min(a-f,Di);return s&&(xr.fill(0,or*P,(or+s)*P),or+=s,Di-=s),a}function VE(e,t){const r=xr,i=1-t;let a=0;for(let o=e;o<or;o++){const l=o*P,f=r[l+5];if(f===14){a++;continue}f===15&&(a=Math.max(0,a-1)),!a&&(r[l+11]*=i,f===0||f===16?r[l+15]*=i:(f===1&&r[l+4]>.5||f===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function Um(e,t){let r=0;for(;r<t&&e[r*P+5]!==13;)r++;if(r>=t)return!1;xr.length<t*P&&(xr=new Float32Array(2*t*P)),or=Di=0;for(let i=0;i<t;){const a=i*P;if(e[a+5]!==13)Ax(e,a,0,0,0,0,0,0,0,!1,!1),i++;else{const o=or;i+=Mx(e,a,t-i,0),e[a+11]&&VE(o,e[a+11])}}return!0}x.present=(e,t,r,i,a)=>{!(rr&&ot.canPresentQuiet?.())&&Um(e,t)&&(e=xr,t=or);const o=ot.present(e,t,r,i,a);return o==="deferred"&&ee===0&&(xd=!0),Rn!==null&&o==="presented"&&qE(),o};function Sx(){return rr&&!ut&&!Cr&&Kt.length===0&&!Wn&&!!Re&&at&&Re.w===J.width&&Re.h===J.height}function Fx(){return Sx()&&!oa&&!g0()&&ct<0&&!Ei&&Rn===null}function YE(){return Fx()?(rr=!1,!0):!1}let Vt=-1;function h0(e){if(Vt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>Ji&&(console.warn("invar: instances past "+Ji*64+" not drawn: "+t),r=Ji),!Dn||r>Nl){let l=Nl||16;for(;l<r;)l*=2;l>Ji&&(l=r),Dn&&n.deleteTexture(Dn),Dn=sg(Jh,l),Nl=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Dn);const i=Math.min(t,r*64),a=i>>6,o=i&63;a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Jh,a,n.RGBA,n.FLOAT,c,0),o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,a,o*16,1,n.RGBA,n.FLOAT,c,a*64*P),n.activeTexture(n.TEXTURE0),Vt=e}function kx(e,t){let r=0,i=0,a=0;for(let o=e;o<t;){if(Math.round(c[o*P+5])===8){o+=1+yp(o,t);continue}const l=c[o*P+20]|0;let f=o+1;if(l<0){for(;f<t&&(c[f*P+20]|0)===l;)f++;if(l!==a){a=l;const s=Xe&&!vs&&bs.get(o),u=s&&s.end===f?s.m:el(o,f,t);u&&(!Xe||!kp(u,0))&&(u.w>r&&(r=u.w),u.h>i&&(i=u.h))}}o=f}(r>$i||i>Qi)&&(Eg(r,i),yi())}function _0(e,t,r,i,a,o=1,l=J.width,f=J.height,s=he,u=!1){const d=bu;bu=!!u&&o<.999;try{_r.clear();const p=e*P;Pu=x.env("INVAR_STRIPS")!=="0",nc=x.env("INVAR_FAST_RECT")!=="0",hr=!1,Xe=a;const _=Qe,m=Xe,h=le[0],g=le[1],b=le[2],v=le[3];Xr=l,zr=f,Pn=s,n.bindFramebuffer(n.FRAMEBUFFER,Qe),n.viewport(0,0,l,f),a?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1],le[2],le[3])):n.disable(n.SCISSOR_TEST);let E=0;if(e&&o===1&&nc&&l<=4096&&f<=4096&&Number.isInteger(s)&&s>=1&&s<=4&&c[0]===0&&c[1]===0&&c[2]*s===l&&c[3]*s===f&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&Lp(0,l/s,f/s,c[8],c[9],c[10]))for(n.clearColor(c[8],c[9],c[10],1),E=1;E<e&&ic(E);){const X=E*P;if(c[X+8]!==c[8]||c[X+9]!==c[9]||c[X+10]!==c[10]||c[X+11]!==1)break;E++}else n.clearColor(t,r,i,o);if(n.clear(n.COLOR_BUFFER_BIT),e===0){a&&(n.disable(n.SCISSOR_TEST),Xe=!1);return}const y=jd(e,s),w=Oo(16,Pa,y),A=Oo(1,ud,y);pt=null,Ot.fill(0),xt.fill(0),qf.fill(0),Kf=0,gi=0,mn=0,mp(),n.bindVertexArray(Gi),Vt!==e&&h0(e),yi();let R=e;for(;R>0&&Math.round(c[(R-1)*P+5])===12;)R--;ws||Lu(e,l/s,f/s,s);const M=e>0?Kn:null,F=new Map;ku.clear();let S=0,k=!1,U=!1,K=-1;if(!E&&o>=1&&s>0){const X=l/s,H=f/s;for(;E<R&&Lp(E,X,H,t,r,i);)E++}const D=[];let I=0;const B=rs,q=2/(s>0?s:1),z=a?[le[0]/s-q,(f-(le[1]+le[3]))/s-q,(le[0]+le[2])/s+q,(f-le[1])/s+q]:null;let W=null;for(;E<e;){const X=c[E*P+20]|0,H=Math.round(c[E*P+5]);if(H===12){E++;continue}if(Tp(H)&&(S=0),H===14){if(D.length>=xu){I++,E++;continue}const N=E*P,Q=Math.abs(c[N+7]),oe=Q<=0&&c[N+6]>.5;if(oe&&E+1<e&&Math.round(c[N+P+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),E+=2;continue}const[_e,Te,T,L]=Fu(c,N,Q,s,l,f),ie=T-_e,C=L-Te,re=f-(Te+C);if(ie<=0||C<=0||!oe&&Q<=0){D.push({px0:_e,py0:Te,pb0:re,w:ie,h:C,sigma:oe?-1:Q,active:!1}),E++;continue}if(a&&D.length===0&&(T+2<=le[0]||_e>=le[0]+le[2]+2||re+C+2<=le[1]||re>=le[1]+le[3]+2)){const Rr=ag(E,e,!0);if(Rr>=0){!oe&&(!Le||ie>Gn||C>Xn)&&(n.activeTexture(n.TEXTURE2),zf(ie,C),yi()),E=Rr+1;continue}}const ce=D.length,We={px0:_e,py0:Te,pb0:re,w:ie,h:C,sigma:oe?-1:Q,active:!0};if(!ce&&!oe&&Q>0&&Number.isFinite(Q)&&ie>0&&C>0){const Rr=ag(E,e);if(We.bits=og(E,Rr),We.bits&&Hv(We,l,f,s)){We.cachedLevel=pr.k,D.push(We),E=Rr;continue}}const Sn=ce===0&&!oe&&_e===0&&re===0&&Kv(E,e);let Zr=ce===0&&!oe&&_e===0&&re>0&&!!We.bits&&!ja&&!Va&&!Ya&&!qo&&!Ko&&c[N+5]===14;if(Zr){const Rr=E+1+We.bits.length/P;Zr=c[Rr*P+5]===15;for(let en=E+1;Zr&&en<Rr;en++){const Ct=en*P;Zr=c[Ct+5]===0&&c[Ct+6]===0&&c[Ct+21]===0&&c[Ct+22]===0&&!(M&&M[en])&&c[Ct+53]===0&&c[Ct+55]===0&&c[Ct+57]===0&&c[Ct+59]===0}}const oi=Sn||Zr;if(oi?zf(ie,C):Vv(ce,l,f),ce===0&&E+1<e&&c[N+5]===14&&c[N+P+5]===15&&c[N+7]>0&&Number.isFinite(Q)&&ig(N)&&ig(N+P)){zf(ie,C),yi(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),E+=2;continue}!U&&K>=0&&(kx(K,e),U=!0),We.direct=oi,D.push(We),oi&&(pr=null),Qe=oi?Le[0].fb:Ur[ce],Xe=!0,le[0]=_e,le[1]=re,le[2]=ie,le[3]=C,n.bindFramebuffer(n.FRAMEBUFFER,Qe),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),yi(),E++;continue}if(H===15){if(I>0){I--,E++;continue}if(D.length===0){E++;continue}const N=D.pop();if(!N.active){E++;continue}const Q=D.length,oe=N.sigma<0;let _e=N.cachedLevel??0;if(!oe&&N.cachedLevel===void 0){pr=null,N.direct||zf(N.w,N.h);const T=Ql(N.sigma*s,3,!1);_e=T.k;const L=T.sg,ie=[N.w,0,0,0],C=[N.h,0,0,0];for(let ce=1;ce<=3;ce++)ie[ce]=ie[ce-1]+1>>1,C[ce]=C[ce-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),N.direct||(n.bindFramebuffer(n.FRAMEBUFFER,Le[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,Ur[Q]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le[0].fb),n.blitFramebuffer(N.px0,N.pb0,N.px0+N.w,N.pb0+N.h,0,0,N.w,N.h,n.COLOR_BUFFER_BIT,n.NEAREST));let re=!0;for(let ce=1;ce<=_e&&re;ce++)re=je(Le[ce-1],ie[ce-1],C[ce-1],Le[ce],ie[ce],C[ce],1,0,0,0,!0);if(re&&L>.3){const ce=dg(_e);re=je(Le[_e],ie[_e],C[_e],ce,ie[_e],C[_e],2,L,1,0,!0)&&je(ce,ie[_e],C[_e],Le[_e],ie[_e],C[_e],2,L,0,1,!0)}re?N.bits&&Le[_e]?.t&&!Qf()&&(pr={...N,tw:l,th:f,sc:s,blPyW:Gn,blPyH:Xn,k:_e,gamutP3:Je?1:0,bits:N.bits.slice()}):_e=0}let Te=D.length-1;for(;Te>=0&&!D[Te].active;)Te--;if(Te>=0){const T=D[Te];Qe=Ur[Te],Xe=!0,le[0]=T.px0,le[1]=T.pb0,le[2]=T.w,le[3]=T.h}else Qe=_,Xe=m,le[0]=h,le[1]=g,le[2]=b,le[3]=v;if(yi(),tt.set(c.subarray(E*P,(E+1)*P)),tt[0]=N.px0/s,tt[1]=N.py0/s,tt[2]=N.w/s,tt[3]=N.h/s,tt[4]=0,tt[5]=4,tt[6]=0,tt[7]=0,tt[8]=1,tt[9]=1,tt[10]=1,oe)tt[12]=N.px0/l,tt[13]=(N.pb0+N.h)/f,tt[14]=N.w/l,tt[15]=-N.h/f;else{const T=1<<_e,L=Le[_e].w,ie=Le[_e].h;tt[12]=0,tt[13]=N.h/(T*ie),tt[14]=N.w/(T*L),tt[15]=-N.h/(T*ie)}tt[20]=tt[21]=tt[22]=tt[23]=0,tt.fill(0,32,40),es(4),Sh(Je?1:0),ap(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,oe?fn[Q]:Le[_e].t),ug(tt),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,Dn||Me),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me),E++;continue}if(H===8){let N=Math.round(c[E*P+12]);N<0&&(N=0),E+1+N>e&&(N=e-E-1);const Q=E*P;if(N<=0||c[Q+11]<=.001||c[Q+2]<=0||c[Q+3]<=0){E+=1+N;continue}Za=!0;const oe=ui(),_e=Math.max(c[Q+7],0),Te=Math.max(c[Q+14],0),T=_e*3+Te+4;let L=c[Q],ie=c[Q+1],C=c[Q]+c[Q+2],re=c[Q+1]+c[Q+3],ce=1e9,We=1e9,Sn=-1e9,Zr=-1e9,oi=!1,Rr=!1;for(let rt=E+1;rt<E+1+N;rt++){const ke=rt*P,Ll=Math.round(c[ke+5]);if(Ll===12||c[ke+2]<=0||c[ke+3]<=0)continue;Ll!==17&&c[ke+32]!==0&&(oi=!0);const Da=Ll===0&&c[ke+23]<-.5&&c[ke+21]===0&&c[ke+22]===0,So=Ll===2?Math.abs(c[ke+7])*3+(c[ke+20]<=-2.5?14:2):Da?c[ke+23]<=-2.5?14:9:1,Pl=c[ke]-So,Fo=c[ke+1]-So,st=c[ke]+c[ke+2]+So,ad=c[ke+1]+c[ke+3]+So;Pl<L&&(L=Pl),Fo<ie&&(ie=Fo),st>C&&(C=st),ad>re&&(re=ad),Pl<ce&&(ce=Pl),Fo<We&&(We=Fo),st>Sn&&(Sn=st),ad>Zr&&(Zr=ad),Rr=!0}if(!Rr){E+=1+N;continue}let en=c[Q]-T,Ct=c[Q+1]-T,li=c[Q]+c[Q+2]+T,Cc=c[Q+1]+c[Q+3]+T;if(!oi&&c[Q+32]===0){const rt=_e*3+2;if(en=Math.max(en,ce-rt),Ct=Math.max(Ct,We-rt),li=Math.min(li,Sn+rt),Cc=Math.min(Cc,Zr+rt),li<=en||Cc<=Ct){E+=1+N;continue}}else en=L-T,Ct=ie-T,li=C+T,Cc=re+T;const qh=Math.floor(en*oe)/oe,Kh=Math.floor(Ct*oe)/oe,Fa=Math.min(Math.max(1,Math.ceil((li-qh)*oe)),Math.max(Un(),2048)),si=Math.min(Math.max(1,Math.ceil((Cc-Kh)*oe)),Math.max(Cn(),2048));if(z&&!D.length&&!tl(W||(W=ec(xs(e))),E,z)){for(let rt=E+1;rt<=E+N;rt++){const ke=c[rt*P+20]|0;ke>0&&ke<=br&&!lt.get(ke)?.tex&&(hr=!0)}(!Et||Fa>Bn||si>On)&&(n.activeTexture(n.TEXTURE2),yg(Fa,si),yi()),E+=1+N;continue}yg(Fa,si);const mR=pt;n.bindFramebuffer(n.FRAMEBUFFER,Et[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Me),n.viewport(0,0,Fa,si),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Fa,si),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),qo=qh,Ko=Kh,Va=Fa/oe,Ya=si/oe,ja=si,ht++;let ka=E+1,M2=E+1+N;for(;ka<M2;){const rt=c[ka*P+20]|0,ke=Math.round(c[ka*P+5]);if(ke===5||ke===6||ke===8||ke===9||ke===12||ke===14||ke===15||rt<0){ka++;continue}const Ll=Io(ke);let Da=ka+1;for(;Da<M2&&(c[Da*P+20]|0)===rt;){const st=Math.round(c[Da*P+5]);if(st===5||st===6||st===8||st===9||st===12||st===14||st===15||(Ll?st!==ke:Io(st)))break;Da++}let So=Me,Pl=1,Fo=null;if(rt>br){const st=to(rt);if(!st||!st.tex){ka=Da;continue}So=st.tex,Fo=st}else if(rt>0){const st=lt.get(rt);st&&st.tex?(So=st.tex,Pl=st.mips||1,Fo=st):hr=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,So),es(Ll?ke:tn),Sh(Hb(rt,Fo)),ap(Pl),Ri(ka,Da-ka),ka=Da}const kl=[Fa,Fa+1>>1,(Fa+1>>1)+1>>1],Dl=[si,si+1>>1,(si+1>>1)+1>>1],S2=_e*oe;let{k:Nt,sg:Hh}=Ql(S2,2,!0);if(S2>.25){n.disable(n.BLEND),Yf();let rt=!0;for(let ke=1;ke<=Nt&&rt;ke++)rt=je(Et[ke-1],kl[ke-1],Dl[ke-1],Et[ke],kl[ke],Dl[ke],1,0,0,0);rt&&Hh>.3&&(rt=je(Et[Nt],kl[Nt],Dl[Nt],Et[3],kl[Nt],Dl[Nt],2,Hh,1,0)&&je(Et[3],kl[Nt],Dl[Nt],Et[Nt],kl[Nt],Dl[Nt],2,Hh,0,1)),rt||(Nt=0)}else Nt=0;qo=0,Ko=0,Va=0,Ya=0,ja=0,pt=Et[Nt].t;const rd=Et[Nt].w,nd=Et[Nt].h,id=1<<Nt;Ot[0]=oe/id/rd,Ot[1]=-oe/id/nd,Ot[2]=-(qh*oe)/id/rd,Ot[3]=(si+Kh*oe)/id/nd,xt[0]=.5/rd,xt[1]=.5/nd,xt[2]=(kl[Nt]-.5)/rd,xt[3]=(Dl[Nt]-.5)/nd,yi(),es(8),Ri(E,1),pt=mR,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pt||Me),E+=1+N;continue}const j=H===9,se=X>=0&&H!==6&&Io(H),ne=X===0&&H===0&&ic(E)&&W_(),de=X===0&&!ne,ge=de?Yd(H,E*P):H;let xe=ge;de&&(ge===16||ge===1)&&If(E*P,s)&&(xe=ge===16?w:A);const te=M&&X>=0?M[E]:0;let G=E+1;for(;G<e&&(c[G*P+20]|0)===X;){const N=Math.round(c[G*P+5]);if(N===8||N===14||N===15||N===9!==j||(X<0||se?N!==H:!j&&Io(N))||X===0&&H===0&&ic(G)!==ne||de&&(H===0||H===11)&&Yd(H,G*P)!==ge||X>=0&&(M?M[G]:0)!==te)break;xe!==ge&&!If(G*P,s)&&(xe=ge),G++}if(X<0){const N=X!==S;Za=!0,K<0&&(K=E);const Q=N&&a&&!D.length&&bs.get(E);if(Q&&Q.end===G&&!la.has(X)&&kp(Q.m,2)){S=X,k=!1,E=G;continue}if(U||(U=!0,kx(K,e)),X!==S&&(k=Mw(E,G,e,R,t,r,i,B,M),S=X,k&&D.length===0&&Du>=0&&la.has(X)&&(ku.add(Du),F.set(X,{bt:pt,map:Float32Array.from(Ot),uvc:Float32Array.from(xt)}))),k){D.length===0&&vg(E,G,qf,dn,N);const oe=H===6&&c[E*P+23]>0,_e=(Te,T,L)=>{if(L&&Pr&&Pr.u.u_through){const ie=gi,C=Pr.u.u_through;for(let re=0;re<T;re++){const ce=Te+re;gi=2,n.uniform1f(C,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Ri(ce,1),gi=ie,n.uniform1f(C,ie),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Ri(ce,1)}return}Ri(Te,T)};if(H===6&&!oe){let Te=E;for(;Te<G;){const T=cu(Te*P);let L=Te+1;for(;L<G&&cu(L*P)===T;)L++;es(Oo(T,Ul[T],y)),_e(Te,L-Te,gi>.5),Te=L}}else{const Te=H===6?6:Io(H)?H:tn;es(Te),_e(E,oe?1:G-E,(H===6||H===5&&c[E*P+22]<-.5)&&gi>.5)}}E=G;continue}const Y=G;if(ne){for(;E<G&&c[E*P+11]===0;)E++;if(E===G)continue;for(;c[(G-1)*P+11]===0;)G--}if(Xe&&z&&D.length===0&&!j&&H!==17&&(X===0||X>br||lt.get(X)?.tex)){const N=W||(W=ec(xs(e)));let Q=!1;for(let oe=E;oe<G;oe++)if(tl(N,oe,z)){Q=!0;break}if(!Q){E=Y;continue}}let fe=!1,pe=null,Fe=null,Ve=null;if(te<0){const N=F.get(te);N&&(pe=pt,Fe=Float32Array.from(Ot),Ve=Float32Array.from(xt),pt=N.bt,Ot.set(N.map),xt.set(N.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pt||Me),ht++,fe=!0)}const Ce=()=>{fe&&(pt=pe,Ot.set(Fe),xt.set(Ve),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pt||Me),ht++)};ne?(ft=Bi,Lt(Bi),n.uniform2f(hf,l/s,f/s),n.uniform1f(_f,s),n.uniform1f(gf,f-gu()),n.uniform1i(xf,tg())):(de&&se&&(xe=Oo(xe,Ul[xe],y)),es(se?xe:tn));const Ye=j?null:to(X),dt=ee===0||X>ml&&X<=ve,be=!Ye||!Ye.tex?null:dt?Ye.tex:aR(ae[ee],X,Ye);if(!j&&X>br&&!be){X>ve&&(hr=!0),Ce(),E=Y;continue}if(!j&&X>0&&X<=br&&!be&&(hr=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,be||Me),!ne){let N;if(!j&&!dt&&X>0&&X<=ml){const Q=ae[ee]&&ae[ee].texs?ae[ee].texs.get(X):null;Q&&Q.gamutP3!==void 0&&(N=Q.gamutP3)}Sh(j?Je?1:0:Hb(X,Ye,N)),ap(be&&X>0&&X<=br&&Ye&&Ye.mips?Ye.mips:1)}j?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Ri(E,G-E),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):X===0?Pw(E,G,e):Ri(E,G-E),Ce(),E=Y}ku.clear(),D.length>0&&(Qe=_,Xe=m,le[0]=h,le[1]=g,le[2]=b,le[3]=v,n.bindFramebuffer(n.FRAMEBUFFER,Qe)),(a||D.length>0)&&n.disable(n.SCISSOR_TEST),Xe=!1}finally{bu=d}}const Se=new Map,ml=8388608,hl=e=>e.kind===1||e.kind===6;function Ns(e){e.inPicture&&!$&&me(e.wid,()=>{Vt=ln=-1,ut=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Tr(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function bc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!$&&!e.doc.hidden&&me(e.wid,()=>_p(e.wid)))}function g0(){for(const e of Se.values())if(e.wid===ee&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function jE(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const a=gt();if((a?e.wgpuView:e.tex&&e.context===n&&e.glGen===on)&&!e.videoDirty)return e.videoValid;try{if(a){if(!m2(e,t))return!1}else{if(!n||n.isContextLost()||r>Ji||i>Ji||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==on)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=on,e.tex=Bh(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return ga++,!0}function Dx(e,t){if(!Se.size)return t();Xr=J.width,zr=J.height,Pn=he;const r=xs(e),i=[],a=c;for(const o of Se.values())hl(o)&&o.wid===ee&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],f=l*P,s=Se.get(a[f+20]-ml);if(!s||!hl(s)||s.wid!==ee||s.clip.style.display==="none")continue;const u=Math.max(0,a[f],a[f+16]),d=Math.max(0,a[f+1],a[f+17]),p=Math.min(Xr/he,a[f]+a[f+2],a[f+18]),_=Math.min(zr/he,a[f+1]+a[f+3],a[f+19]);if(!(p<=u||_<=d))for(const[m,h]of r.tidAt){if(h[0]<=l||r.kind[h[0]]!==5&&r.kind[h[0]]!==6)continue;const g=Gg(r,m,e,he,null);if(!g||p<=g[0]||u>=g[2]||_<=g[1]||d>=g[3])continue;const b=s.videoRect,v=!!s.inPicture;s.sampled=!0,s.videoRect=[u,d,p-u,_-d],s.inPicture=s.videoValid=jE(s),v!==s.inPicture&&(Vt=ln=-1,s.inPicture||ga++),rr&&!ut&&(v!==s.inPicture||s.inPicture&&s.videoDirty)&&(Kt.push(s.videoRect),b&&Cr&&Kt.push(b)),s.videoDirty=s.doc.hidden,s.inPicture&&i.push(l);break}}for(const o of Se.values())if(!(o.wid!==ee||!o.videoRect||o.sampled)){if(o.inPicture&&(Vt=ln=-1,ga++),o.inPicture&&rr&&!ut){const[l,f,s,u]=o.videoRect;Kt.push(o.videoRect),Cr&&Kt.push([l+Qo/he,f+Jo/he,s,u])}o.videoRect=null,o.inPicture=!1}if(!i.length)return t();for(const o of i)r.kind[o]=a[o*P+5]=4;try{return t()}finally{for(const o of i)a[o*P+5]=9,r.f32===a&&(r.kind[o]=9)}}function Lx(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,$||!Se.has(e)){t.frameGoing=!1;return}const f=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;f!==t.frameStamp&&(t.frameStamp=f,bc(t),JE(e,t)),Yt(e),!$&&!r.paused&&!r.ended&&Se.has(e)?a():t.frameGoing=!1},a=()=>{if($){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,f)=>i(o,f)):t.frameRaf=requestAnimationFrame(()=>i(o))};r.addEventListener("playing",()=>{!$&&!t.frameGoing&&(t.frameGoing=!0,a())})}function Px(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const $E=-5,vc=-6;function Ux(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function QE(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?$E:vc}const Is=(e,t,r)=>!$&&Se.get(e)===t&&t.camGen===r;function x0(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,Ux(t),Px(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,Ns(e)}function Cx(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&me(e.wid||0,()=>x.viewPlace(e.id,...e.placed))}function wc(e,t,r){x0(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,_a(e,t,-1),Yt(e)}function JE(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!Is(e,t,r.gen)||!(i.readyState>=2))return;const a=i.videoWidth|0,o=i.videoHeight|0;if(a<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==f&&(u.width=f),u.height!==s&&(u.height=s);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,f,s);const p=d.getImageData(0,0,f,s).data,_=new Uint8Array(f*s);for(let m=0,h=0;m<_.length;m++,h+=4)_[m]=77*p[h]+150*p[h+1]+29*p[h+2]>>8;t.luma={data:_,w:f,h:s}}catch{return}t.lumaAsk=null,x.requestFrame()}function Nx(e,t){const r=++t.camGen;x0(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,Cx(t),Yt(e);const i=di.navigator||(typeof navigator<"u"?navigator:null),a=i?i.mediaDevices:null;if(di.isSecureContext===!1||!a||typeof a.getUserMedia!="function"){wc(e,t,vc);return}const o=l=>{try{return Promise.resolve(a.getUserMedia(l))}catch(f){return Promise.reject(f)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(Is(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!Is(e,t,r)){Ux(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{Is(e,t,r)&&t.stream===l&&wc(e,t,vc)})}catch{}let f;try{f=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{f=void 0}t.mirrored=f==="user"?!0:f==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,Cx(t),t.el.srcObject=l;const s=()=>{Is(e,t,r)&&t.stream===l&&wc(e,t,vc)};let u;try{u=t.el.play?.()}catch{s();return}u&&typeof u.catch=="function"&&u.catch(s),Yt(e)},l=>{Is(e,t,r)&&wc(e,t,QE(l))})}let Ix=0,ZE=0,Li=null;function Cm(){if(!Li){Li=Be.createElement("div"),Li.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Be.body.insertBefore(Li,Be.body.firstChild);const e=J||Be.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Li}const ey=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),ty='<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>',Nm=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Bx=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of Se.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Nm(t),x.requestFrame())};window.addEventListener("message",Bx);const b0=e=>`${x.siteName||"mbui"}-preview-${e}`,ry=e=>e.startsWith(b0("")),Im=(e,t)=>{e.said.push(JSON.stringify(t)),x.requestFrame()},v0=(e,t)=>{e.bridged!==!1&&Im(e,{said:JSON.stringify(t)})},ny=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},iy=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),ay=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Im(e,{gone:t.id})):t.type==="socket"?v0(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?v0(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?v0(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&v0(e,{p:"sendBinary",sid:t.sid,b64:ny(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Im(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},_l=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},w0=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:b0("nav"),action:t,path:r},e.origin)},Ox=e=>{if(!(typeof e.data?.type!="string"||!ry(e.data.type)))for(const t of Se.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(b0("").length);if(r==="ready"&&!t.port){const{port1:i,port2:a}=new MessageChannel;t.port=i,i.onmessage=o=>ay(t,o.data),e.source.postMessage({type:b0("port"),streams:!0},t.origin,[a])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},x.requestFrame())}};window.addEventListener("message",Ox);let ha=null,Jn=[];const oy=e=>e.kind===3&&e.seen&&e.touch!=="through",Bm=()=>{if(!J||!rf)return;const e=[...Se.values()].filter(r=>(r.wid||0)===ee&&oy(r));J.style.pointerEvents=e.length?"none":"",e.length&&!ha&&(ha=Be.createElement("div"),ha.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Be.body.insertBefore(ha,Cm()),rf(ha));const t=e.flatMap(r=>r.covers);for(;Jn.length>t.length;)Jn.pop().remove();t.forEach(([r,i,a,o],l)=>{Jn[l]||(Jn[l]=Be.createElement("div"),Jn[l].style.cssText="position:fixed;z-index:2;touch-action:none",Be.body.appendChild(Jn[l]),rf(Jn[l])),Object.assign(Jn[l].style,{left:r+"px",top:i+"px",width:a-r+"px",height:o-i+"px"})})},E0=e=>{(e===0||yo(e))&&me(e,Bm)};x.viewSiteNext=e=>{const t=Se.get(e);return t&&t.said&&t.said.length?t.said.shift():""},x.viewSiteBody=(e,t)=>{const r=Se.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},x.viewSiteHead=(e,t,r,i)=>{const a=Se.get(e);!a||a.kind!==3||_l(a,{id:t,head:{status:r,headers:JSON.parse(i)}})},x.viewSiteChunk=(e,t,r)=>{const i=Se.get(e);if(!i||i.kind!==3)return;const a=new Uint8Array(r);_l(i,{id:t,chunk:a},[a.buffer])},x.viewSiteEnd=(e,t,r)=>{const i=Se.get(e);!i||i.kind!==3||_l(i,r?{id:t,error:r}:{id:t,end:!0})},x.viewSiteState=e=>{const t=Se.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},x.viewSiteLoad=(e,t)=>{const r=Se.get(e);r&&r.kind===3&&w0(r,"go",t)},x.viewTell=(e,t,r)=>{const i=Se.get(e);if(i&&t===5){i.clip.style.zIndex=String(++Ix);return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",E0(i.wid||0);else if(t===4){const a=r?r.split(" ").map(Number):[];i.covers=[];for(let o=0;o+3<a.length;o+=4)i.covers.push(a.slice(o,o+4));E0(i.wid||0)}else if(t===7){const[a,o,l,f,s]=JSON.parse(r);if(o==="open")_l(i,{type:"socket-open",sid:a,protocol:l});else if(o==="text")_l(i,{type:"socket-message",sid:a,text:l});else if(o==="binary"){const u=iy(l);_l(i,{type:"socket-message",sid:a,binary:u},[u.buffer])}else o==="close"&&_l(i,{type:"socket-close",sid:a,code:l,reason:f,failed:s})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),Nm(i))};const _a=(e,t,r)=>{t.ready||!Se.has(e)||(t.ready=!0,Ke(R_,e,r))};x.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&x.siteFrame))return 0;if(e===7){const s=t.indexOf(`
`),u=s<0?"":t.slice(0,s);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(s+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const s=Number(t);if(!Number.isInteger(s)||s<=0||(r=mt.get(s),!r||r.closed||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),u=t.slice(s+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(_=>_==="media_ask"||_==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,s),!p||/[\r\u0000]/.test(t))return 0}const a=++ZE,o=s=>(Be||document).createElement(s),l=o("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const f={kind:e,clip:l,wid:ee,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(ey(f),e===1){const s=o("video");s.playsInline=!0;for(const u of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(u,()=>bc(f));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{f.state=1,f.info[0]=s.duration*1e3,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Yt(a)}),s.addEventListener("loadeddata",()=>{f.info[6]=1,_a(a,f,1),Yt(a)}),s.addEventListener("error",()=>{f.state<0||(f.state=s.error?.code===4||s.error?.code===3?-4:-1,_a(a,f,-1),Yt(a))});for(const u of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(u,()=>Yt(a));s.addEventListener("seeked",()=>{if(f.pendingSeek!==null){const u=f.pendingSeek;f.pendingSeek=null;const d=Math.max(0,u.ms/1e3);u.near&&typeof s.fastSeek=="function"?s.fastSeek(d):s.currentTime=d}Yt(a)}),Lx(a,f,s),f.el=s,f.type=t,f.scrubbing=!1,f.pendingSeek=null,f.ask=u=>{const d={id:++f.nextRead,offset:u,length:4194304};f.reads.push(d),f.waiting.set(d.id,d),f.ready||Ke(R_,a,0),x.requestFrame()},f.ask(0)}else if(e===4){const s=o("canvas");s.style.cssText="position:absolute;pointer-events:none",f.el=s,f.streamId=r.id,f.state=1,f.info[6]=1,f.ctx2d=null,f.pointerEl=null,f.pointerUrl=null,f.closed=!1,s.addEventListener("contextrestored",()=>{if(f.closed)return;f.ctx2d=null;const u=mt.get(f.streamId);u&&!u.closed&&u.layerView===f&&u.shown&&Hm(u,f)}),r.layerView=f,r.shown&&Hm(r,f)}else if(e===6){const s=o("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])s.addEventListener(p,()=>bc(f));f.id=a,s.addEventListener("error",()=>{f.stream&&Se.get(a)===f&&wc(a,f,vc)});const u=()=>{!f.stream||!s.videoWidth||!s.videoHeight||(f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Yt(a))};s.addEventListener("loadedmetadata",u),s.addEventListener("resize",u);const d=()=>{!f.stream||s.error||f.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(f.state=1,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,f.info[6]=1,_a(a,f,1),Yt(a))};s.addEventListener("loadeddata",d),s.addEventListener("playing",d),Lx(a,f,s),f.el=s,f.front=t==="front",f.mirrored=f.front,f.camGen=0,f.stream=null}else if(e===3){const s=o("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const u=new URL(x.siteFrame,location.href);f.origin=u.origin,f.bridged=i,f.nonce=crypto.randomUUID(),f.said=[],f.bodies=new Map,f.covers=[],f.scale=1,f.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},u.searchParams.set("n",f.nonce),u.searchParams.set("path",t),s.src=u.href,s.addEventListener("load",()=>{f.state=1,f.info[6]=1,_a(a,f,1),Yt(a)}),s.addEventListener("error",()=>{f.state=-1,_a(a,f,-1),Yt(a)}),f.el=s}else{const s=o("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{f.state=1,f.info[6]=1,_a(a,f,1),f.there=!0,Nm(f),Yt(a)}),s.addEventListener("error",()=>{f.state=-1,_a(a,f,-1),Yt(a)}),f.said=[],f.scripts=[],f.there=!1,s.srcdoc=ty+t,f.info[5]=new TextEncoder().encode(t).length,f.el=s}return l.appendChild(f.el),l.style.zIndex=String(++Ix),f.layer=Cm(),f.doc=Be,f.layer.appendChild(l),Se.set(a,f),e===4&&A0(r),e===6&&Nx(a,f),a},x.viewPlace=(e,t,r,i,a,o,l,f,s,u,d=0,p=0,_=0,m=0)=>{const h=Se.get(e);if(!h)return;const g=Cm();if(h.layer!==g){const R=h.wid||0;if(hl(h)&&Ns(h),h.wid=ee,h.layer=g,h.doc!==Be)if(h.doc=Be,h.kind===3){h.port&&(h.port.close(),h.port=null);try{const M=new URL(h.el.src,location.href);M.searchParams.set("path",h.at&&h.at.path||"/"),h.el.src=M.href}catch{}}else h.kind===2&&(h.there=!1);g.appendChild(h.clip),R!==ee&&E0(R)}hl(h)&&!u&&h.inPicture&&bc(h),Object.assign(h.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,f-o)+"px",height:Math.max(0,s-l)+"px",display:u?"block":"none"});const b=Math.max(0,Math.min(i,a)/2),v=1.5/(he||1),E=R=>{const M=Math.min(Math.abs(R),b);if(!(M>0))return 0;const F=R<0?0:Math.min(Math.max((b-M)/(.25*M),0),1),S=2+.8284271247461903*F,k=Math.min(M*(1+.25*F),b),U=(Math.SQRT2*k*(1-2**(-1/S))*.995-v)/(Math.SQRT2-1);return Math.max(0,Math.min(U,M*(1-1.5*Math.sqrt(v/M))))},y=[d,p,_,m].map(E),w=y.some(R=>R>0);h.kind===6&&h.mirrored&&y.splice(0,4,y[1],y[0],y[3],y[2]);const A=h.scale||1;if(Object.assign(h.el.style,{left:t-o+"px",top:r-l+"px",width:i/A+"px",height:a/A+"px",borderRadius:w?y.map(R=>R/A+"px").join(" "):"",overflow:w?"hidden":""}),(h.kind===3||h.kind===4||h.kind===6)&&(h.placed=[t,r,i,a,o,l,f,s,u,d,p,_,m]),h.kind===4&&A0(mt.get(h.streamId)),h.kind===3&&(h.el.style.transform=A===1?"":`scale(${A})`,h.seen=u&&f>o&&s>l?[o,l,f,s]:null,Bm()),u&&x.log&&x.env("INVAR_DRAW_LOG")==="1"){const R=he||1,M=h.el.getBoundingClientRect(),F=h.clip.getBoundingClientRect(),S=J||(Be||document).querySelector("canvas"),k=S?S.getBoundingClientRect():{left:0,top:0},U=I=>I.toFixed(4),K=(di.getComputedStyle?di:window).getComputedStyle(h.el),D=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(I=>parseFloat(K[I])||0);x.log(`VIEWAT ${e} ${U((M.left-k.left)*R)} ${U((M.top-k.top)*R)} ${U(M.width*R)} ${U(M.height*R)} ${U((F.left-k.left)*R)} ${U((F.top-k.top)*R)} ${U((F.right-k.left)*R)} ${U((F.bottom-k.top)*R)} ${U(Math.max(...D)*R)} ${D.map(I=>U(I*R)).join(" ")}`)}},x.viewClose=e=>{const t=Nu(Se,ml,e);if(t){if(y0(t),t.kind===1&&(Px(t),Ns(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=mt.get(t.streamId);r&&r.layerView===t&&(r.layerView=null),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.ctx2d=null}t.kind===6&&(t.camGen++,x0(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),E0(t.wid||0)}},x.viewControl=(e,t,r)=>{const i=Se.get(e);if(i&&i.kind===3){t===5?w0(i,"back"):t===6?w0(i,"forward"):t===7?w0(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&x.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const o=r>0;o!==i.front&&(i.front=o,Nx(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const a=(o,l)=>{const f=Math.max(0,o/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(f):i.el.currentTime=f};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const o=i.pendingSeek;i.pendingSeek=null,a(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:o}:(i.pendingSeek=null,a(r,o))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?(y0(i),Gx(e,i,zx(i))):t===22?ly(e,i,r):t===23&&y0(i)};function Gx(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,a=t.still?1:-1;queueMicrotask(()=>{!$&&we&&Se.get(e)===t&&t.grabGen===i&&we(nv,e,a)})}function y0(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function ly(e,t,r){y0(t);const i=t.grabGen,a=l=>{!$&&Se.get(e)===t&&t.grabGen===i&&Gx(e,t,l)},o=()=>a(null);try{const l=Xx(t,r);if(!l){o();return}l.toBlob(f=>{f?f.arrayBuffer().then(s=>a(new Uint8Array(s))).catch(o):o()},"image/jpeg",.9)}catch{o()}}x.viewText=(e,t)=>{const r=Se.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},x.viewStill=e=>{const t=Se.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return zx(t)},x.viewLuma=e=>{const t=Se.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Xx(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const a=i==="VIDEO"?r.videoWidth|0:r.width|0,o=i==="VIDEO"?r.videoHeight|0:r.height|0;if(a<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=f,u.height=s;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(f,0),d.scale(-1,1)),d.drawImage(r,0,0,f,s),u):null}function zx(e){try{const t=Xx(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const a=atob(r.slice(i+1)),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o}catch{return new Uint8Array(0)}}x.viewInfo=(e,t)=>{const r=Se.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,a=r.el.currentTime;r.info[8]=0;for(let o=0;o<i.length;o++)i.start(o)<=a+.001&&(r.info[8]=Math.max(r.info[8],i.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const Om=new Float64Array(10);function Yt(e){const t=Se.get(e);if(!t)return;const r=x.viewInfo(e,Om);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,a)=>i===Om[a])||(t.stoodState=r,t.stoodSaid=Array.from(Om),Ke(lv,e,0))}x.viewReadNext=(e,t)=>{const r=Se.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},x.viewReadAnswer=(e,t,r,i,a)=>{const o=Se.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!a||i===-2)&&o.waiting.delete(t),i===-2){o.state=-1,_a(e,o,-1),Yt(e);return}const f=new Uint8Array(r);if(o.parts.push(f),o.have+=f.length,l.got=(l.got||0)+f.length,o.info[5]=o.have,Yt(e),i>=0&&(o.total=i),!a){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const lt=new Map;let Gm=0;function sy(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),a=r.getUint32(12,!0);return i<=0||a<=0||i>16384||a>16384||i*a*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:a,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*a*4)}}function Wx(e,t,r,i,a,o,l,f){const s=t*r,u=s*2;for(let d=l;d<f;d++){const p=d*r,_=(d+1)*r,m=Math.floor(p/o),h=Math.floor((_-1)/o),g=d*a*4;for(let b=0;b<a;b++){const v=b*t,E=(b+1)*t,y=Math.floor(v/a),w=Math.floor((E-1)/a),A=y===w?t:(y+1)*a-v,R=y===w?0:E-w*a;let M=0,F=0,S=0,k=0;for(let q=m;q<=h;q++){const z=q*o>p?q*o:p,X=((q+1)*o<_?(q+1)*o:_)-z,H=q*t*4,j=H+y*4;let se=e[j]*A,ne=e[j+1]*A,de=e[j+2]*A,ge=e[j+3]*A;if(y+1<w){let xe=0,te=0,G=0,Y=0;for(let fe=y+1;fe<w;fe++){const pe=H+fe*4;xe+=e[pe],te+=e[pe+1],G+=e[pe+2],Y+=e[pe+3]}se+=xe*a,ne+=te*a,de+=G*a,ge+=Y*a}if(w>y){const xe=H+w*4;se+=e[xe]*R,ne+=e[xe+1]*R,de+=e[xe+2]*R,ge+=e[xe+3]*R}M+=se*X,F+=ne*X,S+=de*X,k+=ge*X}let U=Math.floor((k*2+s)/u);U>255&&(U=255);let K=Math.floor((M*2+s)/u),D=Math.floor((F*2+s)/u),I=Math.floor((S*2+s)/u);K>U&&(K=U),D>U&&(D=U),I>U&&(I=U);const B=g+b*4;i[B]=K,i[B+1]=D,i[B+2]=I,i[B+3]=U}}}function bR(e,t,r,i,a){const o=new Uint8Array(i*a*4);if(i<=t&&a<=r)return Wx(e,t,r,o,i,a,0,a),o;const l=t/i,f=r/a;for(let s=0;s<a;s++){const u=(s+.5)*f-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,_=u<0||u>=r-1?0:u-d,m=1-_,h=d*t*4,g=p*t*4,b=s*i*4;for(let v=0;v<i;v++){const E=(v+.5)*l-.5,y=E<0?0:E>=t?t-1:Math.floor(E),w=y+1<t?y+1:t-1,A=E<0||E>=t-1?0:E-y,R=1-A,M=h+y*4,F=h+w*4,S=g+y*4,k=g+w*4,U=R*m,K=A*m,D=R*_,I=A*_;let B=Math.round(e[M+3]*U+e[F+3]*K+e[S+3]*D+e[k+3]*I);B<0?B=0:B>255&&(B=255);const q=b+v*4;for(let z=0;z<3;z++){let W=Math.round(e[M+z]*U+e[F+z]*K+e[S+z]*D+e[k+z]*I);W<0?W=0:W>B&&(W=B),o[q+z]=W}o[q+3]=B}}return o}async function Xm(e,t,r,i,a,o){const l=new Uint8Array(i*a*4),f=262144,s=Math.max(1,Math.ceil(r/a)),u=Math.max(1,t*s);if(u<=f){const h=Math.max(1,Math.min(a,Math.floor(f/u)));for(let g=0;g<a;g+=h){if(await new Promise(b=>setTimeout(b,0)),!o())return null;Wx(e,t,r,l,i,a,g,Math.min(a,g+h))}return l}const d=t*r,p=d*2,_=Math.max(1,Math.floor(f/Math.max(1,t))),m=new Float64Array(i*4);for(let h=0;h<a;h++){const g=h*r,b=(h+1)*r,v=Math.floor(g/a),E=Math.floor((b-1)/a);m.fill(0);for(let w=v;w<=E;w+=_){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const A=Math.min(E,w+_-1);for(let R=w;R<=A;R++){const M=R*a>g?R*a:g,S=((R+1)*a<b?(R+1)*a:b)-M,k=R*t*4;for(let U=0;U<i;U++){const K=U*t,D=(U+1)*t,I=Math.floor(K/i),B=Math.floor((D-1)/i),q=I===B?t:(I+1)*i-K,z=I===B?0:D-B*i,W=k+I*4;let X=e[W]*q,H=e[W+1]*q,j=e[W+2]*q,se=e[W+3]*q;if(I+1<B){let de=0,ge=0,xe=0,te=0;for(let G=I+1;G<B;G++){const Y=k+G*4;de+=e[Y],ge+=e[Y+1],xe+=e[Y+2],te+=e[Y+3]}X+=de*i,H+=ge*i,j+=xe*i,se+=te*i}if(B>I){const de=k+B*4;X+=e[de]*z,H+=e[de+1]*z,j+=e[de+2]*z,se+=e[de+3]*z}const ne=U*4;m[ne]+=X*S,m[ne+1]+=H*S,m[ne+2]+=j*S,m[ne+3]+=se*S}}}const y=h*i*4;for(let w=0;w<i;w++){const A=w*4;let R=Math.floor((m[A+3]*2+d)/p);R>255&&(R=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>R&&(M=R),F>R&&(F=R),S>R&&(S=R);const k=y+w*4;l[k]=M,l[k+1]=F,l[k+2]=S,l[k+3]=R}}return l}function Ec(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Mt(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const a=e.getError();if(typeof a!="number"||a===t)break;a===1285&&(r=!0)}return r}function yc(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const fy=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function cy(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return fy.some(r=>r.test(t))}async function uy(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const o=parseFloat(i[3]),l=parseFloat(i[4]);if(o>0&&l>0)return[o,l]}const a=t>0?Math.min(t,300):300;return[a,a]}async function qx(e,t){const r=await cy(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,a=URL.createObjectURL(i);try{const o=new Image;if(o.decoding="async",await new Promise((m,h)=>{o.onload=m,o.onerror=()=>h(new Error("image did not load")),o.src=a}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,f=o.naturalHeight||o.height||0;if(!(l>0&&f>0)){if(!r)throw new Error("image has no size");[l,f]=await uy(i,t)}const s=t>0?Math.min(1,t/Math.max(l,f)):1,u=Math.max(1,Math.round(l*s)),d=Math.max(1,Math.round(f*s)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(f),blob:i}}finally{URL.revokeObjectURL(a)}}async function T0(e,t,r){const i=lt.get(e),a=ArrayBuffer.isView(t);if(a){const o=sy(t);if(o!==null){const l=i.gen=(i.gen||0)+1,f=()=>lt.get(e)===i&&i.gen===l;if(await Promise.resolve(),!f())return;if(!o.ok){i.state=-1,Ke(nt,e,-1),x.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(Z==="pending"&&(await x.ready,!f()||$))return;if(Z==="none"){i.state=-1,Ke(nt,e,-1),x.requestFrame();return}if(Z==="webgpu"){if(!gt()){i.state=0,i.lostRecoverable=!0;return}const g=Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||4096,b=r>0?Math.min(r,g):g;let v=o.w,E=o.h,y=o.pixels;if(Math.max(v,E)>b){const R=b/Math.max(v,E);if(v=Math.max(1,Math.min(b,Math.round(o.w*R))),E=Math.max(1,Math.min(b,Math.round(o.h*R))),y=await Xm(o.pixels,o.w,o.h,v,E,f),y===null||!f())return;if(!gt()){i.state=0,i.lostRecoverable=!0;return}}const w=y!==o.pixels;if(w){const R=Uh(i,y.byteLength);if(R==="fallback")return;if(R==="fail"){i.state=-1,Ke(nt,e,-1),x.requestFrame();return}}const A=p2(v,E,y);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:v,h:E,ow:o.w,oh:o.h,mips:A.mips,gamutP3:0,cpuPixels:y,cpuPixelsOwned:w,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(w&&(Jt=Math.max(0,Jt-y.byteLength)),i.state=-1),!f())return;Ke(nt,e,i.state),x.requestFrame();return}let s=Mn();if(!s||s.isContextLost&&s.isContextLost()){i.state=-1,i.lostRecoverable=!0,Ke(nt,e,-1),x.requestFrame();return}const u=Ec(s),d=r>0?Math.min(r,u):u;let p=o.w,_=o.h,m=o.pixels;if(Math.max(p,_)>d){const g=d/Math.max(p,_);if(p=Math.max(1,Math.min(d,Math.round(o.w*g))),_=Math.max(1,Math.min(d,Math.round(o.h*g))),m=await Xm(o.pixels,o.w,o.h,p,_,f),m===null||!f())return;if(s=Mn(),!s||s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}Mt(s);const h=s.createTexture();if(h){if(s.bindTexture(s.TEXTURE_2D,h),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,p,_,0,s.RGBA,s.UNSIGNED_BYTE,m),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),!!(s.isContextLost&&s.isContextLost())){s.deleteTexture(h),i.state=0,i.lostRecoverable=!0;return}yc(s)?(s.deleteTexture(h),i.state=-1):(Object.assign(i,{state:1,tex:h,w:p,h:_,ow:o.w,oh:o.h,mips:Wo(p,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),To(e))}else{if(s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!f())return;const u=Mn();if(!u||u.isContextLost&&u.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!f())return;Ke(nt,e,i.state),x.requestFrame();return}}try{const o=a?new Blob([t]):t;let l,f,s,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:f,oh:s,blob:u}=await qx(o,r));else{let _=null;try{_=await createImageBitmap(o)}catch{_=null}if(_){l=_,f=l.width,s=l.height;const m=Math.max(f,s),h=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(h<1){const g=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(f*h)),resizeHeight:Math.max(1,Math.round(s*h)),resizeQuality:"high"});l.close(),l=g}}else({bmp:l,ow:f,oh:s,blob:u}=await qx(o,r))}if(!lt.has(e)||Z==="pending"&&(await x.ready,!lt.has(e)||$))return l.close();if(Z==="none"){l.close(),i.state=-1,Ke(nt,e,-1),x.requestFrame();return}if(Z==="webgpu"){if(!gt()){l.close(),i.state=0,i.lostRecoverable=!0;return}const _=l.width*l.height*4;i.blob=u,i.maxPx=r;const m=Uh(i,_);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,Ke(nt,e,-1),x.requestFrame();return}const h=YT(l),g=h?KT(l):null;l.close(),!h||!g?(Jt=Math.max(0,Jt-_),h&&h.tex&&Tr(h.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:h.tex,wgpuView:h.view,w:h.w,h:h.h,ow:f,oh:s,mips:h.mips,gamutP3:h.gamutP3?1:0,cpuPixels:g,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Ke(nt,e,i.state),x.requestFrame();return}const d=Mn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:f,oh:s,mips:Wo(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),To(e),l.close()}catch{if(!lt.has(e))return;i.state=-1}Ke(nt,e,i.state),x.requestFrame()}x.imageLoad=(e,t)=>{const r=++Gm;return lt.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>T0(r,i,t)).catch(()=>{const i=lt.get(r);!i||i.state!==0||(i.state=-1,Ke(nt,r,-1),x.requestFrame())}),r},x.imageLoadBytes=(e,t)=>{const r=++Gm;return lt.set(r,{state:0}),T0(r,e,t),r},x.imageInfo=(e,t)=>{const r=lt.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},x.imagePixels=(e,t)=>{const r=lt.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const f=r.w*r.h*4;if(r.cpuPixels.length<f)return 0;for(let s=0;s<f;s++)t[s]=r.cpuPixels[s];return 1}if(!r.tex)return 0;const i=Mn();if(!i)return 0;const a=i.getParameter(i.FRAMEBUFFER_BINDING),o=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const f=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,f);for(let s=0;s<f.length;s++)t[s]=f[s]}return i.bindFramebuffer(i.FRAMEBUFFER,a),i.deleteFramebuffer(o),l?1:0},x.imageFree=e=>{const t=Nu(lt,0,e);if(t&&(t.wgpuTex&&(Tr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Jt=Math.max(0,Jt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Mn();r&&r.deleteTexture(t.tex)}jl.delete(nt+":"+e)};const zm=4096,Bs=new Map;let dy=0;x.pdfProvider=null;function Kx(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),f=lt.get(l.id);if(f&&f.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Mn(),i=gt()?Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||zm:r?Ec(r):zm,a=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(a,i,zm));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const f=lt.get(t.id);if(!f||f.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}if(Z==="pending"){await x.ready;const m=lt.get(t.id);if(!m||m!==f||m.gen!==t.gen||e.closed||$)return}if(Z==="none"){f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}if(Z==="webgpu"){if(!gt()){f.state=0,f.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),h=Uh(f,m.byteLength);if(h==="fallback")return;if(h==="fail"){f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}const g=p2(l.w,l.h,m);if(!g){Jt=Math.max(0,Jt-m.byteLength),f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}const b=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),v=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:l.w,h:l.h,ow:b,oh:v,mips:g.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),Ke(nt,t.id,1),x.requestFrame();return}const s=Mn();if(!s||s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}Mt(s);const u=s.createTexture();if(!u){if(s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(s.bindTexture(s.TEXTURE_2D,u),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,l.w,l.h,0,s.RGBA,s.UNSIGNED_BYTE,d),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),s.isContextLost&&s.isContextLost()){s.deleteTexture(u),f.state=0,f.lostRecoverable=!0;return}if(yc(s)){s.deleteTexture(u),f.state=-1,Ke(nt,t.id,-1),x.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:_,mips:Wo(l.w,l.h),gamutP3:0,lostRecoverable:!1}),To(t.id),Ke(nt,t.id,1),x.requestFrame()},()=>{const l=lt.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Ke(nt,t.id,-1),x.requestFrame())}).finally(()=>{e.active=!1,Kx(e)})}function Wm(e,t){const r=Bs.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Ke(nt,e,-1),x.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Kx(r)}x.pdfOpen=e=>{const t=x.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++dy,i=typeof AbortController=="function"?new AbortController:null,a={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return Bs.set(r,a),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(o=>{if(a.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){a.state=-1,a.pages=-1,Ke(au,r,-1),x.requestFrame();return}a.handle=o.handle!==void 0?o.handle:r,a.pages=o.pages,a.sizes=o.sizes,a.state=1,Ke(au,r,1),x.requestFrame()},()=>{a.closed||(a.state=-1,a.pages=-1,Ke(au,r,-1),x.requestFrame())}),r},x.pdfPages=e=>{const t=Bs.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},x.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=Bs.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},x.pdfPageLoad=(e,t,r)=>{const i=++Gm,a={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return lt.set(i,a),Wm(i,a),i},x.pdfClose=e=>{const t=Bs.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const a=lt.get(i.id);a&&a.gen===i.gen&&(a.state=-1,Ke(nt,i.id,-1))}if(Bs.delete(e),jl.delete(au+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const br=4194304,py=5e3,my=2e3,hy=.95,_y=60,gy=.04,xy=500,by=200,vy=10,wy=180,mt=new Map;let Ey=0,ga=0;const yy=1500;let R0=!1;const Hx=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(R0=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const a=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,a()},yy));try{e.then(o=>{R0=!!(o&&o.supported),a()},()=>{a()})}catch{a()}})})();x.h264Here=()=>R0?1:0,x.streamLayers=()=>2;const Tn=e=>String(e),Vx=3;function Zn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&we?e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1,!$&&!e.closed&&we&&we(ov,e.id,0)})):x.requestFrame()}}function Ty(e,t,r){const i=r-t/1e3;let a=r-e.lastArrivalMs>=by;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(i-o.offset)>xy&&(e.samples=[],e.lows=[],e.holdMs=0,a=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,f={time:r,offset:i,late:0};for(e.samples.push(f);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(f);e.samples[0].time<r-py;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const s=e.lows[0].offset;f.late=i-s;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-my;p--)u.push(e.samples[p].late);u.sort((p,_)=>p-_);const d=Math.min(_y,u[Math.floor(hy*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*gy),e.lastArrivalMs=r,{base:s,immediate:a}}function qm(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function Ry(e,t){let r=0;for(;r<e.paced.length&&qm(e,e.paced[r],t);)r++;return r}function Yx(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function Ay(e,t,r,i,a){return e<=2?"idle":e>vy||a>wy?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function jx(e,t,r=0){let i=Ry(e,t);const a=Ay(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(a==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),a!=="backlog"){do{const o=e.paced.shift();o.frame.close(),i--;const l=Yx(o,t);Zn(e,l>0?`d ${Tn(o.ts)} ${l}`:`d ${Tn(o.ts)}`)}while(a==="overrun"&&i>2);i<=2&&(e.backlogSince=null),a==="catchUp"&&(e.lastCatchUp=t)}}function $x(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const i=Yx(t,r);Zn(e,i>0?`f ${Tn(t.ts)} ${t.w} ${t.h} ${i}`:`f ${Tn(t.ts)} ${t.w} ${t.h}`)}function Qx(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>My(e)))}function My(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();jx(e,t,1);let r=!1;e.paced.length&&qm(e,e.paced[0],t)&&($x(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&Qx(e)}function Sy(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),jx(e,r),i&&e.paced.length&&qm(e,e.paced[0],r)&&$x(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&Qx(e)}function Fy(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Km(e){const t=e.decodedSinceStart>0;if(Tc(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=Vx){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Zn(e,"b")}function Jx(e){if(Tc(e),!e.config||e.closed||!R0||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:i=>{if(t!==e.gen||e.closed)return i.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const a=i.timestamp;for(;e.inside.length&&e.inside[0]<=a;)e.inside.shift();const o=e.arrivals.get(a);o&&e.arrivals.delete(a);for(const f of e.arrivals.keys())if(f<a)e.arrivals.delete(f);else break;const l=performance.now();Sy(e,{ts:a,frame:i,w:i.displayWidth,h:i.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-a/1e3,immediate:o?o.immediate:!1})},error:i=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",i),Km(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(i){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",i),e.failStreak++,e.failStreak>=Vx&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Tc(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Zn(e,"d "+Tn(t)),e.inside=[],Fy(e),e.needKey=!0}x.streamOpen=()=>{const e=++Ey;return mt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:Promise.resolve()}),e},x.streamH264=(e,t,r,i)=>{const a=mt.get(e);if(!a)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let f="";for(let d=0;d<o.length;d++)f+=l(o[d]);const s=o.length>=4&&o[0]===1?`${r}x${i}:${f}`:null,u=s!==a.configKey;a.configKey=s,a.config=s?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?Tc(a):Jx(a)},x.streamFrame=(e,t,r,i)=>{const a=mt.get(e);if(!a)return;if(a.decoder&&a.decoder.state==="closed"&&Km(a),!a.decoder&&(!r||!a.config||a.configBad||!Jx(a))||a.needKey&&!r)return Zn(a,"d "+Tn(i));a.needKey=!1;const o=performance.now(),l=Ty(a,i,o);a.arrivals.set(i,{arrived:o,base:l.base,immediate:l.immediate});try{a.inside.push(i),a.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{a.inside=a.inside.filter(s=>s!==i),a.arrivals.delete(i),Zn(a,"d "+Tn(i)),Km(a);return}a.inside.length>=2&&Zn(a,"d "+Tn(a.inside.shift()))},x.streamFlush=(e,t)=>{const r=mt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Tc(r))},x.streamJpeg=(e,t,r)=>{const i=mt.get(e);if(!i)return;const a=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=i.jpegs.then(()=>createImageBitmap(a).then(o=>{if(i.closed)return o.close();i.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Zn(i,`f ${Tn(r)} ${o.width} ${o.height}`)},()=>Zn(i,"d "+Tn(r))))},x.streamNext=e=>{const t=mt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function Hm(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,a=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&a>0))return!1;let o=!1;if(t.el.width!==i&&(t.el.width=i,o=!0),t.el.height!==a&&(t.el.height=a,o=!0),t.ctx2d)o&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,a),t.info[3]=i,t.info[4]=a,!0}catch{return!1}}function Rc(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}function gl(e){if(!e.shown)return;if(Z==="webgpu"){gt()&&m2(e)&&(e.uploadedGen=e.shownGen);return}const t=Mn();!t||t.isContextLost()||(t.activeTexture(t.TEXTURE1),e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown),e.gamutP3=t.unpackColorSpace==="display-p3"?1:0,e.uploadedGen=e.shownGen)}function Vm(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function A0(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const s=(t.doc||Be||document).createElement("img");s.alt="",s.draggable=!1,s.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(s),t.pointerEl=s}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,a,o,l,f]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*a-e.pointerHx+"px",top:i-f+e.pointerY*o-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}x.streamPointer=(e,t,r,i,a,o)=>{const l=mt.get(e);if(!l||l.closed)return;Vm(l);const f=t&&t.length?new Uint8Array(t):null;f&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([f],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(a)?a:0,l.pointerHy=Number.isFinite(o)?o:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),A0(l)},x.streamPointerAt=(e,t,r,i)=>{const a=mt.get(e);if(!a||a.closed)return;const o=Number.isFinite(t)&&Number.isFinite(r);o&&(a.pointerX=t,a.pointerY=r),a.pointerShown=!!i&&o,A0(a)},x.streamPicture=(e,t,r)=>{const i=mt.get(e),a=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||!r)return a(),!1;const o=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return o>0&&l>0?(i.decoded.push({ts:t,frame:r,w:o,h:l}),Zn(i,`f ${Tn(t)} ${o} ${l}`),!0):(a(),!1)},x.streamShow=(e,t)=>{const r=mt.get(e);if(!r)return;const i=r.decoded.findIndex(l=>l.ts===t);if(i<0)return;const a=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==a&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=a.frame,r.shownGen=(r.shownGen||0)+1;const o=r.layerView&&!r.layerView.closed?r.layerView:null;o&&(Hm(r,o),o.clip&&o.clip.style.display!=="none")||(ga++,gl(r))},x.streamClose=e=>{const t=Nu(mt,br,e);if(t){Tc(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),Vm(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();if(t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,t.uploadedGen=0,t.wgpuTex&&(Tr(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Mn();r&&r.deleteTexture(t.tex)}ga++}};const ky=new Intl.Segmenter(void 0,{granularity:"grapheme"}),xa=document.createElement("canvas").getContext("2d"),Ym=16384,Dy=512,Zx=64,Vr=new Map,co=new Map,Os=new Map;let vr=0,Pi=0;const jm=new Map,eb=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Ui=[];let xl=0,ze=null;const tb=2048,$m=8*1024*1024,Ly=2048,Py=32,Uy=5,Cy=3,rb=120,Ny=.5,nb=120,Iy=150,wr=new Map;let Gs=0;const St=new Set;let bl=0,vl=0,ib=0,ba=null;const M0=document.createElement("canvas"),By=M0.getContext("2d",{willReadFrequently:!0});M0.width=M0.height=0;let S0="",F0="";const Qm=e=>{e!==S0&&(xa.font=e,S0=e)},Ci=new Set,wl=e=>{const t=e>>8&31;return t?Ci.has(t)?t:0:e&2?Ci.has(3)?3:0:e&4?0:e&16&&Ci.has(2)?2:Ci.has(1)?1:0},Xs=new Map,Oy=e=>{const t=Xs.get(e)||0;return t>0&&t!==e&&Ci.has(t)?`"mbface${t}", `:""},uo=(e,t,r)=>{const i=r&2?D2:r&4?k2:F2,a=wl(r),o=a&&r&32?eh(r):null,l=o&&Hy(a,o)?`"mbface${a}${o.suffix}", `:"",f=a&&r&64&&Vy(a)?`"mbface${a}n", `:"",s=a?Oy(a):"";return`${r&1?"italic ":""}${t} ${e}px ${a?`${l}${f}"mbface${a}", ${s}${i}`:i}`},va=new Map,ei=new Map,Jm=new WeakMap,Zm=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let Gy=1;const po=(e,t,r)=>{const i=new FontFace(e,t,r);return Jm.set(i,[Gy++,e,t,r,Zm(i)]),i},El=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],eh=e=>El[e&64?1:0],th=e=>{if(!(e&32))return!1;const t=wl(e);return t!==0&&eh(e).faces.get(t)===!0},Xy=(e,t,r)=>{const i=Sc(e,t),a=ah(P0(e),r.featsCsv);return a?i.featureSettings=a:delete i.featureSettings,i},rh=(e,t,r)=>{try{return po(`mbface${e}${r.suffix}`,t.src,Xy(e,t.weight,r))}catch{return null}},zy=e=>El.filter((t,r)=>t.faces.has(e)||r===0&&e<Ac),ab=(e,t,r)=>Promise.all(r.map(i=>{const a=rh(e,t,i);return a?a.load().then(()=>[i,a],()=>[i,null]):[i,null]})),ob=(e,t,r,i,a)=>{for(const[o,l]of r)l&&Ks(e,t,o.kind,l,i,a)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},Wy=(e,t,r,i,a)=>{const o=rh(e,t,r);return o?o.load().then(()=>Ks(e,t,r.kind,o,i,a),()=>!1):Promise.resolve(!1)},qy=(e,t,r,i,a)=>{(jt.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||a)&&(qs(e),Yr(),x.requestFrame()))},Ky=(e,t,r)=>{const i=wa.get(e);return(i||[]).map(([a,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let f;try{f=po(`mbface${e}${t.suffix}`,a,l)}catch{return Promise.resolve(!1)}return f.load().then(()=>(jt.get(e)||0)!==r||wa.get(e)!==i?!1:(Hs.get(e).push(f),document.fonts.add(f),!0),()=>!1)})},k0=(e,t,r)=>{const i=wa.get(e);if(!i)return Promise.resolve([]);const a=t.cjk.get(e);if(a&&a.gen===r&&a.files===i)return a.all;const o=Promise.all(Ky(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:o}),o},Hy=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=jt.get(e)||0,a=mo.get(e)||0,o=[...va.get(e)||[]];return Promise.all([Promise.all(o.map(l=>Wy(e,l,t,i,a))),k0(e,t,i)]).then(([l,f])=>{qy(e,t,i,l.some(Boolean),f.some(Boolean))},()=>{}),!1},Vy=e=>{const t=ei.get(e);if(t!==void 0)return t;ei.set(e,!1);const r=jt.get(e)||0,i=mo.get(e)||0,a=wa.get(e),o=[...va.get(e)||[]];let l=!1;const f=o.map(s=>{const u=Sc(e,s.weight),d=ah(P0(e),"pwid=1");d?u.featureSettings=d:delete u.featureSettings;const p=po(`mbface${e}n`,s.src,u);return p.load().then(()=>{Ks(e,s,1,p,r,i)&&(qs(e),l=!0)},()=>{})});for(const[s,,u]of a||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=po(`mbface${e}n`,s,d);f.push(p.load().then(()=>{(jt.get(e)||0)===r&&wa.get(e)===a&&(Hs.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(f).then(()=>{(jt.get(e)||0)===r&&(l?(ei.set(e,!0),qs(e),Yr(),x.requestFrame()):ei.get(e)===!1&&(ei.set(e,!0),Yr(),x.requestFrame()))},()=>{}),!1},Yy=(e,t,r)=>{va.has(e)||va.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return va.get(e).push(i),i};let D0=!1,L0=!1;const Ac=7,Yr=()=>{ho(),S0=F0="",Vr.clear(),co.clear(),Os.clear(),vr=0,Pi++,ze=null,xl++,L0=!1,D0=!0},jy=e=>{let t=!1;const r=[];for(const[i,a]of Xs)a!==e||i===e||(i<Ac?t=!0:r.push(i));return{whole:t,tries:r}},nh=e=>{const t=e>0&&e<32?jy(e):{whole:!1,tries:[]};for(const r of t.tries)Ws(r),Os.delete(r);if(t.whole){Yr();return}if(e>=Ac&&e<32){ho(),S0=F0="",Vr.clear(),co.clear(),Os.delete(e),vr=0,Pi++,ze=null;return}Yr()},$y=65536;function Qy(){hi||!D0&&Ui.length<=$y||((!D0||L0)&&Yr(),ho(),jm.clear(),Ui.length=0,D0=!1)}const jt=new Map,mo=new Map,ih=new Map,Mc=new Set,yl=new Map,zs=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},lb=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const a=Number(r.slice(i+1));Number.isInteger(a)&&zs(e,r.slice(0,4),a)}},sb=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),ah=(e,t)=>{const r=e.map(([i,a])=>[i,a]);return lb(r,t),sb(r)},Jy=e=>{const t=(jt.get(e)||0)+1;return jt.set(e,t),t},fb=e=>{const t=(mo.get(e)||0)+1;return mo.set(e,t),t},Ws=e=>{if(e<Ac)return 0;const t=(ih.get(e)||0)+1;return ih.set(e,t),t},qs=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of va.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Hs.get(e)||[])t(r)},Zy=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Ks=(e,t,r,i,a,o)=>{if((jt.get(e)||0)!==a)return!1;const[l,f]=Zy[r],s=t[l];return s&&t[f]>=o?!1:(s&&document.fonts.delete(s),t[l]=i,t[f]=o,document.fonts.add(i),!0)},P0=e=>{const t=[];return yl.has(e)?lb(t,yl.get(e)):(e===1||e===2)&&(zs(t,"cv11",1),zs(t,"ss01",1)),Mc.has(e)&&(zs(t,"calt",0),zs(t,"liga",0),zs(t,"clig",0)),t},Sc=(e,t)=>{const r=sb(P0(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},oh=(e,t,r)=>{const i=jt.get(e)||0,a=mo.get(e)||0;let o;try{o=po(`mbface${e}`,t,Sc(e,r))}catch(p){return(jt.get(e)||0)===i&&Oa("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const f=new Promise(p=>{l=p}),s=Yy(e,t,r);s.settle=(p,_)=>{s.settled||(s.settled=!0,(jt.get(e)||0)===i?(Oa("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:_}),l(!!p)):l(!1))};const u=zy(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([ab(e,s,u),...u.map(p=>k0(e,p,i))]);return o.load().then(()=>d).then(([p])=>{if((jt.get(e)||0)!==i){s.settle(!1);return}if((mo.get(e)||0)===a){if(!Ks(e,s,0,o,i,a)){s.settle(!1);return}ob(e,s,p,i,a),qs(e),Ci.add(e),Ws(e),Yr(),x.requestFrame(),s.settle(!0)}},p=>{if((jt.get(e)||0)!==i){s.settle(!1);return}(mo.get(e)||0)===a&&s.settle(!1,p)}),f},lh=e=>e>0&&e<32&&typeof FontFace=="function";x.faceAdd=(e,t,r)=>lh(e)?(oh(e,`url(${JSON.stringify(t)})`,r),!0):!1,x.faceAddBytes=(e,t,r)=>lh(e)?(oh(e,t,r),!0):!1,x.faceAddAsync=(e,t,r)=>lh(e)?oh(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const cb=e=>{const t=va.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=jt.get(e)||0,i=fb(e),a=ei.has(e),o=El.filter(d=>d.faces.has(e)),l=[...t],f=[],s=[],u=()=>(jt.get(e)||0)===r&&(mo.get(e)||0)===i;for(const d of l){const p=!d.settled;let _;try{_=po(`mbface${e}`,d.src,Sc(e,d.weight))}catch(m){p&&d.settle&&u()&&d.settle(!1,m);continue}if(p){const m=Promise.all([ab(e,d,o),...o.map(h=>k0(e,h,r))]);_.load().then(()=>m).then(([h])=>{u()&&Ks(e,d,0,_,r,i)&&(ob(e,d,h,r,i),Ci.add(e),qs(e),Ws(e),Yr(),x.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},h=>{u()&&!d.settled&&d.settle&&d.settle(!1,h)})}else s.push(_.load().then(()=>{f.push({entry:d,kind:0,ff:_})},()=>{}))}if(a)for(const d of l){const p=Sc(e,d.weight),_=ah(P0(e),"pwid=1");_?p.featureSettings=_:delete p.featureSettings;let m;try{m=po(`mbface${e}n`,d.src,p)}catch{continue}s.push(m.load().then(()=>{f.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of o)for(const p of l){if(!p.settled)continue;const _=rh(e,p,d);_&&s.push(_.load().then(()=>{f.push({entry:p,kind:d.kind,ff:_})},()=>{}))}s.length&&Promise.all(s).then(()=>{if(!u())return;let d=0;const p=new Set;for(const{entry:_,kind:m,ff:h}of f)Ks(e,_,m,h,r,i)&&(d++,p.add(m));if(d){Ci.add(e),qs(e),a&&ei.get(e)===!1&&ei.set(e,!0);for(const _ of o)p.has(_.kind)&&_.faces.get(e)!==!0&&_.faces.set(e,!0);Ws(e),Yr(),x.requestFrame()}})};x.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;Mc.has(e)!==r&&(r?Mc.add(e):Mc.delete(e),cb(e))},x.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,a=i?String(r||""):"";yl.has(e)===i&&(!i||yl.get(e)===a)||(i?yl.set(e,a):yl.delete(e),cb(e))},x.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Xs.get(e)||0)!==r&&(r?Xs.set(e,r):Xs.delete(e),Ws(e),nh(e),x.requestFrame())},x.setHostAutospace=()=>{},x.localFontInfo=()=>"";const eT="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",tT=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],rT={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},nT=(e,t)=>{const r=[];for(const i of e){for(const a of rT[t])r.push(`local(${JSON.stringify(`${i} ${a}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${a}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},wa=new Map,Hs=new Map,ub=e=>{wa.delete(e);for(const t of El)t.cjk.delete(e);for(const t of Hs.get(e)||[])document.fonts.delete(t);Hs.delete(e)};x.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,a=Array.isArray(r)&&r.length?r.map(String):tT;ub(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));o.push([nT(a,p),d,{weight:String(d),unicodeRange:eT}])}wa.set(e,o);const l=[];Hs.set(e,l);const f=ei.has(e),s=El.filter(d=>d.faces.has(e)),u=(d,[p,,_],m)=>{const h=po(d,p,{..._,...m});return h.load().then(()=>wa.get(e)!==o?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...f?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...s.map(d=>k0(e,d,jt.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{wa.get(e)!==o||!d.some(p=>p)||(Ci.add(e),Yr(),x.requestFrame())}),!0},x.faceClear=e=>{Jy(e),fb(e),Ws(e);const t=va.get(e);if(Mc.delete(e),yl.delete(e),va.delete(e),t)for(const a of t)!a.settled&&a.settle&&a.settle(!1);ub(e),ei.delete(e);for(const a of El)a.faces.delete(e);const r=Xs.delete(e);if(!Ci.delete(e)){r&&nh(e);return}const i=[`mbface${e}`,`mbface${e}n`,...El.map(a=>`mbface${e}${a.suffix}`)];for(const a of[...document.fonts])i.includes(a.family.replace(/"/g,""))&&document.fonts.delete(a);nh(e)},x.fontMetrics=(e,t,r,i)=>{const a=uo(e,t,r);let o=co.get(a);if(o===void 0){Qm(a);const l=xa.measureText("H"),f=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(f)&&f>0?f:-1],co.size>256&&co.clear(),co.set(a,o)}i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[0],i[4]=o[1],i[5]=0};const iT=new Float64Array(6);x.fontCapHeight=(e,t,r)=>{const i=uo(e,t,r);let a=co.get(i);return a===void 0&&(x.fontMetrics(e,t,r,iT),a=co.get(i),a===void 0)?-1:a[3]};const db=(e,t,r)=>{const i=wl(r),a=i>=Ac&&ih.get(i)||0,o=a?e+""+t+""+r+""+a:e+""+t+""+r;let l=jm.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},jm.set(o,l)),l},Vs=(e,t,r,i,a)=>{let o=e.ascii[t];return o<0&&(o=Ui.length,Ui.push({c:eb[t],size:r,weight:i,style:a}),e.ascii[t]=o),o},Tl=(e,t,r,i,a)=>{let o=e.other.get(t);return o===void 0&&(o=Ui.length,Ui.push({c:t,size:r,weight:i,style:a}),e.other.set(t,o)),o},aT=(e,t,r,i)=>{const a=db(t,r,i);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return Vs(a,o,t,r,i)}return Tl(a,e,t,r,i)};x.textKey=aT;const pb=e=>{let t=Vr.get(e);if(t!==void 0)return Vr.size>64&&(Vr.delete(e),Vr.set(e,t)),t;if(Vr.size>=Dy){const r=Vr.keys().next().value,i=Vr.get(r);Vr.delete(r),vr-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},Vr.set(e,t),t},Ys=e=>{if(vr<Ym)return;for(const[r,i]of Vr)if(i!==e&&(Vr.delete(r),vr-=i.count,vr<Ym))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,vr-=t,vr<Ym)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,vr-=e.count,e.count=0)},Rl=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=xa.measureText(eb[t]).width,Ys(e),e.asciiAdv[t]=r,e.count++,vr++),r},js=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return Rl(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=xa.measureText(t).width,Ys(e),e.charAdv.set(t,r),e.count++,vr++),r},oT=(e,t,r,i)=>{const a=i?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=a.get(o);return l===void 0&&(l=xa.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,Ys(e),a.set(o,l),e.count++,vr++),l},sh=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let a=i.get(t);return a===void 0&&(a=xa.measureText(t).width,Ys(e),i.set(t,a),e.count++,vr++),a},U0=e=>e.length===1&&e>="0"&&e<="9",mb=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=Rl(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},hb=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},lT=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,_b=e=>e===32||e===9||e===10||e===12288,gb=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let ti=256,C0=new Uint16Array(ti),jr=new Float64Array(ti),lr=new Float64Array(ti),N0=new Float64Array(ti);const fh=e=>{if(!(e<=ti)){for(;ti<e;)ti<<=1;C0=new Uint16Array(ti),jr=new Float64Array(ti),lr=new Float64Array(ti),N0=new Float64Array(ti)}},xb=(e,t,r,i,a)=>{fh(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);C0[d]=p,jr[d]=Rl(e,p)}const o=i?t.split("").join("\u200C"):t,l=xa.measureText(o).width;let f=jr[0];lr[0]=0;for(let d=1;d<r;d++){const p=oT(e,C0[d-1],C0[d],i);f+=p-jr[d-1],lr[d]=f-jr[d]}const s=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-f)>s){lr[0]=0;for(let d=1;d<r-1;d++){const p=i?o.slice(0,d*2+1):t.slice(0,d+1);lr[d]=sh(e,p,i)-jr[d]}lr[r-1]=l-jr[r-1]}const u=a?new Float64Array(r):N0;for(let d=0;d<r;d++){const _=(d+1<r?lr[d+1]:l)-lr[d];u[d]=_>0?_:0}return u},sT=(e,t,r,i,a)=>{fh(r);for(let s=0;s<r;s++){const u=t.charCodeAt(s);jr[s]=u<128?Rl(e,u):js(e,t[s])}const o=i?t.split("").join("\u200C"):t;lr[0]=0;let l=jr[0];for(let s=1;s<r;s++){const u=i?o.slice(0,s*2+1):t.slice(0,s+1);l=sh(e,u,i),lr[s]=l-jr[s]}const f=a?new Float64Array(r):N0;for(let s=0;s<r;s++){const d=(s+1<r?lr[s+1]:l)-lr[s];f[s]=d>0?d:0}return f};x.glyphInkBBox=(e,t,r,i,a)=>{if(!a||a.length<7)return-1;if(!e.length)return 0;const o=Math.floor(a.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),f=x.shape(e,t,r,i,l);if(f<0||f>o)return-1;for(let s=0;s<f;s++){const u=s*4,d=s*7,p=l[u],_=l[u+1];a[d]=p,a[d+1]=_,a[d+2]=l[u+2];const m=e.slice(p,p+_);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){a.fill(0,d+3,d+7);continue}const h=xa.measureText(m);if(![h.actualBoundingBoxLeft,h.actualBoundingBoxRight,h.actualBoundingBoxAscent,h.actualBoundingBoxDescent].every(Number.isFinite))return-1;a[d+3]=-h.actualBoundingBoxLeft,a[d+4]=-h.actualBoundingBoxAscent,a[d+5]=h.actualBoundingBoxRight,a[d+6]=h.actualBoundingBoxDescent}return f},x.shape=(e,t,r,i,a)=>{const o=e.length;if(o===0)return 0;const l=uo(t,r,i);Qm(l);const f=pb(l),s=db(t,r,i),u=a.length/4,d=(i&8)!==0,p=(i&32)!==0&&!th(i),_=p?mb(f):0;let m=!0;for(let y=0;y<o;y++)if(!lT(e.charCodeAt(y))){m=!1;break}if(m){const y=d?f.wordAdvNoLig:f.wordAdv;let w=0,A=0;for(;A<o&&w<u;){const R=e.charCodeAt(A);if(_b(R)){let q=0,z=-1;R!==10&&(q=R<128?Rl(f,R):js(f,e[A]),R!==32&&R!==9&&(z=Tl(s,e[A],t,r,i)));const W=w*4;a[W]=A,a[W+1]=1,a[W+2]=q,a[W+3]=z,w++,A++;continue}const M=A;let F=R>=33&&R<=126,S=R>=13312&&R<=40959,k=A+1;for(;k<o;){const q=e.charCodeAt(k);if(_b(q))break;const z=q>=13312&&q<=40959;if(S&&z)break;(q<33||q>126)&&(F=!1),S=z,k++}const U=k-M;if(U===1){let q=R<128?Rl(f,R):js(f,e[M]);q<0&&(q=0),p&&R>=48&&R<=57&&(q=_);const z=R<128?Vs(s,R,t,r,i):Tl(s,e[M],t,r,i),W=w*4;a[W]=M,a[W+1]=1,a[W+2]=q,a[W+3]=z,w++,A=k;continue}const K=e.slice(M,k),D=U<=Zx;let I=D?y.get(K):void 0;I===void 0&&(I=F?xb(f,K,U,d,D):sT(f,K,U,d,D),D&&(Ys(f),y.set(K,I),f.count++,vr++));const B=Math.min(U,u-w);for(let q=0;q<B;q++){const z=e.charCodeAt(M+q);let W=I[q];p&&z>=48&&z<=57&&(W=_);const X=z<128?Vs(s,z,t,r,i):Tl(s,e[M+q],t,r,i),H=w*4;a[H]=M+q,a[H+1]=1,a[H+2]=W,a[H+3]=X,w++}A=k}return w}const h=[...ky.segment(e)],g=y=>/^\s+$/.test(y),b=d?f.wordAdvNoLig:f.wordAdv;let v=0,E=0;for(;E<h.length&&v<u;){const y=h[E],w=y.segment;if(g(w)){let I=0,B=-1;w!==`
`&&(I=js(f,w),w!==" "&&w!=="	"&&(B=w.length===1&&w.charCodeAt(0)<128?Vs(s,w.charCodeAt(0),t,r,i):Tl(s,w,t,r,i)));const q=v*4;a[q]=y.index,a[q+1]=w.length,a[q+2]=I,a[q+3]=B,v++,E++;continue}const A=E;let R=w.length===1&&w.charCodeAt(0)>=33&&w.charCodeAt(0)<=126,M=hb(w),F=E+1;for(;F<h.length;){const I=h[F].segment;if(g(I))break;const B=hb(I);if(M&&B)break;(I.length!==1||I.charCodeAt(0)<33||I.charCodeAt(0)>126)&&(R=!1),M=B,F++}const S=F-A;if(S===1){let I=js(f,w);I<0&&(I=0),p&&U0(w)&&(I=_);const B=w.length===1&&w.charCodeAt(0)<128?Vs(s,w.charCodeAt(0),t,r,i):Tl(s,w,t,r,i),q=v*4;a[q]=y.index,a[q+1]=w.length,a[q+2]=I,a[q+3]=B,v++,E=F;continue}const k=e.slice(h[A].index,h[F-1].index+h[F-1].segment.length),U=S<=Zx;let K=U?b.get(k):void 0;if(K===void 0){if(R)K=xb(f,k,S,d,U);else{fh(S);for(let z=0;z<S;z++)jr[z]=js(f,h[A+z].segment);lr[0]=0;let I=jr[0],B=h[A].segment;for(let z=1;z<S;z++)B=d?B+"\u200C"+h[A+z].segment:e.slice(h[A].index,h[A+z].index+h[A+z].segment.length),I=sh(f,B,d),lr[z]=I-jr[z];const q=U?new Float64Array(S):N0;for(let z=0;z<S;z++){const X=(z+1<S?lr[z+1]:I)-lr[z];q[z]=X>0?X:0}K=q}U&&(Ys(f),b.set(k,K),f.count++,vr++)}const D=Math.min(S,u-v);for(let I=0;I<D;I++){const B=h[A+I],q=B.segment;let z=K[I];p&&U0(q)&&(z=_);const W=q.length===1&&q.charCodeAt(0)<128?Vs(s,q.charCodeAt(0),t,r,i):Tl(s,q,t,r,i),X=v*4;a[X]=B.index,a[X+1]=q.length,a[X+2]=z,a[X+3]=W,v++}E=F}return v},x.atlasGeneration=()=>(L0=!0,xl),x.atlasSize=e=>e?0:(vf=!0,Ae);const bb=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function vb(e){if(e.bgen===Pi)return;const t=uo(e.size,e.weight,e.style);Qm(t);const r=xa.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&U0(e.c)&&!th(e.style)){const i=pb(t);e.tabShift=(mb(i)-Rl(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=Pi}const I0=Object.freeze({empty:!0,bytes:0,scanned:-1});function ch(e,t,r=!1){const i=he,a=t>>>26&7;vb(e);const o=e.tabShift*i+(a<4?bb(a):0),l=wb(M0,By,e.c,uo(e.size*i,e.weight,e.style),i,o,e.bl,e.br,e.ba,e.bd,F0);if(!l)return I0;F0=l.font;const{img:f,x0:s,y0:u}=l;let d=0,p=-1;r?p=gb(e.c)||wl(e.style)>0?uh(f):0:d=Eb(e,()=>uh(f));const _=yb(f);if(!_||_.img.width>512||_.img.height>512)return p<0?I0:{empty:!0,bytes:0,scanned:p};const m=_.img.width,h=_.img.height;return{empty:!1,key:t,img:_.img,pw:m,ph:h,color:d,scanned:p,w:m/i,h:h/i,ox:(s+_.dx)/i,oy:(_.dy+u)/i,bytes:m*h*4}}function wb(e,t,r,i,a,o,l,f,s,u,d){const _=Math.floor(-l*a+o)-2,m=Math.ceil(f*a+o)+2,h=Math.ceil(s*a),g=Math.ceil(u*a),b=m-_,v=h+g+4;return b<=4||v<=4||b>514||v>514?null:((b>e.width||v>e.height)&&(e.width=Math.max(e.width,Math.ceil(b/64)*64),e.height=Math.max(e.height,Math.ceil(v/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,b,v),i!==d&&(t.font=i),t.fillText(r,-_+o,2+h),{img:t.getImageData(0,0,b,v),x0:_,y0:-h-2,font:i})}const uh=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function Eb(e,t){let r=gb(e.c),i=0,a=0;if(!r&&(i=wl(e.style),i>0)){const l=Os.get(i)||0,f=e.c.charCodeAt(0);a=f>=48&&f<=57||f>=65&&f<=90||f>=97&&f<=122?1:f>=33&&f<=126?0:2,((l&4)!==0||(l&(a||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(i>0){const l=Os.get(i)||0;Os.set(i,l|a|(o?4:0))}return o}function fT(e,t){if(t.empty){ze=null,e.w=0;return}ze={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function yb(e){const t=e.width,r=e.height,i=e.data;let a=r,o=-1,l=t,f=-1;for(let m=0;m<r;m++){const h=m*t*4+3;let g=0;for(;g<t&&i[h+g*4]===0;)g++;if(g===t)continue;let b=t-1;for(;i[h+b*4]===0;)b--;a===r&&(a=m),o=m,g<l&&(l=g),b>f&&(f=b)}if(o<0)return null;const s=f-l+1,u=o-a+1,d=s+2,p=u+2;if(d===t&&p===r&&l===1&&a===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,p);if(s<=64&&u>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),h=new Uint32Array(_.data.buffer,_.data.byteOffset,d*p);for(let g=0;g<u;g++){let b=(g+a)*t+l,v=(g+1)*d+1;for(let E=0;E<s;E++)h[v++]=m[b++]}}else for(let m=0;m<u;m++){const h=((m+a)*t+l)*4;_.data.set(i.subarray(h,h+s*4),((m+1)*d+1)*4)}return{img:_,dx:l-1,dy:a-1}}x.glyph=(e,t)=>{const r=e>=0?Ui[e&67108863]:void 0;if(!r){if(eu){ze=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}for(let a=0;a<8;a++)t[a]=0;return}let i=null;if(wr.size!==0){const a=wr.get(e);if(a!==void 0){if(wr.delete(e),Gs-=a.r.bytes,a.faces!==null&&(a.faces!==$s||!ph()))r.bgen=-1;else if(a.e===r&&a.bgen===Pi&&a.dpr===he&&a.gen===xl&&(i=a.r,i.scanned>=0)){const o=Eb(r,()=>i.scanned);i=i.empty?I0:{...i,color:o,scanned:-1}}}}if(i===null){if(eu){ze=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}St.size!==0&&St.delete(e),$r.size!==0&&$r.delete(e),za&&St.size===0&&$r.size===0&&pl(),i=ch(r,e)}fT(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},x.glyphsAheadAble=()=>!$&&typeof requestIdleCallback=="function",x.glyphsAhead=(e,t)=>{if(x.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&St.size<Ly;r++){const i=e[r]|0;(i&-268435456)!==0||!Ui[i&67108863]||wr.has(i)||$r.has(i)||St.add(i)}G0(),Al(0)}};const Tb=(e,t,r,i=null)=>{if(!(r.bytes>$m)){for(;wr.size!==0&&(wr.size>=tb||Gs+r.bytes>$m);){const a=wr.keys().next().value;Gs-=wr.get(a).r.bytes,wr.delete(a)}wr.set(e,{e:t,r,bgen:Pi,dpr:he,gen:xl,faces:i}),Gs+=r.bytes}};function ho(){wr.clear(),Gs=0,St.clear(),mh(),bl&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(bl),bl=0),vl&&(clearTimeout(vl),vl=0),ba&&(document.removeEventListener("visibilitychange",ba),ba=null),pl()}function cT(){ba||(ba=()=>{document.hidden||(document.removeEventListener("visibilitychange",ba),ba=null,Al(0))},document.addEventListener("visibilitychange",ba))}const Rb=e=>{const t=wl(e.style);return t?e.style&32&&eh(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&ei.get(t)===void 0:!1};function Al(e){if(!($||bl||vl||ba||St.size===0)&&typeof requestIdleCallback=="function"){if(e>0){vl=setTimeout(()=>{vl=0,Al(0)},e);return}bl=requestIdleCallback(TT)}}const uT=e=>{if($||hi||ee!==0||e<ib||vt.size>0||e-wf<nb||De&&!tr()||Xt||kt)return!0;if(!Bt)return!1;for(let t=0;t<et;t++){const r=ae[t];if(!(t===ee||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<nb||r.prewarmInFlight&&!$d(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function dT(e,t,r){const i=new OffscreenCanvas(1,1).getContext("2d"),a=new OffscreenCanvas(1,1),o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#000",o.textBaseline="alphabetic";let l="",f="",s=Promise.resolve();const u=new Map,d=({faces:m,use:h,lang:g})=>{for(const[b,v,E,y]of m)u.set(b,new FontFace(v,E,y));return g&&"lang"in o&&(i.lang=o.lang=g),Promise.all(h.map(b=>u.get(b).load())).then(()=>{self.fonts.clear();for(const b of h)self.fonts.add(u.get(b));for(const b of[...u.keys()])h.includes(b)||u.delete(b);l=f=""})},p=([m,h,g,b,v],E)=>{h!==l&&(i.font=h,l=h);const y=i.measureText(m),w=[y.actualBoundingBoxLeft,y.actualBoundingBoxRight,y.actualBoundingBoxAscent,y.actualBoundingBoxDescent],A=e(a,o,m,g,E,b,...w,f);if(!A)return[[0,0,0,0,-1,...w],null];f=A.font;const R=v?r(A.img):0,M=t(A.img);return!M||M.img.width>512||M.img.height>512?[[0,0,0,0,R,...w],null]:[[M.img.width,M.img.height,A.x0+M.dx,A.y0+M.dy,R,...w],M.img.data]},_=({id:m,sc:h,glyphs:g})=>{const b=[],v=[];let E=0;for(const A of g){const[R,M]=p(A,h);b.push(...R),M&&(v.push(M),E+=M.length)}const y=new Uint8ClampedArray(E);let w=0;for(const A of v)y.set(A,w),w+=A.length;self.postMessage({id:m,meta:b,px:y},[y.buffer])};self.onmessage=({data:m})=>{s=s.then(()=>m.use?d(m):_(m)).catch(()=>self.postMessage({failed:!0}))}}const pT=32,mT=1<<20,hT=e=>4*Math.min(512,Math.ceil(e.size*he*1.25)+4)**2;let Er=null,Ab=-1,$s=[],dh=!1;const ph=()=>{if(hi&&dh)return!0;let e=0;for(const t of document.fonts)if($s[e++]!==t||Jm.get(t)[4]!==Zm(t))return!1;return e!==$s.length?!1:(dh=!0,!0)},Fc=new Map,B0=new Map;let _T=1,O0=0;const $r=new Map,Ml=new Map,gT=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},xT=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},bT={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function Mb(e,t){const r=Fc.get(e);Fc.delete(e);for(const{key:i,kind:a,probe:o}of r.list)o?Ml.get(a)===e&&Ml.delete(a):$r.get(i)===e&&($r.delete(i),t&&St.add(i))}function mh(e=!1){for(const t of[...Fc.keys()])Mb(t,e);$r.clear()}function hh(e=!1){Er&&Er.terminate(),Er=!1,mh(e),B0.clear(),O0=0}function _h(){Er&&(hh(!$),Al(0),pl())}function vT(){if(Er===!1)return!1;if(Er===null){if(Er=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||x.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const a=`(${dT})(${wb},${yb},${uh})`,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));Er=new Worker(o),URL.revokeObjectURL(o),Er.onerror=l=>{l.preventDefault&&l.preventDefault(),_h()},Er.onmessageerror=_h,Er.onmessage=({data:l})=>wT(l)}catch{return Er=!1,!1}}if(Ab===Pi&&ph())return!0;const e=[],t=[],r=new Set($s),i=[...document.fonts];for(const a of i){const o=Jm.get(a);if(!o||o[4]!==Zm(a))return hh(!0),!1;if(e.push(o[0]),r.has(a))continue;let l=o[2];const f=typeof l=="string"&&/^url\((".*")\)$/.exec(l);f&&(l=`url(${JSON.stringify(new URL(JSON.parse(f[1]),document.baseURI).href)})`),t.push([o[0],o[1],l,o[3]])}return $s=i,Ab=Pi,mh(!0),Ml.clear(),Er.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function G0(){if(St.size===0||$||ee!==0||!vT())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=_T++;Fc.set(l,{gen:Pi,under:xl,sc:he,list:e}),B0.set(l,r),O0+=r;for(const{key:f,kind:s,probe:u}of e)u?Ml.set(s,l):$r.set(f,l);Er.postMessage({id:l,sc:he,glyphs:t}),e=[],t=[],r=0},a=(l,f,s,u)=>{const d=hT(f),p=l>>>26&7;(e.length>=pT||r>0&&r+d>mT)&&i(),r+=d,e.push({key:l,e:f,kind:s,probe:u}),t.push([f.c,uo(f.size,f.weight,f.style),uo(f.size*he,f.weight,f.style),p<4?bb(p):0,wl(f.style)>0])},o=new Set;for(const l of St){if(wr.size+$r.size+e.length>=tb||O0+r>$m)break;const f=Ui[l&67108863];if(!f||Rb(f)){St.delete(l);continue}if(!gT(f.c)||f.style&32&&U0(f.c)&&!th(f.style))continue;const s=xT(f),u=Ml.get(s);u!==!1&&(u===void 0&&!o.has(s)&&(o.add(s),a(0,{c:bT[s.at(-1)]||f.c,size:f.size,weight:f.weight,style:f.style,bgen:-1},s,!0)),St.delete(l),a(l,f,s,!1))}i()}function wT({id:e,meta:t,px:r,failed:i}){if(i){_h();return}if(!Er)return;O0-=B0.get(e),B0.delete(e);const a=Fc.get(e);if(!a){G0(),pl();return}if(a.gen===Pi&&a.sc===he&&a.under===xl&&ph()){let o=0;a.list.forEach(({key:l,e:f,kind:s,probe:u},d)=>{const[p,_,m,h,g,...b]=t.slice(d*9,d*9+9),v=p*_*4,E=a.sc,y=o;if(o+=v,!u&&($r.get(l)!==e||Ml.get(s)!==!0))return;vb(f);const w=p===0?g<0?I0:{empty:!0,bytes:0,scanned:g}:{empty:!1,key:l,img:new ImageData(r.slice(y,o),p,_),pw:p,ph:_,color:0,scanned:g,w:p/E,h:_/E,ox:m/E,oy:h/E,bytes:v},A=f.bl===b[0]&&f.br===b[1]&&f.ba===b[2]&&f.bd===b[3]&&(!u||ET(ch(f,0,!0),w));if(u||!A){Ml.set(s,A);return}$r.delete(l),Tb(l,f,w,$s)})}Mb(e,!0),G0(),Al(0),pl()}const ET=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function Sb(){const e=St.values().next().value;St.delete(e);const t=Ui[e&67108863];return!t||wr.has(e)||Rb(t)?!1:(Tb(e,t,ch(t,e,!0)),!0)}function yT(e){if(St.size===0||$||ee!==0||Bt||Xt||kt||De&&!tr())return;const t=e+Hc*Ny;for(;St.size!==0&&performance.now()<t;)Sb();pl()}function TT(e){if(bl=0,$)return;if(typeof document<"u"&&document.hidden){cT();return}const t=performance.now();if(G0(),uT(t)){Al(rb);return}let r=0;for(;r<Py&&St.size!==0&&performance.now()-t<Uy&&(!e||e.timeRemaining()>=Cy);)Sb()&&r++;Al(r===0?rb:0),pl()}x.glyphAheadStats=()=>({entries:wr.size,bytes:Gs,queued:St.size,idle:bl!==0,timer:vl!==0});const X0=(e,t,r,i,a,o,l,f)=>{if(!t||e.isContextLost()===!0)return!1;Ht.size&&h1(r,i,a,o);const s=Math.floor(i/Ae);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const u="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=u?e.unpackColorSpace:null;if(u)try{e.unpackColorSpace="srgb"}catch{}f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-s*Ae,s,a,o,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u)try{e.unpackColorSpace=d}catch{}}return p},gh=[],xh=()=>{ho(),xl++,L0=!1;const e=gh[ee]||(gh[ee]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,x.requestFrame())},Fb=()=>{dh=!1;const e=gh[ee];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},kb=500;let bh=-1/0;const RT=()=>Eh().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:Ar)),Db=()=>{xh(),x.requestFrame()},vh=()=>{if($||!RT())return;const e=performance.now();if(e-bh<kb){op();return}bh=e;const t=()=>{let r=!1,i=!1;for(const[a,o]of Eh()){if(!a||a.isContextLost())continue;if(!o){if(Ar)continue;const f=Ae,s=a.getParameter(a.MAX_TEXTURE_SIZE)|0,u=a.MAX_3D_TEXTURE_SIZE?a.getParameter(a.MAX_3D_TEXTURE_SIZE)|0:0,d=rg(a,_t,s,u);if(!d)break;Ar=d,r=!0,Ae!==f&&(i=!0,It=Array.from({length:_t},()=>[0,0]));continue}if(i&&o.atlasTex&&(a.deleteTexture(o.atlasTex),o.atlasTex=null,o.cvOk=!1,o.blPyCache=null),o.atlasTex)continue;const l=Of(a,_t,Ae);l&&(o.atlasTex=l,o.cvOk=!1,o.blPyCache=null,r=!0)}r&&Db()};ee===0?t():me(0,t)};x.glyphPut=(e,t,r)=>{if(!ze||ze.key!==e)return!1;vh();const i=Math.floor(r/Ae);if(i<0||i>=_t||t+ze.pw>Ae||r-i*Ae+ze.ph>Ae)return ze=null,!1;if(Z==="webgpu"){const u=gt()?jT(t,r,ze.img):!1,d=ze.pw,p=ze.ph;if(ze=null,!u)return xh(),!1;const _=It[i];return _[0]=Math.min(Ae,Math.max(_[0],t+d)),_[1]=Math.min(Ae,Math.max(_[1],r-i*Ae+p)),!0}const a=!!ze.color;let o=X0(n,Ar,t,r,ze.pw,ze.ph,ze.img,a);if(Bt)for(let u=0;u<et;u++){const d=ae[u];u!==ee&&d&&!d.closed&&d.gl&&(X0(d.gl,d.atlasTex,t,r,ze.pw,ze.ph,ze.img,a)||(o=!1))}const l=ze.pw,f=ze.ph;if(ze=null,!o)return xh(),!1;const s=It[i];return s[0]=Math.min(Ae,Math.max(s[0],t+l)),s[1]=Math.min(Ae,Math.max(s[1],r-i*Ae+f)),!0},x.glyphPicture=(e,t)=>{if(!ze||ze.key!==e)return!1;const r=ze.pw*ze.ph;if(t.length<r*4)return!1;const i=ze.img.data;for(let a=0;a<r*4;a+=4){const o=i[a+3];ze.color?(t[a]=Math.round(i[a]*o/255),t[a+1]=Math.round(i[a+1]*o/255),t[a+2]=Math.round(i[a+2]*o/255)):t[a]=t[a+1]=t[a+2]=o,t[a+3]=o}return!0};let wh=null,Lb=null,Qs=null;x.atlasPut=(e,t,r,i,a)=>{Z!=="webgpu"&&vh();const o=Math.floor(t/Ae);if(r<=0||i<=0||e<0||o<0||o>=_t||e+r>Ae||t-o*Ae+i>Ae)return!1;const l=r*i;if(a.length<l)return!1;if(!Qs||l>Qs.length){const d=Ae*Ae;let p=Qs?Qs.length:1024;for(;p<l;)p*=2;p>d&&(p=d),wh=new ArrayBuffer(p*4),Lb=new Uint8Array(wh),Qs=new Uint32Array(wh)}for(let d=0;d<l;d++)Qs[d]=(a[d]&255)*16843009>>>0;const f=Lb.subarray(0,l*4);if(Z==="webgpu"){if(!gt()||!$T(e,t,r,i,f))return!1;const d=It[o];return d[0]=Math.min(Ae,Math.max(d[0],e+r)),d[1]=Math.min(Ae,Math.max(d[1],t-o*Ae+i)),!0}let s=X0(n,Ar,e,t,r,i,f,!1);if(Bt)for(let d=0;d<et;d++){const p=ae[d];d!==ee&&p&&!p.closed&&p.gl&&!X0(p.gl,p.atlasTex,e,t,r,i,f,!1)&&(s=!1)}if(!s)return!1;const u=It[o];return u[0]=Math.min(Ae,Math.max(u[0],e+r)),u[1]=Math.min(Ae,Math.max(u[1],t-o*Ae+i)),!0};const Eh=()=>{const e=[[n,null]];if(Bt)for(let t=0;t<et;t++){const r=ae[t];t!==ee&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};x.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(Ae*Ae*4));return Math.min(Math.max(2,Math.min(32,t)),md)},x.atlasPagesNow=e=>e?1:_t,x.atlasPages=(e,t)=>{if(e)return t===1;if(t===_t)return!0;if(t<1||t>x.atlasPagesMost(!1)||Z==="pending")return!1;if(Z==="webgpu"){if(!gt()||!QT(t))return!1;for(_t=t,It.length=Math.min(It.length,t);It.length<t;)It.push([0,0]);return!0}t<_t&&Ht.size&&h1(0,t*Ae,Ae,(_t-t)*Ae);const r=Math.min(t,_t),i=[];let a=!0;for(const[l,f]of Eh()){if(!l||l.isContextLost())continue;const s=f?f.atlasTex:Ar,u=Of(l,t);if(!u){a=!1;break}if(s&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,s,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,Ae,Ae);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,f,u,s]),l.getError()!==l.NO_ERROR){a=!1;break}}if(!a){for(const[l,,f]of i)l.deleteTexture(f);return!1}let o=!1;for(const[l,f,s,u]of i)f?f.atlasTex=s:Ar=s,u?l.deleteTexture(u):o=!0;for(_t=t,It.length=Math.min(It.length,t);It.length<t;)It.push([0,0]);return o&&Db(),!0},window.__mbref={};let Ea=null,ri=null,Rn=null;const Pb=e=>"#"+(e&16777215).toString(16).padStart(6,"0");x.refBegin=(e,t,r,i)=>{Ea=document.createElement("canvas"),Ea.width=Math.round(e*r),Ea.height=Math.round(t*r),ri=Ea.getContext("2d"),ri.fillStyle=Pb(i),ri.fillRect(0,0,Ea.width,Ea.height),ri.scale(r,r)},x.refText=(e,t,r,i,a,o,l,f)=>{for(let u=0;u<5;u++)f[u]=0;if(!ri)return;ri.font=uo(t,r,i),ri.fillStyle=Pb(l),ri.textBaseline="alphabetic",ri.fillText(e,a,o);const s=ri.measureText(e);f[0]=s.width,f[1]=-s.actualBoundingBoxLeft,f[2]=-s.actualBoundingBoxAscent,f[3]=s.actualBoundingBoxRight,f[4]=s.actualBoundingBoxDescent},x.refEnd=e=>Ea?(window.__mbref[e]=Ea.toDataURL("image/png"),Ea=ri=null,!0):!1,x.refFrame=e=>(Rn=e,!0);let An=!1,Qr=!1,Ni=!1,ya=null,Js=null;const Ub=new WeakMap;let Zs=0,z0=0,W0=20,ni=null,ef=null;function AT(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,a=r.slice(i,t);if(!a)return 0;try{const o=di.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(ef||(ef=Be.createElement("canvas")?.getContext?.("2d")||null),ef&&typeof ef.measureText=="function"){ef.font=l;let f=a;if(a.includes("	")){f="";for(const s of a)f+=s==="	"?" ".repeat(8-f.length%8):s}return Math.round(ef.measureText(f).width)}}catch{}return e.scrollLeft||0}let Ta="";function Cb(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const kc=()=>_o===4&&Mr?Mr:Ze,Ra=e=>e!=null&&(e===Ze||Mr!=null&&e===Mr);x.setIme=(e,t,r,i,a,o,l,f)=>{An=e;const s=kc(),u=s===Ze?Mr:Ze;if(e&&Qr&&Be.activeElement===s?ni=[t,r,a]:(ni=null,Zs=t,z0=r,W0=a,s===Ze&&s.style.width&&(s.style.width=""),s.style.left=`${t}px`,s.style.top=`${r}px`,s.style.height=`${a}px`),u&&(u.value&&(u.value=""),Be.activeElement===u&&(Dc=!0,u.blur(),Dc=!1)),e&&!Qr){const d=s.value!==o||s.selectionStart!==l||s.selectionEnd!==f;s.value!==o&&(s.value=o),(s.selectionStart!==l||s.selectionEnd!==f)&&s.setSelectionRange(l,f),d&&typeof s.scrollWidth=="number"&&(l===0&&f===0?(s.scrollTop=0,s.scrollLeft=0):l===o.length&&f===o.length&&(s.scrollTop=s.scrollHeight,s.scrollLeft=s.scrollWidth)),Ta=o}e||(Qr=!1,Ni=!1,ni=null,Ze&&Ze.style&&(Ze.style.width=""),Mr&&Mr.value&&(Mr.value="",s===Mr&&(Ta="")),Ra(Be.activeElement)&&Be.activeElement.blur()),e&&Be.activeElement!==s&&q0()};const q0=()=>{ya||kc().focus({preventScroll:!0})},Nb={},MT=8,K0=[Nb,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},Nb];let _o=0,Dc=!1;x.imeAction=e=>{const t=K0[e]?e:0;if(t===_o)return;if(K0[t]===K0[_o]){_o=t;return}const r=Qr;r&&Ib(!1);const i=kc();_o=t;const a=kc(),o=K0[t];for(const l of["inputmode","enterkeyhint","autocorrect"])o[l]?a.setAttribute(l,o[l]):a.removeAttribute(l);i!==a&&(Qr=!1,Ni=!1,ni=null,i&&i.style&&(i.style.width=""),i.value="",Ta=""),Be.activeElement===i&&(Qr=!1,Ni=!1,ni=null,i&&i.style&&(i.style.width=""),Dc=!0,i.blur(),Dc=!1),r&&Pe.text(1,"",0,0)},x.imeLetGo=()=>{Qr&&Ib(!0)};function Ib(e){const t=kc(),r=t.cloneNode(!1);r.value="",t===Ze&&(r.style.width=""),Ub.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===Ze?Ze=r:Mr=r,Js&&Js(r),Qr=!1,Ni=!1,ni=null,Ta="";const i=ee;let a=!1,o=!1;if(t.addEventListener("compositionend",()=>{a=!0,o&&me(i,()=>yh(t))},{once:!0}),t.blur(),!a){o=!0,ya=t;return}yh(t),e&&q0()}function yh(e){ya===e&&(ya=null,An&&q0()),e.value="",e.remove()}function ST(e,t,r){const i=Math.min(e.length,t.length);let a=t.length-r;if(a>e.length||!e.endsWith(t.slice(r)))for(a=0;a<i&&e[e.length-1-a]===t[t.length-1-a];)a++;let o=0;for(;o<i-a&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,a>0&&(t.charCodeAt(t.length-a)&64512)===56320&&a--,[o,e.length-a,t.slice(o,t.length-a)]}function H0(e){if(!Ki){const t=J.getBoundingClientRect();Tf=t.left,Rf=t.top,Ki=!0}return[e.clientX-Tf,e.clientY-Rf]}function Th(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Rh(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let tf=-1;function Jr(e,t,r,i,a){if($)return;const[o,l]=H0(t),f=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;tf=f>0?Rh(f,a!==void 0?a:Th(t)):f,Vc&&e>=10&&ee===0&&(tf=f_=Math.max(tf,f_)),Qc=Math.max(Qc,tf);try{Pe.pointer(e,o,l,r)}finally{tf=-1}}const Bb=()=>{const e=di.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let rf=null;function Ob(e=window,t=0){const r=(T,L,ie,C)=>T.addEventListener(L,re=>me(t,()=>ie(re)),C),i=()=>!!Pe&&!$&&Z!=="pending"&&Z!=="none"&&(Lo||!Wc()||bt),a=(T,L,ie,C)=>T.addEventListener(L,re=>me(t,()=>{i()&&ie(re)}),C),o=(T,L)=>L?typeof T=="boolean"?{capture:T,signal:L}:T?{...T,signal:L}:{signal:L}:T,l=T=>T.pointerType==="touch",f=T=>(T.shiftKey?1:0)|(T.ctrlKey?2:0)|(T.altKey?4:0)|(T.metaKey?8:0),s=(T,L=!1)=>{cf=T,Lo&&Pe&&(L||T!==cd)&&Pe.key(0,T)};let u=null,d=null;r(e,"pointerdown",()=>{u=null,d=null},!0);const p=(T,L=null)=>(x.menuKept=!0,T(),u={kept:x.menuKept,pid:L},u.kept),_=(T,L)=>{const ie=C=>C.button===2||C.button===0&&C.ctrlKey&&Ii()===8&&!l(C)?2:C.button===1?3:0;a(T,"pointerdown",C=>{C.preventDefault(),s(f(C));const re=T===J?J:ha||T,ce=C.pointerId|0,We=ie(C);if(vt.set(ce,{isTouch:l(C),el:re,btn:We,clientX:C.clientX,clientY:C.clientY,ending:ya}),Sf(),t===0&&Wr.delete(C.pointerId),u={kept:!0,pid:ce},re&&typeof re.setPointerCapture=="function")try{re.setPointerCapture(C.pointerId)}catch{}l(C)?(Jr(10,C,C.pointerId),Bb()&&h_()):We===2?p(()=>Jr(0,C,2),ce):(C.button===0||C.button===1)&&Jr(0,C,We),An&&q0()},o(void 0,L)),a(T,"pointermove",C=>{if(l(C)){if(t===0&&Wr.has(C.pointerId))return;const re=typeof C.getCoalescedEvents=="function"?C.getCoalescedEvents():null;if(re&&re.length>0)for(let ce=0;ce<re.length;ce++)Jr(ce+1<re.length?14:11,re[ce],C.pointerId,C.timeStamp,Th(C));else Jr(11,C,C.pointerId)}else Jr(1,C,0)},o(void 0,L)),Vc&&t===0&&a(T,"pointerrawupdate",C=>{!cr||!l(C)||!vt.has(C.pointerId|0)||(Wr.has(C.pointerId)||Wr.set(C.pointerId,{down:vt.get(C.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),q2(C))},o(void 0,L)),a(T,"pointerup",C=>{const re=C.pointerId|0,ce=vt.get(re);if(vt.delete(re),Sf(),ki(!0),t===0&&Wr.delete(C.pointerId),d===re){d=null;return}l(C)?(Jr(12,C,C.pointerId),Bb()&&h_()):C.button===0?Jr(2,C,ce&&ce.btn===2?2:0):(C.button===1||C.button===2)&&Jr(2,C,ie(C)),ce&&ce.ending&&ce.ending===ya&&yh(ya)},o(void 0,L)),a(T,"touchend",C=>{An&&C.cancelable&&C.preventDefault()},o({passive:!1},L)),a(T,"pointercancel",C=>(vt.delete(C.pointerId|0),Sf(),ki(!0),t===0&&Wr.delete(C.pointerId),l(C)?Jr(13,C,C.pointerId):Jr(3,C,0)),o(void 0,L)),a(T,"pointerleave",C=>{const re=C.relatedTarget,ce=re===J||re!=null&&(re===ha||Jn.includes(re));C.pointerType==="mouse"&&!ce&&Pe.pointer(7,-1,-1,0)},o(void 0,L)),r(T,"auxclick",C=>{C.button===1&&C.preventDefault()},o(void 0,L)),a(T,"wheel",C=>{const re=C.deltaMode===1?16:C.deltaMode===2?Wt:1,[ce,We]=H0(C),Sn=(C.shiftKey?1:0)|(C.ctrlKey?18:0)|(C.altKey?4:0)|(C.metaKey?8:0);Ie&&(Ie.wheelUntil=performance.now()+Ka),ib=performance.now()+Iy,x.wheelKept=!0,Pe.wheel(ce,We,C.deltaX*re,C.deltaY*re,(C.deltaMode===1?4:0)|Sn<<4),(!C.ctrlKey||x.wheelKept)&&C.preventDefault()},o({passive:!1},L))};rf=_;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},h={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},g=T=>/^Key[A-Z]$/.test(T)?T.slice(3).toLowerCase():/^Digit[0-9]$/.test(T)?T.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[T]||"",b=new Set(["r","w","t","n","l","q","v"]),v=new Set(["Shift","Control","Alt","Meta","OS"]),E=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),y=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),w=new Map;Xh.set(t,w);const A=new Map,R=T=>{v.has(T.key)&&s(f(T),!0)},M=new Map,F=(T,L)=>R2?.(T,L.location,L.keyCode,L.mods,L.code,L.key),S=T=>({location:T.location|0,keyCode:T.keyCode|0,code:T.code||"",key:T.key||"Unidentified",mods:f(T)|(T.getModifierState?.("CapsLock")?16:0)|(T.getModifierState?.("NumLock")?32:0)}),k=T=>T.isComposing||T.keyCode===229?4:0;let U=null;const K=()=>{if(!U)return;const{k:T,flags:L,timer:ie}=U;U=null,e.clearTimeout(ie),!(!ed||!An)&&(M.set(T.code,T),F(L,T))},D=T=>{if(!ed||!An||!Ra(T.target))return;const L=S(T),ie=1|(T.repeat?2:0)|k(T);if(U){if(L.code==="ControlLeft")return;L.code==="AltRight"&&(L.key==="AltGraph"||T.getModifierState?.("AltGraph"))?(e.clearTimeout(U.timer),U=null):K()}if(L.code==="ControlLeft"&&!M.has(L.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(T.getModifierState?.("AltGraph"))return;U={k:L,flags:ie,timer:e.setTimeout(()=>me(t,K),50)};return}M.set(L.code||L.key,L),F(ie,L)},I=T=>{K();const L=S(T);if(!M.delete(L.code||L.key)){if(L.code!=="PrintScreen"||!ed||!An||!Ra(T.target))return;F(1,L)}if(T.key==="Meta"&&Ii()===8)for(const[ie,C]of[...M].reverse())y.has(C.code)||E.has(C.key)||(M.delete(ie),F(16,{...C,mods:L.mods}));F(k(T),L)},B=()=>{U&&e.clearTimeout(U.timer),U=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};a(e,"keydown",T=>{if(D(T),(T.key==="Meta"||T.key==="OS")&&Ii()===8){for(const L of w.values())L.meta=!0;for(const L of A.values())L.meta=!0}else if(!E.has(T.key)&&!y.has(T.code)){const L=T.code||T.key;L&&(w.set(L,{meta:!!T.metaKey}),Gh=Gh+1&2147483647)}R(T)},!0),a(e,"keyup",T=>{I(T),R(T)},!0);const q=T=>we?.(sv,0,T?1:0),z=(T,L,ie)=>{L&&T&&A.set(T.code||T.key,{code:L,meta:!!T.metaKey}),Pe.key(L,ie|(T?.repeat?262144:0))};let W=!0,X=null;const H=(T,L,ie)=>{W=p(()=>z(T,L,ie)),X=u,W&&T.preventDefault()},j=T=>!!T?.closest?.("#a11y"),se=T=>!Ra(T)&&!j(T)&&(!!T?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T?.tagName)),ne=(T,L)=>{Pe.key(T,L),we?.(iu,T,L)},de=()=>{if(w.clear(),B(),q(!1),A.size){const T=[...A.values()];A.clear();for(const L of T)we?.(iu,L.code,0)}s(0,!0)};a(e,"keyup",T=>{if(T.key==="Meta"||T.key==="OS"){if(Ii()===8)for(const[C,re]of w)re.meta&&w.delete(C)}else{const C=T.code||T.key;C&&w.delete(C)}if(T.code==="Space"&&q(!1),T.isComposing||T.keyCode===229)return;if(T.key==="Meta"||T.key==="OS"){if(Ii()===8){const C=f(T),re=[];for(const[ce,We]of A)We.meta&&(A.delete(ce),re.push(We.code));for(const ce of re)we?.(iu,ce,C)}return}const L=T.code||T.key;if(T.key==="ContextMenu"&&W&&!se(T.target)&&T.preventDefault(),X&&(T.key==="ContextMenu"||T.key==="F10")){const C=X;X=null,e.setTimeout(()=>me(t,()=>{u===C&&(u=null)}),100)}const ie=A.get(L);ie&&(A.delete(L),we?.(iu,ie.code,f(T)))},!0),r(e,"contextmenu",T=>{if(T.defaultPrevented||se(T.target))return;const L=u;if(u=null,vt.size>(L&&vt.has(L.pid)?1:0)||(L?L.kept:j(T.target))){T.preventDefault();return}if(!L)return;const C=L.pid===null?void 0:vt.get(L.pid);if(C){vt.delete(L.pid),ki(!0),d=L.pid;try{C.el.releasePointerCapture(L.pid)}catch{}Jr(3,T,0)}de()}),r(e,"blur",()=>{u=null,de()});let ge=0,xe=!1,te=NaN,G=NaN,Y=null;const fe=T=>{const L=T.dataTransfer&&T.dataTransfer.types;return L?typeof L.contains=="function"&&!Array.isArray(L)?L.contains("Files"):Array.from(L).includes("Files"):!1},pe=T=>{T.wid=t,x.post("invar.drop",JSON.stringify(T),null)},Fe=T=>{xe=!0;const[L,ie]=H0(T);if(L===te&&ie===G)return;te=L,G=ie;const C=JSON.stringify({type:"over",x:L,y:ie,wid:t});if(Y&&ur.length>0&&ur[ur.length-1]===Y){Y[1]=C,Y[3]=nu("invar.drop")+nu(C);return}const re=ur.length;x.post("invar.drop",C,null),Y=ur.length===re+1?ur[re]:null},Ve=T=>{const L=xe;ge=0,xe=!1,te=NaN,G=NaN,Y=null,L&&T&&pe({type:"left"})};r(e,"dragenter",T=>{fe(T)&&(T.preventDefault(),ge++,Fe(T))}),r(e,"dragover",T=>{if(fe(T)){if(T.preventDefault(),T.dataTransfer)try{T.dataTransfer.dropEffect="copy"}catch{}Fe(T)}}),r(e,"dragleave",T=>{xe&&(ge=Math.max(0,ge-1),ge===0&&Ve(!0))}),r(e,"drop",T=>{if(!fe(T)){Ve(!0);return}T.preventDefault(),Ve(!1);const[L,ie]=H0(T),C=x.dropFiles(T.dataTransfer);C>0?pe({type:"drop",x:L,y:ie,pick:C,paths:[]}):pe({type:"left"})}),r(e,"blur",()=>Ve(!0)),r(e,"pagehide",()=>{w.clear(),Xh.delete(t)}),r(Be,"visibilitychange",()=>{Be.hidden&&de()});const Ce=T=>Ii()===8?T.metaKey:T.ctrlKey,Ye=(T,L)=>Ce(T)&&(b.has(L)&&!(L==="l"&&T.shiftKey)||!T.altKey&&!(T.ctrlKey&&T.metaKey)&&["+","=","-","0"].includes(L)),dt=T=>{if(Ii()!==8||!T.ctrlKey||T.metaKey)return 0;const L=/^[a-z]$/i.test(T.key)?T.key.toLowerCase():/^Key[A-Z]$/.test(T.code)?T.code.slice(3).toLowerCase():T.key;return T.altKey?{b:20,f:21}[L]||0:T.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(L)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[L]||0},be=[],N=(T,L,ie=a)=>be.push([T,L,ie]);N("keydown",T=>{if(T.isComposing||T.keyCode===229)return;const L=f(T);if(Ao&&h[T.key]){const re=h[T.key];if(re===54||re===51&&L===1){H(T,re,L);return}z(T,re,L),T.preventDefault();return}if(Ao&&(T.metaKey||T.ctrlKey||T.altKey)&&!m[T.key]){if(T.getModifierState?.("AltGraph")&&!T.metaKey)return;const ce=T.key.length===1&&T.key.charCodeAt(0)>=32&&T.key.charCodeAt(0)<127?T.key.toLowerCase():g(T.code);ce&&!Ye(T,ce)&&(z(T,1e3+ce.charCodeAt(0),L),T.preventDefault());return}if(!Ao&&Ii()===8&&T.ctrlKey&&!T.altKey&&!T.metaKey&&!T.shiftKey&&T.key.toLowerCase()==="o"){z(T,7,1),Pe.key(3,0),T.preventDefault();return}const ie=!Ao&&dt(T);if(ie){z(T,ie,T.shiftKey?1:0),T.preventDefault();return}if((T.metaKey||T.ctrlKey)&&!m[T.key]){const re=T.key.toLowerCase(),ce=Ce(T)?{a:12,c:13,x:14}[re]:void 0;ce?(z(T,ce,L),T.preventDefault()):re.length===1&&!Ye(T,re)&&(z(T,1e3+re.charCodeAt(0),L),T.preventDefault());return}if(!Ao&&T.key==="F10"&&L===1){H(T,51,L);return}const C=m[T.key];if(C===54){H(T,C,L);return}C&&(z(T,C,L),T.preventDefault())}),a(e,"keydown",T=>{const L=T===J0;if(L&&(J0=null),T.defaultPrevented&&!L||Ra(T.target)||An||T.isComposing||T.keyCode===229||T.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T.target?.tagName)||!Ao&&T.altKey&&!T.shiftKey&&!T.ctrlKey&&!T.metaKey&&T.key==="ArrowLeft"&&t2(T))return;const ie=f(T);if(!Ao&&T.key==="F10"&&ie===1){H(T,51,ie);return}const C=m[T.key];if(C===54){H(T,C,ie);return}if(C){z(T,C,ie),T.preventDefault();return}const re=T.key.length===1?T.key.toLowerCase():"";if(!re||Ye(T,re))return;T.code==="Space"&&!T.repeat&&q(!0);const ce=Ce(T)?{a:12,c:13,x:14}[re]:void 0;z(T,ce??1e3+re.charCodeAt(0),ie),T.preventDefault()}),a(e,"mouseup",T=>{T.button===3&&t2(T)}),N("input",(T,L)=>{if(T.isComposing||Qr)return;const ie=Ta,C=L.value;Ta=C;const[re,ce,We]=ST(ie,C,L.selectionStart);if(re===ce&&We===`
`){ne(7,0);return}ce>re&&Pe.text(3,"",re,ce),(ce>re||We)&&Pe.text(0,We,0,0)}),N("blur",()=>{!Dc&&An&&td()>0&&!Ra(Be.activeElement)&&(Pe.text(7,"",0,0),x.requestFrame())},r);const Q=T=>{const L=[...T.clipboardData?.files||[]],ie=_o===MT&&An&&Ra(T.target),C=L.length||ie?dR(T.clipboardData?.getData("text/html")):"";if(L.length||C){const re={files:L,html:C,text:T.clipboardData.getData("text/plain")||""};Uc=re,ne(1118,Ii()),!L.length&&Uc===re&&(Uc=null)}else{const re=T.clipboardData?.getData("text/plain")||"";if(re&&Ra(T.target))Pe.text(8,re,0,0);else if(re)return}T.preventDefault()};N("paste",Q),a(e,"paste",T=>{Ra(T.target)||Q(T)}),N("compositionstart",(T,L)=>{if(Qr=!0,Ni=!1,ni=null,L===Ze){const ie=AT(L),C=Math.max(L.scrollWidth||0,ie)+1024;L.style.left=`${Zs-ie}px`,L.style.width=`${C}px`,L.scrollLeft=0}}),N("compositionupdate",T=>{const L=T.data||"";L&&(Ni=!0),Pe.text(1,L,L.length,0)}),N("compositionend",(T,L)=>{const ie=Ni;Qr=!1,Ni=!1;const C=ni;if(ni=null,L===Ze&&(L.style.width=""),C&&(T.data||!ie)){const[re,ce,We]=C;Zs=re,z0=ce,W0=We,L.style.left=`${re}px`,L.style.top=`${ce}px`,L.style.height=`${We}px`}else L===Ze&&(L.style.left=`${Zs}px`);Ta=L.value,Pe.text(1,"",0,0),T.data&&Pe.text(0,T.data,0,0)}),Js=T=>{const L=typeof AbortController=="function"?new AbortController:null;L&&Ub.set(T,L);for(const[ie,C,re]of be)re(T,ie,ce=>C(ce,T),L?{signal:L.signal}:void 0)};for(const T of[Ze,Mr])T&&Js(T);const oe=()=>me(t,()=>{zl=!0,Ki=!1,x.requestFrame()});r(e,"resize",oe),r(e,"scroll",()=>{Ki=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{Ki=!1,x.requestFrame()}),r(e.visualViewport,"scroll",()=>{Ki=!1,x.requestFrame()}));const _e=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),Te=T=>{if(kr)try{kr.abort()}catch{}kr=typeof AbortController=="function"?new AbortController:null;const L=kr?kr.signal:void 0;if(Dr){try{Dr.disconnect()}catch{}Dr=null}if(_(T,L),t===0){const ie=$c.get(T)||T;ie.addEventListener("webglcontextlost",PT,o(void 0,L)),ie.addEventListener("webglcontextrestored",()=>me(0,UT),o(void 0,L))}else T.addEventListener("webglcontextlost",ie=>{ie.preventDefault(),me(t,Id)},o(void 0,L)),T.addEventListener("webglcontextrestored",()=>me(t,()=>{Ha(),ms(),Vt=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),Oh(),x.requestFrame()}),o(void 0,L));_e&&(Dr=new _e(oe),Dr.observe(T))};if(Ia=Te,Te(J),e.matchMedia){let T;const L=()=>{T&&T.removeEventListener("change",ie),T=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),T.addEventListener("change",ie)},ie=()=>{L(),x.requestFrame()};L()}}const FT=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];x.setCursor=e=>{Be.body.style.cursor=FT[e]||"default"},x.setSystemTip=e=>{const t=J||Be.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},x.clipboardSet=e=>x.clipboardSetThen(e),x.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},x.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const a=navigator.clipboard;if(!a)return Promise.resolve(!1);try{if(i&&a.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),a.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&a.writeText?a.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function Gb(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function Xb(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function zb(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,a=r.height;if(!(i>0&&a>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const f=new OffscreenCanvas(i,a),s=f.getContext("2d");if(!s)throw new Error("no 2d context");return s.drawImage(r,0,0),f.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=i,o.height=a;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((f,s)=>o.toBlob(u=>u?f(u):s(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}x.clipboardImageThen=e=>{const t=Gb(),r=Xb();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=zb(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Ah=0;const go=new Map;function Wb(){if(!go.size)return;const e=Array.from(go.values());go.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}x.clipboardImageBegin=e=>{if($)return 0;const t=Gb(),r=Xb();if(!t||!t.write||!r)return 0;let i,a;const o=new Promise((d,p)=>{i=d,a=p});o.catch(()=>{});const l=Ah=Ah>=1073741823?1:Ah+1,f={resolveBlob:i,rejectBlob:a,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},s=d=>{if(f.doneFired||f.cancelled||$)return;f.doneFired=!0,go.delete(l),f.blobSettled||(f.blobSettled=!0,f.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=f.onDone;f.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return f.cancelled=!0,f.blobSettled=!0,f.onDone=null,a(d),0}return go.set(l,f),Promise.resolve(u).then(()=>s(!0),()=>s(!1)),l},x.clipboardImageFinish=(e,t)=>{const r=go.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||$)){r.finishCalled=!0;try{const i=zb(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(a=>{r.cancelled||$||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(a))},a=>{r.cancelled||$||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(a))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},x.clipboardImageCancel=e=>{const t=go.get(e);t&&(go.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let yr=null,qb=[];x.textMenuOwn=e=>{qb=e?e.split(`
`).slice(0,8):[]},x.textMenu=(e,t,r,i,a,o)=>{if(!e){yr&&(yr.remove(),yr=null);return}if(!yr){yr=document.createElement("div"),yr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])yr.addEventListener(d,p=>p.stopPropagation());document.body.append(yr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),f=[[1,l?"\u526A\u5207":"Cut",()=>Pe.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Pe.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,Ii())],[8,l?"\u5168\u9009":"Select all",()=>Pe.key(12,0)],...qb.map((d,p)=>[64,d,()=>Pe.key(60+p,0)])];yr.replaceChildren();for(const[d,p,_]of f){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",h=>{h.stopPropagation(),yr&&(yr.remove(),yr=null),_(),x.requestFrame()}),yr.append(m)}const s=J.getBoundingClientRect(),u=r-48;yr.style.left=s.left+t+i/2+"px",yr.style.top=s.top+(u>=8?u:r+a+12)+"px"};const Kb=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;x.wordAt=(e,t)=>{if(!Kb)return-1;const r=Kb.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},x.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),x.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Zh&&t.splice(0,t.length-Zh)},x.benchMode=()=>Number(sd.get("bench")||0),x.exit=e=>{window.__done=e,document.title="DONE "+e},x.eventTime=()=>tf;const Mh=new Map,xo=new Map,V0=[];let Aa=0,Je=0,bo=!1,vo=!1;function Sh(e){!Pr||!Pr.u||!Pr.u.u_gamut||Pr.gamutSent!==e&&(n.uniform1f(Pr.u.u_gamut,e),Pr.gamutSent=e)}function Hb(e,t,r){let i=Je?1:0;if(e>0&&t){let a;if(r!==void 0)a=r?1:0;else if(e<=ve)a=t.gamutP3?1:0;else if(t.gamutP3!==void 0)a=t.gamutP3?1:0;else return i;a&&!Je?i|=2:!a&&Je&&(i|=4)}return i}function kT(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function Sl(){const e=Je,r=Aa===1&&kT(di||(typeof window<"u"?window:null))?1:0;if(gt()&&Ue&&Ue.ctx&&Ee&&Ee.device&&!Ee.lost){if((r?!vo:vo)||Je!==r){const i=o=>{const l={device:Ee.device,format:Ee.surfFmt,alphaMode:"premultiplied",usage:s2};return o&&(l.colorSpace=o),l};let a=!1;if(r)try{Ue.ctx.configure(i("display-p3")),a=!0}catch{try{Ue.ctx.configure(i())}catch{}}else try{Ue.ctx.configure(i())}catch{}vo=a,Je=a?1:0,Je!==e&&(Eu(),Ue.blPyCache=null,Ue.cvOk=!1,Ue.swapOk=!1,Ue.solidBundle=null,ut=!0,x.requestFrame())}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!bo:bo)||Je!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if(bo=!!(r&&i),Je=bo?1:0,Je!==e){if(ee!==0&&ae[ee]&&ae[ee].texs)for(const[a,o]of ae[ee].texs)a>br&&a<=ml&&o&&(o.gen=-1);Eu(),pr=null,at=!1,ut=!0,ht++,x.requestFrame()}}return}Je=0}function Vb(){if(!ae[0]){Sl();return}for(let e=0;e<et;e++){const t=ae[e];!t||e!==0&&(t.closed||t.closing)||me(e,Sl)}}let nf=null;function Yb(e){if(!e||e.closed||e.closing||e.p3Unsub||Aa!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,a=()=>{Aa===1&&!e.closed&&!e.closing&&me(i,Sl)};typeof r.addEventListener=="function"?(r.addEventListener("change",a),e.p3Unsub=()=>{try{r.removeEventListener("change",a)}catch{}}):typeof r.addListener=="function"&&(r.addListener(a),e.p3Unsub=()=>{try{r.removeListener(a)}catch{}})}catch{}}function jb(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function $b(){if(nf){try{nf()}catch{}nf=null}for(let e=1;e<et;e++)ae[e]&&jb(ae[e])}function DT(){if(Aa!==1){$b();return}if(!nf&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{Aa===1&&Vb()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),nf=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),nf=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<et;e++){const t=ae[e];t&&!t.closed&&!t.closing&&Yb(t)}}x.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(Aa=t,DT(),Vb(),!0)},x.surfaceGamut=()=>Je?1:0;let Lc=null,Fh=null,Y0=null;const wo=[],Eo=()=>{Lc=null},Qb=()=>{for(const e of wo)try{e()}catch{}wo.length=0,Lc=null,Fh=null,Y0=null},LT=e=>{if(Y0===e)return wo.length>0;if(Qb(),Y0=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",Eo,{passive:!0}),wo.push(()=>{try{window.removeEventListener("resize",Eo)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",Eo,{passive:!0}),wo.push(()=>{try{t.removeEventListener("resize",Eo)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(Eo);t.observe(e,{attributes:!0}),wo.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",Eo),wo.push(()=>{try{document.fonts.removeEventListener("loadingdone",Eo)}catch{}})),wo.length>0},Jb=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Mh.get(e);if(!t&&(t=matchMedia(e),Mh.set(e,t),t)){const r=i=>{xo.set(e,!!(i&&"matches"in i?i.matches:t.matches)),Eo(),x.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),xo.set(e,!!t.matches),V0.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),xo.set(e,!!t.matches),V0.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var Zb=()=>{for(const e of V0)e();V0.length=0,Mh.clear(),xo.clear(),Qb(),$b(),Aa=0,Je=0,bo=!1,vo=!1};if(x.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(Lc!==null&&Y0===e&&Fh===t)return Lc;const r=LT(e);let i=1;try{const a=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(a)&&a>4&&a<128&&(i=a/16)}catch{}return r&&(Lc=i,Fh=t),i},x.mediaMatches=e=>{if(xo.has(e))return xo.get(e);const t=Jb(e);return xo.has(e)?xo.get(e):!!(t&&t.matches)},x.reduceTransparency=()=>x.mediaMatches("(prefers-reduced-transparency: reduce)"),x.increaseContrast=()=>x.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])Jb(e);x.gpuMs=()=>-1,x.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let kh=null,e2=!1;x.setBack=e=>{kh=e},x.backEnabled=e=>{e2=e};const t2=e=>!kh||!e2?!1:(e.preventDefault(),kh(2,0,1,0),!0);let af=null,of=!1;const PT=e=>{e.preventDefault(),Bu(!0),Fs(),io.clear(),me(0,Id),af&&requestAnimationFrame(()=>af.restoreContext())},UT=()=>{if(_t=1,It=[[0,0]],Ha(),Bt)for(let e=0;e<et;e++){const t=ae[e];e===ee||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=Of(t.gl,1,Ae),t.cvOk=!1,t.blPyCache=null)}ms(),Fs(),d1(),io.clear();for(const e of Hn.values())e.prog=null;ac=null,Vn=null,Ts=null,Rs=null,As=null,Ms=null,At=null,Vt=-1,Yr();for(const e of mt.values())e.tex=null,e.uploadedGen=0,Rc(e)||gl(e);for(const[e,t]of lt)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),jl.delete(nt+":"+e),To(e),t.pdf?Wm(e,t):T0(e,t.bytes||t.blob,t.maxPx));af=null,of=!0,we&&we(Dd,0,0),x.requestFrame()};x.drive=e=>ot.drive(e);const CT=4*1024*1024;let O=null,V=0,Dh=42;const Br=new Map;let r2=1;const n2=typeof TextDecoder<"u"?new TextDecoder:null,j0=e=>{if(n2)return n2.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let Fl=null;function NT(){if(O)return Promise.resolve(O);if(Fl)return Fl;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Nc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),Fl=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const a=new Uint8Array(i,0,4);return a[0]!==0||a[1]!==97||a[2]!==115||a[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const a=i.instance.exports,o=a.ghostty_alloc(0,4096);if(!o)return null;O=a,V=o;try{const l=a.ghostty_type_json(),f=new Uint8Array(a.memory.buffer);let s=l;for(;f[s]!==0;)s++;const d=JSON.parse(j0(f.subarray(l,s)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Dh=d)}catch{}return O}).then(i=>(i||(Fl=null),i)).catch(()=>(Fl=null,null)),Fl}catch{return Fl=null,Promise.resolve(null)}}function i2(e){const t=new DataView(O.memory.buffer),r=new Uint8Array(O.memory.buffer),i=V+440,a=l=>(t.setUint16(i,l,!0),r[i+2]=0,O.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let o=0;return a(1)&&(o|=1),a(2004)&&(o|=2),r[V]=0,O.ghostty_terminal_get(e.term,11,V)===0&&r[V]!==0&&(o|=4),t.setInt32(V,0,!0),O.ghostty_terminal_get(e.term,6,V)===0&&t.getInt32(V,!0)===1&&(o|=8),a(1007)&&(o|=16),a(1004)&&(o|=32),O.ghostty_terminal_get(e.term,31,V+112)===0&&(o|=64),r[V]=1,(O.ghostty_terminal_get(e.term,32,V)!==0||r[V]!==0)&&(o|=128),o}function a2(e,t){if(!O)return null;const r=e>0?e:1,i=t>0?t:1;if(O.ghostty_terminal_new(0,V,r,i)!==0)return null;const a=new DataView(O.memory.buffer).getUint32(V,!0);if(O.ghostty_render_state_new(0,V)!==0)return O.ghostty_terminal_free(a),null;const o=new DataView(O.memory.buffer).getUint32(V,!0);if(O.ghostty_render_state_row_iterator_new(0,V)!==0)return O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const l=new DataView(O.memory.buffer).getUint32(V,!0);if(O.ghostty_render_state_row_cells_new(0,V)!==0)return O.ghostty_render_state_row_iterator_free(l),O.ghostty_render_state_free(o),O.ghostty_terminal_free(a),null;const f=new DataView(O.memory.buffer).getUint32(V,!0);new DataView(O.memory.buffer).setUint32(V,CT,!0),O.ghostty_terminal_set(a,28,V);let s=0,u=0;return O.ghostty_mouse_encoder_new(0,V)===0&&(s=new DataView(O.memory.buffer).getUint32(V,!0),new Uint8Array(O.memory.buffer)[V]=1,O.ghostty_mouse_encoder_set(s,5,V)),O.ghostty_mouse_event_new(0,V)===0&&(u=new DataView(O.memory.buffer).getUint32(V,!0)),{term:a,render:o,rowIt:l,cells:f,mouse:s,mouseEv:u}}function o2(e,t){const r=t.length;if(r<=2816)new Uint8Array(O.memory.buffer).set(t,V+1280),O.ghostty_terminal_vt_write(e.term,V+1280,r);else{const i=O.ghostty_alloc(0,r);if(!i)return;new Uint8Array(O.memory.buffer).set(t,i),O.ghostty_terminal_vt_write(e.term,i,r),O.ghostty_free(0,i,r)}e.mouseSynced=!1}x.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!O){const l=r2++,f={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return Br.set(l,f),NT().then(s=>{const u=Br.get(l);if(!u||!u.pending)return;const d=s?a2(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,x.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let _=0;_<p.length;_++){const m=p[_];m.op==="write"?o2(u,m.data):m.op==="resize"?(O.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&l2(u,m.kind,m.value)}x.requestFrame()}),l}const a=a2(r,i);if(!a)return 0;const o=r2++;return Br.set(o,{...a,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},x.termWrite=(e,t)=>{const r=Br.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}O&&o2(r,t)}},x.termResize=(e,t,r,i,a)=>{const o=Br.get(e);if(!o||o.closed)return;const l=t>0?t:1,f=r>0?r:1,s=i>0?i:8,u=a>0?a:16;if(o.pending){o.cols=l,o.rows=f,o.pendingOps.push({op:"resize",cols:l,rows:f,cw:s,ch:u});return}O&&(O.ghostty_terminal_resize(o.term,l,f,s,u),o.mouseSynced=!1)},x.termModes=e=>{const t=Br.get(e);return t&&t.closed?-1:t&&!t.pending&&O?i2(t):0},x.termFrame=(e,t)=>{const r=Br.get(e);if(!r||r.pending||r.closed||!O||O.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);t&1&&(i.setInt32(V,2,!0),O.ghostty_render_state_set(r.render,1,V)),O.ghostty_render_state_get(r.render,1,V);const o=i.getUint16(V,!0);O.ghostty_render_state_get(r.render,2,V);const l=i.getUint16(V,!0);O.ghostty_render_state_get(r.render,3,V);const f=i.getInt32(V,!0);a[V]=0,O.ghostty_render_state_get(r.render,11,V);const s=a[V]!==0;a[V]=0,O.ghostty_render_state_get(r.render,14,V);const u=a[V]!==0;a[V]=0,O.ghostty_render_state_get(r.render,12,V);const d=a[V]!==0;i.setInt32(V,1,!0),O.ghostty_render_state_get(r.render,10,V);const p=i.getInt32(V,!0);let _=0,m=0,h=!1;u&&(O.ghostty_render_state_get(r.render,15,V),_=i.getUint16(V,!0),O.ghostty_render_state_get(r.render,16,V),m=i.getUint16(V,!0),a[V]=0,O.ghostty_render_state_get(r.render,17,V),h=a[V]!==0);const g=O.ghostty_terminal_get(r.term,18,V)===0,b=g?a[V]:0,v=g?a[V+1]:0,E=g?a[V+2]:0,y=O.ghostty_terminal_get(r.term,19,V)===0,w=y?a[V]:0,A=y?a[V+1]:0,R=y?a[V+2]:0,M=O.ghostty_terminal_get(r.term,20,V)===0,F=M?a[V]:0,S=M?a[V+1]:0,k=M?a[V+2]:0;let U=0;s&&u&&(U|=1),d&&(U|=2),h&&(U|=4),M&&(U|=8),g&&(U|=16),y&&(U|=32);const K=i2(r);i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const D=V+16;i.setBigUint64(D,0n,!0),i.setBigUint64(D+8,0n,!0),i.setBigUint64(D+16,0n,!0),O.ghostty_terminal_get(r.term,9,D);const I=Number(i.getBigUint64(D,!0)&0xffffffffn)>>>0,B=Number(i.getBigUint64(D+8,!0)&0xffffffffn)>>>0,q=Number(i.getBigUint64(D+16,!0)&0xffffffffn)>>>0;let z=r.buf,W=0;const X=Fe=>{if(W+Fe<=z.length)return;let Ve=z.length*2;for(;Ve<W+Fe;)Ve*=2;const Ce=new Uint8Array(Ve);Ce.set(z.subarray(0,W)),z=r.buf=Ce},H=Fe=>{X(1),z[W++]=Fe&255},j=Fe=>{X(2),z[W++]=Fe&255,z[W++]=Fe>>>8&255},se=Fe=>{X(4),z[W++]=Fe&255,z[W++]=Fe>>>8&255,z[W++]=Fe>>>16&255,z[W++]=Fe>>>24&255};H(1),H(f===2?2:f===1?1:0),j(o),j(l),j(_),j(m),H(p>=0&&p<=3?p:1),H(U),j(K),H(b),H(v),H(E),H(w),H(A),H(R),H(F),H(S),H(k),H(0),se(I),se(B),se(q);const ne=W;j(0),se(0);let de=0,ge=!1;const xe=V+512,te=V+256,G=V+160,Y=V+176,fe=V+192,pe=BigInt(Dh);if(f!==0&&(i.setUint32(V,r.rowIt,!0),O.ghostty_render_state_get(r.render,4,V)===0))for(;O.ghostty_render_state_row_iterator_next_dirty(r.rowIt,V);){i=new DataView(O.memory.buffer),a=new Uint8Array(O.memory.buffer);const Fe=i.getUint16(V,!0);i.setUint32(te,8,!0);let Ve=65535,Ce=65535;O.ghostty_render_state_row_get(r.rowIt,4,te)===0&&(Ve=i.getUint16(te+4,!0),Ce=i.getUint16(te+6,!0)),j(Fe),j(Ve),j(Ce);const Ye=W;j(0);let dt=0;if(i.setUint32(V,r.cells,!0),O.ghostty_render_state_row_get(r.rowIt,3,V)===0){let be=0;for(;O.ghostty_render_state_row_cells_next(r.cells);){const N=be++;let Q=0;if(O.ghostty_render_state_row_cells_get(r.cells,1,V)===0){const li=i.getBigUint64(V,!0);Q=Number(li>>pe&3n)}if(Q===2||Q===3)continue;i.setUint32(Y,fe,!0),i.setUint32(Y+4,64,!0),i.setUint32(Y+8,0,!0);let oe=O.ghostty_render_state_row_cells_get(r.cells,9,Y)===0?i.getUint32(Y+8,!0):0;oe===1&&a[fe]===32&&(oe=0),oe>64&&(oe=64),a.fill(0,G,G+16),O.ghostty_render_state_row_cells_get(r.cells,2,G);const _e=i.getUint16(G+12,!0)&2047,Te=O.ghostty_render_state_row_cells_get(r.cells,6,V)===0,T=Te?a[V]:0,L=Te?a[V+1]:0,ie=Te?a[V+2]:0,C=O.ghostty_render_state_row_cells_get(r.cells,5,V)===0,re=C?a[V]:0,ce=C?a[V+1]:0,We=C?a[V+2]:0;let Sn=!1,Zr=0,oi=0,Rr=0;const en=a[G+8];if(en===2)Zr=a[G+9],oi=a[G+10],Rr=a[G+11],Sn=!0;else if(en===1&&(ge||(ge=O.ghostty_render_state_get(r.render,9,xe)===0),ge)){const li=a[G+9]*3;Zr=a[xe+li],oi=a[xe+li+1],Rr=a[xe+li+2],Sn=!0}if(oe===0&&!C&&(_e&2e3)===0)continue;let Ct=_e;Te&&(Ct|=2048),C&&(Ct|=4096),Sn&&(Ct|=8192),j(N),H(Q===1?2:1),H(oe),j(Ct),Te&&(H(T),H(L),H(ie)),C&&(H(re),H(ce),H(We)),Sn&&(H(Zr),H(oi),H(Rr)),oe>0&&(X(oe),z.set(a.subarray(fe,fe+oe),W),W+=oe),dt++}}z[Ye]=dt&255,z[Ye+1]=dt>>>8&255,de++}return O.ghostty_render_state_clean(r.render),z[ne]=de&255,z[ne+1]=de>>>8&255,z.slice(0,W)};function l2(e,t,r){const i=V+88,a=new DataView(O.memory.buffer);if(new Uint8Array(O.memory.buffer).fill(0,i,i+24),t===0)a.setInt32(i,2,!0),a.setInt32(i+8,r|0,!0);else if(t===1)a.setInt32(i,0,!0);else if(t===2)a.setInt32(i,1,!0);else if(t===3)a.setInt32(i,3,!0),a.setUint32(i+8,r>0?r>>>0:0,!0);else return;O.ghostty_terminal_scroll_viewport(e.term,i)}x.termScroll=(e,t,r)=>{const i=Br.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}O&&l2(i,t,r)}},x.termSelect=(e,t,r,i,a,o)=>{const l=Br.get(e);if(!l||l.pending||l.closed||!O)return 0;const f=V+112;if(t===0)return l.dragActive=!1,O.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(O.memory.buffer).fill(0,f,f+20),O.ghostty_terminal_select_all(l.term,f)===0&&O.ghostty_terminal_set(l.term,22,f)===0?1:0;const s=new DataView(O.memory.buffer),u=new Uint8Array(O.memory.buffer);O.ghostty_terminal_get(l.term,1,V);const d=Math.max(1,s.getUint16(V,!0));O.ghostty_terminal_get(l.term,2,V);const p=Math.max(1,s.getUint16(V,!0)),_=(w,A)=>w<=0?0:w>=A?A-1:w|0,m=_(r,d),h=_(i,p),g=_(a,d),b=_(o,p),v=V+40,E=V+64,y=V+136;if(u.fill(0,v,v+48),s.setInt32(v,1,!0),s.setUint16(v+8,m,!0),s.setUint32(v+12,h,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,y,y+24),O.ghostty_terminal_grid_ref(l.term,v,y+4)!==0?0:(s.setUint32(y,t===2?20:24,!0),u.fill(0,f,f+20),(t===2?O.ghostty_terminal_select_word(l.term,y,f):O.ghostty_terminal_select_line(l.term,y,f))===0&&O.ghostty_terminal_set(l.term,22,f)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const w=V+16;s.setBigUint64(w+8,0n,!0),O.ghostty_terminal_get(l.term,9,w);const A=Number(s.getBigUint64(w+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+h,l.dragActive=!0}return u.fill(0,v,v+48),s.setInt32(v,2,!0),s.setUint16(v+8,l.dragScreenX0,!0),s.setUint32(v+12,l.dragScreenY0>>>0,!0),s.setInt32(E,1,!0),s.setUint16(E+8,g,!0),s.setUint32(E+12,b,!0),u.fill(0,f,f+20),O.ghostty_terminal_grid_ref(l.term,v,f)!==0||O.ghostty_terminal_grid_ref(l.term,E,f+8)!==0?0:O.ghostty_terminal_set(l.term,22,f)===0?1:0}return 0};function IT(e,t){if(O.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);if(r.setUint32(V,e.rowIt,!0),O.ghostty_render_state_get(e.render,4,V)!==0)return"";const a=V+256,o=V+176,l=V+192,f=BigInt(Dh),s=[];for(;O.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(O.memory.buffer),i=new Uint8Array(O.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(a,8,!0),O.ghostty_render_state_row_get(e.rowIt,4,a)!==0)continue;u=r.getUint16(a+4,!0),d=r.getUint16(a+6,!0)}if(r.setUint32(V,e.cells,!0),O.ghostty_render_state_row_get(e.rowIt,3,V)!==0)continue;let p=0,_="";for(;O.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(O.ghostty_render_state_row_cells_get(e.cells,1,V)===0){const g=Number(r.getBigUint64(V,!0)>>f&3n);if(g===2||g===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const h=O.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;_+=h>0?j0(i.subarray(l,l+Math.min(h,64))):" "}s.push(_.replace(/ +$/,""))}for(;!t&&s.length>0&&s[s.length-1]==="";)s.pop();return s.join(`
`)}x.termText=(e,t)=>{const r=Br.get(e);if(!r||r.pending||r.closed||!O)return"";const i=V+112;if(t!==0&&O.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&O.ghostty_formatter_terminal_new&&O.ghostty_formatter_terminal_new(0,V,r.term)===0){let a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const l=a.getUint32(V,!0);o[V]=1,O.ghostty_formatter_set(l,3,V),O.ghostty_formatter_set(l,2,V),O.ghostty_formatter_set(l,4,i);let f="";if(O.ghostty_formatter_format_alloc(l,0,V,V+4)===0){a=new DataView(O.memory.buffer),o=new Uint8Array(O.memory.buffer);const s=a.getUint32(V,!0),u=a.getUint32(V+4,!0);s&&u&&(f=j0(o.subarray(s,s+u))),O.ghostty_free(0,s,u)}return O.ghostty_formatter_free(l),f}return IT(r,t!==0)},x.termMouse=(e,t,r,i,a,o,l,f,s,u)=>{const d=Br.get(e);if(!d||d.pending||d.closed||!O||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(O.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(O.memory.buffer),_=new Uint8Array(O.memory.buffer);_[V]=d.mouseButtons!==0?1:0,O.ghostty_mouse_encoder_set(d.mouse,4,V);const m=V+264;_.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,f>0?f:1,!0),p.setUint32(m+12,s>0?s:1,!0),p.setUint32(m+16,u>0?u:1,!0),O.ghostty_mouse_encoder_set(d.mouse,3,m),O.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?O.ghostty_mouse_event_set_button(d.mouseEv,r):O.ghostty_mouse_event_clear_button(d.mouseEv),O.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const h=V+432;p.setFloat32(h,a<0?0:a,!0),p.setFloat32(h+4,o<0?0:o,!0),O.ghostty_mouse_event_set_position(d.mouseEv,h);const g=V+304;if(p.setUint32(V,0,!0),O.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,g,128,V)!==0)return new Uint8Array(0);const b=new DataView(O.memory.buffer).getUint32(V,!0);return b?new Uint8Array(O.memory.buffer).slice(g,g+b):new Uint8Array(0)},x.termClose=e=>{const t=Br.get(e);t&&(Br.delete(e),!(t.pending||t.closed||!O)&&(t.mouseEv&&O.ghostty_mouse_event_free(t.mouseEv),t.mouse&&O.ghostty_mouse_encoder_free(t.mouse),O.ghostty_render_state_row_cells_free(t.cells),O.ghostty_render_state_row_iterator_free(t.rowIt),O.ghostty_render_state_free(t.render),O.ghostty_terminal_free(t.term),Br.delete(e)))};const BT=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,OT=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,GT=typeof GPUTextureUsage<"u"?GPUTextureUsage.TEXTURE_BINDING:4,s2=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Lh=4;function Tr(e){if(e){Ee&&Ee.cancelPendingMipmap&&Ee.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const f2=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let $e=null,Pc=null,Ph=null,Ma=null;function $t(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function XT(e){if($e)return $e;if(typeof e!="function")return null;let t=null;try{t=e(HT())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<f2.length;r++)if(typeof t[f2[r]]!="function")return null;return $e=t,$e}function c2(e,t){typeof t=="function"&&(bt||$||Z==="webgl2"||Z==="none"||Gr&&Gr.settled||(Ph=e,Pc=t,Gr&&!Gr.settled&&typeof Gr.onCompanion=="function"&&Gr.onCompanion(e===Lh?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(x._registerWebGPUFactory=(e,t)=>{c2(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&c2(e.abi,e.factory)}function zT(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(Nc&&typeof URL=="function")try{const i=e?new URL(Nc,e):new URL(Nc),a=new URL("./host_webgpu.js",i);return i.search&&(a.search=i.search),a.href}catch{}return"./host_webgpu.js"}function u2(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,a=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&a>=64&&o>=262144}function Uh(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Jt=Math.max(0,Jt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Jt+t<=U2?(Jt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!bt&&!$&&Z==="webgpu"?(me(0,()=>ii("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function lf(){if(Ma){const t=Ma;Ma=null,t({cancelled:!0})}if(!Gr)return;const e=Gr;if(Gr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,$t(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const WT=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function $0(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function qT(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&WT.test(r[i]))return!0}return!1}function d2(){if(Gr||bt||$||!Wc())return Gr;const e=$0();if(!e)return null;const t=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const a={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};a.promise=new Promise(u=>{i=u}),a.settle=u=>{if(a.settled){u&&u.device&&$t(u.device);return}if(a.settled=!0,a.onCompanion=null,a.timer&&(clearTimeout(a.timer),a.timer=0),a.script&&(a.script.onload=null,a.script.onerror=null,a.script=null),!u||!u.ok){if(a.device){const d=a.device;a.device=null,$t(d)}u&&u.device&&$t(u.device)}i(u)},a.promise.catch(()=>{}),Gr=a;let o=null,l=null,f=!1;const s=()=>{if(f||a.settled||a.cancelled||$||!o||!l)return;f=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{a.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(a.settled||a.cancelled||$)){if(!d||!d.ok){a.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}a.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{a.settled||a.cancelled||$||a.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(a.onCompanion=u=>{if(a.settled||a.cancelled||$)return;if(!u||!u.ok||typeof u.factory!="function"){a.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=XT(u.factory);if(!d){a.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,s()},a.timer=setTimeout(()=>{a.timedOut=!0,a.timer=0,a.settle({ok:!1,reason:"wgpu-timeout"})},r),Pc)a.onCompanion(Ph===Lh?{ok:!0,factory:Pc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")a.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=zT();if(!u)a.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");a.script=d,d.async=!0,d.src=u,d.onload=()=>{a.settled||a.cancelled||$||(Pc?a.onCompanion(Ph===Lh?{ok:!0,factory:Pc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):a.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{a.settled||a.cancelled||$||a.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?a.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{a.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!a.settled&&!a.cancelled&&!$&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||$)return;if(!u)try{u=await e.requestAdapter({})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||$)return;if(!u){a.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=vd();if((!d||d==="auto")&&qT(u)){a.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!u2(u.limits)){a.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];u.features&&typeof u.features.has=="function"&&u.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await u.requestDevice({requiredFeatures:m}):await u.requestDevice()}catch{a.settle({ok:!1,reason:"wgpu-device-error"});return}if(a.settled||a.cancelled||$){$t(p);return}if(!p){a.settle({ok:!1,reason:"wgpu-no-device"});return}if(a.device=p,cw(p),p.limits&&!u2(p.limits)){a.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const h=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";x.log("invar webgpu uncapturederror: "+h)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:_},s()}catch{a.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{a.settle({ok:!1,reason:"wgpu-probe-error"})}),a}function KT(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const a=i.getContext("2d");if(!a)return null;a.drawImage(e,0,0);const l=a.getImageData(0,0,t,r).data,f=new Uint8Array(t*r*4);for(let s=0;s<f.length;s+=4){const u=l[s+3];u===255?(f[s]=l[s],f[s+1]=l[s+1],f[s+2]=l[s+2],f[s+3]=255):u===0?(f[s]=0,f[s+1]=0,f[s+2]=0,f[s+3]=0):(f[s]=(l[s]*u+127)/255|0,f[s+1]=(l[s+1]*u+127)/255|0,f[s+2]=(l[s+2]*u+127)/255|0,f[s+3]=u)}return f}catch{return null}}function HT(){return{AD_MAX:Tt,AD_PEAK_W:vu,ATLAS:4096,get atlasSide(){return Ae},atlasSideInitial:od,atlasSideFallback:ld,setAtlasSide(e){Ae=e},BLUR_LAYERS:xu,FRAME_SNAP_ID_MAX:l1,FRAME_SNAP_ID_MIN:Bp,GLASS_SLOTS:rn,H:x,INST:P,LAYER_TEX:ve,LAYER_DEPTH_TEX:Rt,GPU3D_TEX_BASE:eo,GPU3D_TEX_MAX_ID:Uu,GPU3D_CAP_SUPPORTED:e1,GPU3D_CAP_MSAA_4X:Pp,GPU3D_CAP_FLOAT_TARGETS:Up,GPU3D_CAP_FLOAT_MSAA:Cp,GPU3D_CAP_DEPTH_SAMPLE:Np,GPU3D_CAP_DEPTH_RESOLVE_4X:t1,GPU3D_TARGET_FLOAT16:r1,GPU3D_TARGET_DEPTH:n1,GPU3D_TARGET_MSAA_4X:i1,GPU3D_TARGET_MIPMAPS:a1,GPU3D_PASS_WAITS:Cu,GPU3D_MAX_BATCH_BYTES:Ip,parseGpu3dPipelineDesc:Qp,parseGpu3dBatchFrame:v1,parseGpu3dPass:w1,gpu3dTexFormatInfo:Jp,gpu3dValidateTexArgs:E1,gpu3dBuildMipChain:T1,gpu3dFailed:ME,layerLost:V1,MB_BLUR_2D_PX:hg,MB_BLUR_2D_SG:cp,MB_BLUR_7X7_SG:up,MB_WINS:et,MB_X4_SG:Hf,STREAM_TEX:br,VEIL_MAX:xi,VEIL_SETTLE_SEC:gg,VEIL_TAU:_g,adAdvanceCurMask:vg,adCollectAndMatch:bg,adFillUniforms:mp,adFinalizeFrame:gp,adNextDt:hp,bandOut:sa,bareTextBox:Cl,blur2dLooks:Ig,blurDownsamplePlan:Ql,blurParams:Wf,boxHits:tl,captureKeys:_r,closeGlassParts:Ap,computeDonorPlan:Lu,customShaders:Hn,cut:le,damageBounds:bs,damageHits:tc,damagePinnedSlots:rl,destroyDeviceOnce:$t,donorEligTids:la,fallbackToWebGL2:ii,finishPresent:d0,frameBoxes:ec,frameIndex:xs,freeVideoPicture:Ns,gadBox:wi,ggb:qf,glassIdleTick:yu,gmap:Ot,grabLevels:Mp,grabOf:el,grabSame:zg,blurLayerBounds:Fu,blurBitsShiftEq:lg,grabShiftSame:Wg,grad:sp,gshape:lp,guvc:xt,images:lt,inWin:me,invalidateWgpuSurfaces:wp,isRedundantClearRect:Lp,isSimpleRect:ic,isWgpuActive:gt,applyCurrentWinColorGamut:Sl,colorGamutRequested:()=>Aa===1,surfaceGamutP3:()=>Je===1,layers:Ge,liquidKindFor:cu,mbBands:Zg,meshExactInt:ro,mipCount:Wo,outsideCut:kp,plainBlurBits:og,plainClip:If,progLevelPx:Vd,rememberCapture:rc,resetsGlassBinding:Tp,rtH:Cn,rtScale:ui,rtW:Un,shiftStretched:Su,shotAt:ct,slotGone:Sa,slotsForget:Ro,slotsInvalidate:Eu,slotsInvalidateLayer:hn,streams:mt,rideNext:Dg,rideShown:Ug,takeParts:Fg,texSourceOf:to,underSame:Hg,underShiftSame:qg,underTake:Sp,veilAssign:pp,views:Se,webglBackend:Au,webglGlassLightAngle:Tg,webglRenderDirty:Rg,webglRenderScrollShift:Ag,wins:ae,withVideoPictures:Dx,writeRefFrameDataUrl:Lm,get activeBackendKind(){return Z},set activeBackendKind(e){Z=e},get adCurDt(){return as},set adCurDt(e){as=e},get adCurMask(){return mn},set adCurMask(e){mn=e},get adFrameSerial(){return dn},set adFrameSerial(e){dn=e},get adMode(){return mr},set adMode(e){mr=e},get adSameAgain(){return ls},set adSameAgain(e){ls=e},get adSettling(){return oa},set adSettling(e){oa=e},get adSlots(){return He},set adSlots(e){He=e},get adStreamsSeen(){return os},set adStreamsSeen(e){os=e},get adToldSame(){return ss},set adToldSame(e){ss=e},get atlasPagesN(){return _t},set atlasPagesN(e){_t=e},get canvas(){return J},set canvas(e){J=e},get cb(){return Pe},set cb(e){Pe=e},get contextAnew(){return of},set contextAnew(e){of=e},get cssH(){return Wt},set cssH(e){Wt=e},get cssW(){return fr},set cssW(e){fr=e},get curH(){return zr},set curH(e){zr=e},get curScale(){return Pn},set curScale(e){Pn=e},get curW(){return Xr},set curW(e){Xr=e},get cutOn(){return Xe},set cutOn(e){Xe=e},get deviceGen(){return Dt},set deviceGen(e){Dt=e},get dirty(){return Kt},set dirty(e){Kt=e},get dirtyTold(){return rr},set dirtyTold(e){rr=e},get dirtyWhole(){return ut},set dirtyWhole(e){ut=e},get donorOfBuf(){return Kn},set donorOfBuf(e){Kn=e},get donorPlanReady(){return ws},set donorPlanReady(e){ws=e},get dpr(){return he},set dpr(e){e!==he&&ho(),he=e},get drewMissing(){return hr},set drewMissing(e){hr=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return qr},set f32Gen(e){qr=e},get fallbackLocked(){return bt},set fallbackLocked(e){bt=e},get fastRectOn(){return nc},set fastRectOn(e){nc=e},get firstFrameSubmitted(){return jh},set firstFrameSubmitted(e){jh=e},get gadN(){return ds},set gadN(e){ds=e},get glassDrawn(){return Za},set glassDrawn(e){Za=e},get glassLightAngle(){return nr},set glassLightAngle(e){nr=e},get glassSlotsClock(){return rs},set glassSlotsClock(e){rs=e},get gn(){return Kf},set gn(e){Kf=e},get gthrough(){return gi},set gthrough(e){gi=e},get lastB(){return us},set lastB(e){us=e},get lastG(){return cs},set lastG(e){cs=e},get lastKept(){return pn},set lastKept(e){pn=e},get lastN(){return Ja},set lastN(e){Ja=e},get lastR(){return fs},set lastR(e){fs=e},get missing(){return Wn},set missing(e){Wn=e},get refFrameName(){return Rn},set refFrameName(e){Rn=e},get renderBackend(){return ot},set renderBackend(e){ot=e},get rendering(){return Ei},set rendering(e){Ei=e},get shiftCh(){return _s},set shiftCh(e){_s=e},get shiftCw(){return hs},set shiftCw(e){hs=e},get shiftCx(){return jo},set shiftCx(e){jo=e},get shiftCy(){return $o},set shiftCy(e){$o=e},get shiftDxPx(){return Qo},set shiftDxPx(e){Qo=e},get shiftDyPx(){return Jo},set shiftDyPx(e){Jo=e},get shiftHas(){return Cr},set shiftHas(e){Cr=e},get stopped(){return $},set stopped(e){$=e},get streamShows(){return ga},set streamShows(e){ga=e},get stripsOn(){return Pu},set stripsOn(e){Pu=e},get underIdx(){return cn},set underIdx(e){cn=e},get underNowN(){return ea},set underNowN(e){ea=e},get underPicked(){return ta},set underPicked(e){ta=e},get underRows(){return Pt},set underRows(e){Pt=e},get underRowsN(){return ns},set underRowsN(e){ns=e},get veil(){return ue},set veil(e){ue=e},get videoPending(){return g0},set videoPending(e){g0=e},get wgpuFramePipelinesPending(){return Gc},set wgpuFramePipelinesPending(e){Gc=e},get wgpuLayerGen(){return $h},set wgpuLayerGen(e){$h=e},get wgpuPipelinesPending(){return gd},set wgpuPipelinesPending(e){gd=e},get wgpuState(){return Ee},set wgpuState(e){Ee=e},get wgpuWin(){return Ue},set wgpuWin(e){Ue=e},get winActive(){return ee},set winActive(e){ee=e}}}function VT(e){$e&&$e.destroyWgpuWin(e)}function Q0(){$e?$e.destroyWgpuDevice():(gd=0,Gc=0)}function p2(e,t,r){return $e?$e.wgpuUploadRgbaTexture(e,t,r):null}function YT(e){return $e?$e.wgpuUploadBitmapTexture(e):null}function m2(e,t=null){return $e?$e.wgpuUploadStream(e,t):!1}function jT(e,t,r){return $e?$e.wgpuPutGlyph(e,t,r):!1}function $T(e,t,r,i,a){return $e?$e.wgpuAtlasPut(e,t,r,i,a):!1}function QT(e){return $e?$e.wgpuAtlasResizePages(e):!1}function JT(e,t,r,i,a,o){return $e?$e.wgpuLayerRender(e,t,r,i,a,o):0}function h2(e){return $e?$e.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function ZT(e){return $e?$e.wgpuSetupPopupWindow(e):!1}function Ch(e,t){const i=(t||Be||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const a of[...e.attributes])a&&a.name&&a.name!=="style"&&a.name!=="id"&&a.name!=="class"&&i.setAttribute(a.name,a.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function eR(){if(mi&&(Ad(mi),mi=0),pi=!1,$l(),Uf(),Qa){try{cancelAnimationFrame(Qa)}catch{}Qa=0}for(let e=1;e<et;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,lu(t.prewarmTimer,t.prewarmIsIdle),fu(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function _2(e,t,r=!1,i=ee){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(vt&&vt.size>0){const a=[...vt.entries()];vt.clear(),Wr.clear();const o=[];for(const[l,f]of a){if(f&&f.el&&typeof f.el.releasePointerCapture=="function")try{f.el.releasePointerCapture(l)}catch{}f&&f.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Pe&&typeof Pe.pointer=="function"){const l=i>0?ae[i]:null,f=()=>{if(!($||!Pe||typeof Pe.pointer!="function"))for(let s=0;s<o.length&&!($||!Pe||typeof Pe.pointer!="function"||i>0&&(ae[i]!==l||!l||l.closed||l.closing));s++){const[u,d]=o[s];try{Pe.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{$||i>0&&(ae[i]!==l||!l||l.closed||l.closing)||me(i,f)}):f()}}}function tR(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;Mt(e);const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||yc(e)?(e.deleteTexture(a),null):a):null}function ii(e,t,r=!1){if(bt||$)return!1;const i=Z==="webgpu",a=!!(r||hi);bt=!0,Dt++,lf(),Bu(!0,a),eR(),Q0();const o=J;if(t&&o){if(_2(o,Be,a,0),kr){try{kr.abort()}catch{}kr=null}if(Dr){try{Dr.disconnect()}catch{}Dr=null}J=Ch(o,Be),ae[0]&&(ae[0].canvas=J)}yf=!1,_d=!1,ot=Au,i&&(_t=1,It=[[0,0]]),vf||(Ae=4096);try{Ha()}catch(l){return n=null,Z="none",Ne=e+"+webgl2-failed",Ba("none",Ne),x.stop(),Oa("invar:fatal",{backend:"none",reason:Ne,error:l}),!1}if(Z="webgl2",Ne=e,Ba("webgl2",e),Sl(),(t||$c.get(J)!==J)&&typeof Ia=="function"&&Ia(J),i){ms(),Fs(),d1(),io.clear();for(const f of Hn.values())f.prog=null,f.wgpu=null;ac=null,Vn=null,Ts=null,Rs=null,As=null,Ms=null,At=null,Vt=-1,Yr();for(const f of mt.values())f.tex=null,f.wgpuTex=null,f.wgpuView=null,f.uploadedGen=0,Rc(f)||gl(f);const l=Ec(n);for(const[f,s]of lt)if(!(s.state!==1&&!s.lostRecoverable&&!(s.state===0&&(s.bytes||s.blob||s.pdf)))){if(s.state===1&&s.cpuPixels&&s.w>0&&s.h>0&&s.w<=l&&s.h<=l&&s.cpuPixels.byteLength>=s.w*s.h*4){const u=tR(n,s.w,s.h,s.cpuPixels);if(u){s.cpuPixelsOwned&&(Jt=Math.max(0,Jt-s.cpuPixels.byteLength)),Object.assign(s,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:Wo(s.w,s.h),gamutP3:0,lostRecoverable:!1});continue}}s.gen=(s.gen||0)+1,s.cpuPixelsOwned&&s.cpuPixels&&(Jt=Math.max(0,Jt-s.cpuPixels.byteLength)),Object.assign(s,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),jl.delete(nt+":"+f),s.pdf?Wm(f,s):T0(f,s.bytes||s.blob,s.maxPx)}for(let f=1;f<et;f++){const s=ae[f];if(!s||s.closed||s.closing)continue;let u=!1;if(me(f,()=>{try{if(_2(J,Be,a,f),kr){try{kr.abort()}catch{}kr=null}if(Dr){try{Dr.disconnect()}catch{}Dr=null}J=Ch(J,Be),s.canvas=J,Ha(),ms(),Vt=-1,s.texs.clear(),Oh(),typeof Ia=="function"&&Ia(J),u=!0}catch(d){x.log("invar popup fallback rebuild failed ("+f+"): "+d)}}),!u){Sa(s,!0);try{s.win.close()}catch{}}}of=!0,we&&(a?queueMicrotask(()=>{!$&&we&&we(Dd,1,0)}):we(Dd,0,0))}else for(const l of mt.values())l.shown&&!l.tex&&!Rc(l)&&gl(l);return Oa("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Dt}),ut=!0,at=!1,x.requestFrame(),!0}function Nh(e,t){n=null,Z="none",Ne=e,Ba("none",Ne),x.stop(),Oa("invar:fatal",{backend:"none",reason:Ne,error:t})}let sf=null;function g2({warmPipelines:e=!1}={}){if($)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(sf)return e!==!0?sf:sf.then(async i=>$?{backend:"none",fallbackReason:"stopped"}:Z==="webgpu"&&Ee&&Ee.backend?(await Ee.backend.warmCorePipelines({requireKind0:!0}),$?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:Ne}):i);if(Z!=="pending")return e===!0&&Z==="webgpu"&&Ee&&Ee.backend?Ee.backend.warmCorePipelines({requireKind0:!0}).then(()=>$?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:Ne}):Promise.resolve({backend:Z,fallbackReason:Ne});const t=(async()=>{const i=++Dt,a=zc();if(a==="webgpu"&&!bt){const D=wd();D&&(bt=!0,Ne=D)}if(a!=="webgpu"||bt){if(lf(),Z==="pending"){try{Ha()}catch(D){const I=Ne?Ne+"+webgl2-failed":"webgl2-failed";throw Nh(I,D),D}Ba("webgl2",Ne),Ne&&Oa("invar:backend",{backend:"webgl2",fallbackReason:Ne,gen:Dt})}return $?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:Ne}}if(!$0()){if(!ii("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}const l=Gr||d2(),f=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if($)return f&&f.device&&$t(f.device),{backend:"none",fallbackReason:"stopped"};if(bt||Dt!==i)return f&&f.device&&$t(f.device),{backend:Z,fallbackReason:Ne};if(!f||!f.ok||!$e){if(f&&f.device&&$t(f.device),!ii(f&&f.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}const{device:s,surfFmt:u}=f;let d=null;try{d=u_(J).getContext("webgpu")}catch{d=null}if(!d){if($t(s),!ii("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}yf=!0;let p=null,_=null;const m=typeof s.pushErrorScope=="function"&&typeof s.popErrorScope=="function";let h=!1;const g=s.lost&&typeof s.lost.then=="function"?s.lost.then(D=>({lost:!0,info:D})):new Promise(()=>{});try{m&&(s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory"),s.pushErrorScope("internal"),h=!0),d.configure({device:s,format:u,alphaMode:"premultiplied",usage:s2}),_d=!0;const D=s.createCommandEncoder();if(s.queue.submit([D.finish()]),h){h=!1;let I=null;const B=new Promise(j=>{I=j,Ma=j}),q=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),z=Number.isFinite(q)&&q>0?q:3e3;let W=0;const X=new Promise(j=>{W=setTimeout(()=>{W=0,j({timedOut:!0})},z)}),H=Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]);H.catch(()=>{});try{const j=await Promise.race([H.then(se=>({errs:se})),g,B,X]);if(!(j&&j.cancelled)){if(j&&j.timedOut)p="wgpu-init-scope-timeout";else if(j&&j.lost)_="wgpu-lost-before-frame:"+(j.info&&j.info.reason||"unknown");else if(j&&j.errs){const se=j.errs.find(Boolean);se&&(p="wgpu-init-scope-error:"+(se.message||String(se)))}}}finally{W&&(clearTimeout(W),W=0),Ma===I&&(Ma=null)}}}catch{h&&(h=!1,Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if($)return $t(s),{backend:"none",fallbackReason:"stopped"};if(bt||Dt!==i)return $t(s),{backend:Z,fallbackReason:Ne};if(p||_){if($t(s),!ii(p||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}const b=i,v=Math.max(1,_t),E=s.limits||{},w=od(vf?Ae:4096,E.maxTextureDimension2D|0),A=E.maxTextureDimension3D|0,R=Number(x.env("INVAR_WEBGPU_TIMEOUT_MS")),M=Number.isFinite(R)&&R>0?R:3e3;let F=null,S=0,k=null,U=w;for(;U>0;){let D=null,I=!1,B=!1;try{if(m&&(s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory"),s.pushErrorScope("internal"),B=!0),D=s.createTexture({size:[U,U,v],format:"rgba8unorm",usage:GT|OT|BT}),B){B=!1;let q=null;const z=new Promise(se=>{q=se,Ma=se});let W=0;const X=new Promise(se=>{W=setTimeout(()=>{W=0,se({timedOut:!0})},M)}),H=Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]);H.catch(()=>{});let j;try{j=await Promise.race([H.then(se=>({errs:se}),()=>({scopeRejected:!0})),g,z,X])}finally{W&&(clearTimeout(W),W=0),Ma===q&&(Ma=null)}if(j&&j.cancelled){Tr(D),D=null;break}else if(j&&j.timedOut){Tr(D),D=null,k="wgpu-init-scope-timeout";break}else if(j&&j.lost){Tr(D),D=null,k="wgpu-lost-before-frame:"+(j.info&&j.info.reason||"unknown");break}else if(j&&j.scopeRejected){Tr(D),D=null,k="wgpu-scope-rejected";break}else j&&j.errs&&j.errs.find(Boolean)&&(I=!0)}}catch{B&&(B=!1,Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]).catch(()=>{})),I=!0}if($||bt||Dt!==i){Tr(D),D=null;break}if(!I&&D){F=D,S=U;break}Tr(D),D=null,U=ld(U,A)}if($)return Tr(F),$t(s),{backend:"none",fallbackReason:"stopped"};if(bt||Dt!==i)return Tr(F),$t(s),{backend:Z,fallbackReason:Ne};if(k||!F){if(Tr(F),$t(s),!ii(k||"wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}S!==w&&x.log("invar webgpu atlas fallback side="+S+" (initial="+w+" max3d="+A+")");let K=null;try{md=Math.min(256,E.maxTextureArrayLayers|0||256),K=$e.createWebGPUBackend({...f,atlasTex:F,atlasSide:S,atlasPages:v})}catch{if(Tr(F),$t(s),!ii("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:Z,fallbackReason:Ne}}Ee=K.state,l&&l.device===s&&(l.device=null),Ue={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=Ue),ot=K,vo=!1,Je=0,s.lost&&typeof s.lost.then=="function"&&s.lost.then(D=>{$||s.__invarDestroyed||D&&D.reason==="destroyed"||Dt!==b||Z!=="webgpu"||me(0,()=>ii("wgpu-device-lost:"+(D&&D.reason||"unknown"),!0))}).catch(()=>{}),Ba("webgpu",null),Sl(),Oa("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Dt});for(const D of mt.values())D.shown&&!D.wgpuTex&&!Rc(D)&&gl(D);return e===!0?await K.warmCorePipelines({requireKind0:!0}):e!=="none"&&K.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),$?{backend:"none",fallbackReason:"stopped"}:{backend:Z,fallbackReason:Ne}})();sf=t;const r=()=>{sf===t&&(sf=null)};return t.then(r,r),t}x.run=(e,t,r,i,a,o)=>{document.title=e,J=document.getElementById("c"),Li&&J&&J.style&&(J.style.zIndex="1"),Ze=document.getElementById("ime"),Ze&&Ze.style&&(Ze.style.whiteSpace="pre",Ze.style.overflowWrap="normal",Ze.style.pointerEvents="none",Ze.style.tabSize="8"),Mr=Cb(document,Ze),Us("graphics");let f=zc()==="webgpu"&&!bt,s=null;if(f){const d=wd();d?(bt=!0,Ne=d,f=!1,s=d):$0()||(bt=!0,Ne="wgpu-unsupported",f=!1,s="wgpu-unsupported")}let u=null;if(!f){lf();try{Ha()}catch(d){Nh(s?s+"+webgl2-failed":"webgl2-failed",d);return}Ba(ot.kind,Ne),Ne&&Oa("invar:backend",{backend:"webgl2",fallbackReason:Ne,gen:Dt});for(const d of mt.values())d.shown&&!d.tex&&!Rc(d)&&gl(d)}Ob(),Se.size&&Bm(),fR(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:Fd,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:kr,rebindCanvasEl:Ia,activePointers:vt},window.addEventListener("pagehide",()=>{for(let d=1;d<et;d++){const p=ae[d];if(p&&!p.closed){Sa(p,!1);try{p.win.close()}catch{}}}}),cd=0,Pe={frame:t,pointer:r,wheel:i,key:(d,p)=>{cd=p,a(d,p)},text:o},window.__mb=Pe,Ld(),Us("firstFrame"),f?(u=g2({warmPipelines:!1}).catch(d=>(x.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Hx,u]).then(()=>{$||Z==="none"||Z==="pending"||(Lo=!0,x.requestFrame())})):Hx.then(()=>{$||Z==="none"||(Lo=!0,x.requestFrame())})};const rR=17,x2=new Map;function nR(e){Object.assign(e,{canvas:J,gl:n,vs:ci,vsAd:kn,prog:pd,progs:Ft,progFlat:Ua,ufVp:mf,progRect:Bi,urVp:hf,urScale:_f,urTop:gf,urBlur:xf,progGen:ht,progNow:ft,postProgs:Oi,adProg:bi,adPeakProg:vi,vao:Gi,quadBuf:Oc,instTex:Dn,instTexRows:Nl,blCompTex:Il,glBound:bf,maxTex2d:Ji,atlasTex:Ar,standTex:Me,ta:Ze,pw:Mr,U:Td,ADU:un,ADPU:ra,extParallel:Bl,pvs:Ol,progsAll:Gl,glGen:on,prewarmQueued:Ca,prewarmTimer:Xi,prewarmIsIdle:Na,prewarmInFlight:De,prewarmPlan:Ie,prewarmPolls:Qt,prewarmNeedIdle:zi,prewarmTarget:Ln,shaderWaitRaf:Xt,shaderWaitStart:sr,shaderWaitReadyCount:ko,shaderWaitHidden:Wi,shaderDeferred:kt,presentedOnce:Do,lastPresentAt:wf,startNeededGen:ln,startNeededScale:qi,startNeededPending:zt,pendingFences:Ga,pendingProgs:wt,pendingFlat:nn,pendingRect:an,pendingPostProgs:Or,pendingAd:Sr,pendingAdPeak:Fr,cssW:fr,cssH:Wt,dpr:he,curW:Xr,curH:zr,curScale:Pn,rectLeft:Tf,rectTop:Rf,rectValid:Ki,sizeDirty:zl,sizeObserver:Dr,lv:ye,lvW:$i,lvH:Qi,bdTex:pt,lensLv:Et,lensW:Bn,lensH:On,lensOx:qo,lensOy:Ko,lensVpW:Va,lensVpH:Ya,lensPh:ja,blTex:fn,blFb:Ur,blW:Gf,blH:Xf,blPy:Le,blPyW:Gn,blPyH:Xn,blPyCache:pr,glassSlots:yt,glassSlotsClock:rs,glassFrameSeq:$a,adTex:na,adFb:ia,adPeakTex:aa,adPeakFb:Ho,adCur:Vo,adSlots:He,veil:ue,adLastTime:is,adFrameSerial:dn,adSettling:oa,adRaf:Qa,adStreamsSeen:os,adSameAgain:ls,lastN:Ja,lastR:fs,lastG:cs,lastB:us,lastKept:pn,f32:c,cv:Re,cv2:it,cvOk:at,ufVpW:jf,ufVpH:$f,target:Qe,dirty:Kt,dirtyWhole:ut,dirtyTold:rr,shiftHas:Cr,shiftCx:jo,shiftCy:$o,shiftCw:hs,shiftCh:_s,shiftDxPx:Qo,shiftDyPx:Jo,missing:Wn,drewMissing:hr,cutOn:Xe,glassLightAngle:nr,uploadedFor:Vt,imeActive:An,composing:Qr,compHasData:Ni,imeEnding:ya,imeWire:Js,imeX:Zs,imeY:z0,imeH:W0,imePendingPos:ni,taHad:Ta,imeKind:_o,viewLayer:Li,under:ha,coverBoxes:Jn,takePresses:rf,doc:Be,hostWin:di,glassIdle:ps,wgpuWin:Ue,canvasAbort:kr,rebindCanvasEl:Ia,activePointers:vt,surfaceGamutP3:Je,glGamutApplied:bo,wgpuGamutApplied:vo})}function iR(e){({canvas:J,gl:n,vs:ci,vsAd:kn,prog:pd,progs:Ft,progFlat:Ua,ufVp:mf,progRect:Bi,urVp:hf,urScale:_f,urTop:gf,urBlur:xf,progGen:ht,progNow:ft,postProgs:Oi,adProg:bi,adPeakProg:vi,vao:Gi,quadBuf:Oc,instTex:Dn,instTexRows:Nl,blCompTex:Il,glBound:bf,maxTex2d:Ji,atlasTex:Ar,standTex:Me,ta:Ze,pw:Mr,U:Td,ADU:un,ADPU:ra,extParallel:Bl,pvs:Ol,progsAll:Gl,glGen:on,prewarmQueued:Ca,prewarmTimer:Xi,prewarmIsIdle:Na,prewarmInFlight:De,prewarmPlan:Ie,prewarmPolls:Qt,prewarmNeedIdle:zi,prewarmTarget:Ln,shaderWaitRaf:Xt,shaderWaitStart:sr,shaderWaitReadyCount:ko,shaderWaitHidden:Wi,shaderDeferred:kt,presentedOnce:Do,lastPresentAt:wf,startNeededGen:ln,startNeededScale:qi,startNeededPending:zt,pendingFences:Ga,pendingProgs:wt,pendingFlat:nn,pendingRect:an,pendingPostProgs:Or,pendingAd:Sr,pendingAdPeak:Fr,cssW:fr,cssH:Wt,dpr:he,curW:Xr,curH:zr,curScale:Pn,rectLeft:Tf,rectTop:Rf,rectValid:Ki,sizeDirty:zl,sizeObserver:Dr,lv:ye,lvW:$i,lvH:Qi,bdTex:pt,lensLv:Et,lensW:Bn,lensH:On,lensOx:qo,lensOy:Ko,lensVpW:Va,lensVpH:Ya,lensPh:ja,blTex:fn,blFb:Ur,blW:Gf,blH:Xf,blPy:Le,blPyW:Gn,blPyH:Xn,blPyCache:pr,glassSlots:yt,glassSlotsClock:rs,glassFrameSeq:$a,adTex:na,adFb:ia,adPeakTex:aa,adPeakFb:Ho,adCur:Vo,adSlots:He,veil:ue,adLastTime:is,adFrameSerial:dn,adSettling:oa,adRaf:Qa,adStreamsSeen:os,adSameAgain:ls,lastN:Ja,lastR:fs,lastG:cs,lastB:us,lastKept:pn,f32:c,cv:Re,cv2:it,cvOk:at,ufVpW:jf,ufVpH:$f,target:Qe,dirty:Kt,dirtyWhole:ut,dirtyTold:rr,shiftHas:Cr,shiftCx:jo,shiftCy:$o,shiftCw:hs,shiftCh:_s,shiftDxPx:Qo,shiftDyPx:Jo,missing:Wn,drewMissing:hr,cutOn:Xe,glassLightAngle:nr,uploadedFor:Vt,imeActive:An,composing:Qr,compHasData:Ni,imeEnding:ya,imeWire:Js,imeX:Zs,imeY:z0,imeH:W0,imePendingPos:ni,taHad:Ta,imeKind:_o,viewLayer:Li,under:ha,coverBoxes:Jn,takePresses:rf,doc:Be,hostWin:di,glassIdle:ps,wgpuWin:Ue,canvasAbort:kr,rebindCanvasEl:Ia,activePointers:vt,surfaceGamutP3:Je,glGamutApplied:bo,wgpuGamutApplied:vo}=e)}function Ih(e){if(e===ee)return!0;const t=ae[e],r=ae[ee];return!t||!r||e!==0&&t.closed?!1:(nR(r),iR(t),ee=e,!0)}function me(e,t){if(e===ee)return t();const r=ee;if(Ih(e))try{return t()}finally{Ih(r)}}const Mn=()=>ee===0||!ae[0]?n:ae[0].gl,yo=e=>{const t=e>0&&e<et?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},b2=()=>ct<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function v2(e,t,r,i,a){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),a===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a);let f=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(f=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,f)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),f}function Bh(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function aR(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>br&&t<=ve){if(!r.shown)return null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const _=Bh();if(!_)return null;i={tex:_,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const a=t<=br?r.gamutP3?1:0:r.gamutP3,o=v2(ae[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=Ec(n);let f=r.w,s=r.h,u=o;if(f>l||s>l){const p=l/Math.max(f,s);f=Math.max(1,Math.min(l,Math.round(r.w*p))),s=Math.max(1,Math.min(l,Math.round(r.h*p)));const _=n,m=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:a};e.texs.set(t,h);const g=()=>!e.closed&&e.texs.get(t)===h&&to(t)===r&&r.tex===m;return Xm(o,r.w,r.h,f,s,g).then(b=>{if(!b||!g()){e.texs.get(t)===h&&e.texs.delete(t);return}const v=e.gl||_;if(!v||v.isContextLost&&v.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{v.activeTexture(v.TEXTURE1),Mt(v);const E=v.createTexture();if(!E){e.texs.get(t)===h&&e.texs.delete(t);return}if(v.bindTexture(v.TEXTURE_2D,E),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),v.pixelStorei(v.UNPACK_ALIGNMENT,4),v.texImage2D(v.TEXTURE_2D,0,v.RGBA,f,s,0,v.RGBA,v.UNSIGNED_BYTE,b),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR_MIPMAP_LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),v.generateMipmap(v.TEXTURE_2D),yc(v)||v.isContextLost&&v.isContextLost()){v.deleteTexture(E),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=E,h.pending=!1,e.cvOk=!1,e.glassSlots){const y=Math.fround(t);for(let w=0;w<rn;w++)Yo(e.glassSlots[w],y)&&(e.glassSlots[w].valid=!1,e.glassSlots[w].refs=null)}x.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),Mt(n);const d=Bh();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,f,s,0,n.RGBA,n.UNSIGNED_BYTE,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),yc(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:a}),d)):null}function To(e){if(!Bt)return;const t=Math.fround(e),r=[];for(let i=1;i<et;i++){const a=ae[i];if(!a||a.closed||a.closing)continue;let o=!!(a.texs&&a.texs.has(e));if(!o){const l=i===ee?yt:a.glassSlots;if(l){for(let f=0;f<l.length;f++)if(Yo(l[f],t)){o=!0;break}}}if(!o){const l=i===ee?Ue:a.wgpuWin;if(l&&l.glassSlots){for(let f=0;f<l.glassSlots.length;f++)if(Yo(l.glassSlots[f],t)){o=!0;break}}}o&&r.push(i)}Ro(e),hn(e);for(let i=0;i<r.length;i++){const a=r[i];if(a===ee)at=!1,pr=null,Ue&&(Ue.blPyCache=null);else{const o=ae[a];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function Ro(e){if(Bt)for(let t=1;t<et;t++){const r=ae[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===ee?n:r.gl).deleteTexture(i.tex)}catch{}}}function Oh(){if(!(!ae[0]||!ae[0].atlasTex||!Ar))for(let e=0;e<It.length&&e<_t;e++){const[t,r]=It[e];if(!t||!r)continue;const i=v2(ae[0].gl,ae[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,Ar),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function Sa(e,t){if(e.closed)return;ee===e.wid&&Ih(0),e.closed=!0;for(const[i,a]of Cs)a.owner===e.wid&&Cs.delete(i);Bt--;try{const i=e.win.innerWidth,a=e.win.innerHeight;e.role&&i>0&&a>0&&x2.set(e.role,{w:i,h:a,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,jb(e),e.wgpuWin&&(VT(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const a of[e.atlasTex,e.standTex])a&&r.deleteTexture(a);for(const a of e.lv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.lensLv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blPy||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blTex||[])a&&r.deleteTexture(a);for(const a of e.blFb||[])a&&r.deleteFramebuffer(a);for(const a of e.glassSlots||[])a.bt&&(r.deleteFramebuffer(a.bfb),r.deleteTexture(a.bt));for(const a of e.adFb||[])a&&r.deleteFramebuffer(a);for(const a of e.adTex||[])a&&r.deleteTexture(a);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const a of e.progs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.postProgs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.pendingProgs||[])sn(a,r);for(const a of e.pendingPostProgs||[])sn(a,r);Cf(e.pendingFences,r);for(const a of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])sn(a,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){sn(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const a of e.veil.fb)a&&r.deleteFramebuffer(a);for(const a of e.veil.tex)a&&r.deleteTexture(a)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const a of e.vsAd.values())r.deleteShader(a);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}lu(e.prewarmTimer,e.prewarmIsIdle),fu(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(fi).fill(null),postProgs:new Array(Fn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Fn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(fi).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:dd(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:dp(),veil:wu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of Se.values())i.wid===e.wid&&(hl(i)&&Ns(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if(ki(),!t){ae[e.wid]===e&&(ae[e.wid]=null),x.tellState&&x.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),we&&we(rR,e.wid,-1),x.tellState&&x.tellState(),x.requestFrame()})}function oR(){for(let e=1;e<et;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Sa(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>w2(t,r))}}}function w2(e,t){if(e.pending=!1,e.raf=0,!($||e.closed||e.closing)){if(e.win.closed){Sa(e,!0);return}!Lo||!Pe||window.__done!==void 0||me(e.wid,()=>{Ld(),hi=!0,Fb();const r=d_(Rh(t,e.win),e.frame);e.wake.at=-1,Wa=r;try{Pe.frame(fr,Math.max(1,Wt),he,r)}finally{Wa=-1,hi=!1}})}}function lR(e){if(!b2()||!ae[0]||!Pe||Z==="pending"||Z==="none")return 0;let t=1;for(;t<et&&ae[t];)t++;if(t>=et)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,a=typeof r.role=="string"?r.role:"",o=a?x2.get(a):null,l=o?o.w:i(r.w)||Math.round(fr||900),f=o?o.h:i(r.h)||Math.round(Wt||700),s=i(r.minW),u=i(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let S=1;S<et;S++){const k=yo(S);if(!(!k||!a||k.role!==a))try{d=k.win.screenX+28,p=k.win.screenY+28}catch{}}const _=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${f}${_}`)}catch{m=null}if(!m)return 0;let h=null;try{h=m.document}catch{h=null}if(!h||!h.body){try{m.close()}catch{}return 0}const g=ae[0],b=document;let v="";try{v=window.getComputedStyle(b.body).backgroundColor||""}catch{v=""}h.title=String(r.title||b.title||"");const E=h.createElement("style");E.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${v||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(h.head||h.documentElement).appendChild(E);const y=h.createElement("canvas"),w=h.createElement("textarea"),A=ee===0?Ze:g.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&w.setAttribute(S.name,S.value);h.body.appendChild(y),h.body.appendChild(w);const R=Cb(h,w),M={wid:t,win:m,role:a,minW:s,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:y,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(fi).fill(null),postProgs:new Array(Fn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Fn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(fi).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:w,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:dd(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:dp(),veil:wu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(P*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:h,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};ae[t]=M,Bt++;let F=!1;if(me(t,()=>{try{if(Z==="webgpu"){if(!ZT(M))throw new Error("WebGPU popup context setup failed")}else Ha(),Oh();Ob(m,t),sR(M),F=!0}catch(S){x.log("window "+t+": "+S)}}),!F){Sa(M,!1);try{m.close()}catch{}return 0}return x.tellState&&x.tellState(),x.requestFrame(),t}function sR(e){const t=e.win,r=e.wid,i=l=>{cf=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{cf=0});const a=()=>{x.tellState&&x.tellState()};t.addEventListener("focus",a),t.addEventListener("blur",a);try{e.doc.addEventListener("visibilitychange",a)}catch{}Aa===1&&Yb(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(J0=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),f=Math.max(0,e.minH-t.innerHeight);if(l||f)try{t.resizeBy(l,f)}catch{}}),t.addEventListener("message",Bx),t.addEventListener("message",Ox);const o=()=>{e.closed||Sa(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const ff=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};x.windowsNow=()=>{let e=ff(document);for(let t=1;t<et;t++){const r=yo(t);r&&(e|=ff(r.doc))}return e},x.windowsSaid=()=>{let e=String(ff(document));for(let t=1;t<et;t++){const r=yo(t);r&&(e+=","+t+":"+ff(r.doc))}return e},x.windows=(e,t,r)=>{if(e===0)return b2()?1:0;if(e===1)return lR(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=yo(t);if(!i)return 0;if(i.win.closed)return Sa(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=yo(t);return i?(i.closing=!0,queueMicrotask(()=>{Sa(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return ee;if(e===5){const i=t<0?ee:t,a=String(r||"");if(i===0)return document.title=a,1;const o=yo(i);if(!o)return 0;try{o.doc.title=a}catch{return 0}return 1}if(e===8){if(t===0)return 8|ff(document);const i=yo(t);return i?8|ff(i.doc):0}return 0};let cf=0,J0=null,Gh=0;const Xh=new Map;x.modsHeld=()=>cf,x.nonModKeysHeld=()=>{let e=0;for(const t of Xh.values())e+=t.size;return e},x.nonModKeyDownSeq=()=>Gh;let uf=null,E2="0,0,0,0",y2=!1;function Z0(){if(!uf&&document.body&&document.body.appendChild){uf=document.createElement("div");const f=uf.style;f.position="fixed",f.left=f.top="0",f.width=f.height="0",f.visibility="hidden",f.pointerEvents="none",f.paddingTop="env(safe-area-inset-top, 0px)",f.paddingRight="env(safe-area-inset-right, 0px)",f.paddingBottom="env(safe-area-inset-bottom, 0px)",f.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(uf)}if(!uf||!window.getComputedStyle)return;const e=window.getComputedStyle(uf),t=f=>{const s=parseFloat(f);return s>0?s:0},r=t(e.paddingTop),i=t(e.paddingRight),a=t(e.paddingLeft),o=td()>0?0:t(e.paddingBottom),l=[r,o,a,i].join(",");l!==E2&&(E2=l,x.post("system",JSON.stringify({bars:{top:r,bottom:o,left:a,right:i}})))}x.barsNow=Z0;const T2=()=>location.pathname+location.search+location.hash;x.historyLocation=T2,x.historyPush=e=>{history.pushState(null,"",e)},x.historyReplace=e=>{history.replaceState(null,"",e)},x.historyBack=()=>{history.back()},x.setPageTitle=e=>{document.title=e},x.loadedTitle=()=>L2,x.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function fR(){const e=i=>{cf=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{cf=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&(J0=i,i.preventDefault())},{capture:!0});const r=()=>{Z0()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{x.post("history",JSON.stringify({location:T2()}))}),y2=!0,Z0()}x.renderInit=(e,t,r)=>{Dt++,lf(),Q0(),Ei=!0,J=document.getElementById("c"),yf&&J&&(J=Ch(J,Be),ae[0]&&(ae[0].canvas=J)),Li&&J&&J.style&&(J.style.zIndex="1"),yf=!1,_d=!1,fr=e,Wt=t,he!==r&&ho(),he=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",bt=!0,_t=1,It=[[0,0]],Ae=4096,vf=!1,bh=-1/0,ot=Au;try{Ha()}catch(i){throw Nh("webgl2-failed",i),i}Ba(ot.kind,null)},x.renderInitAsync=async(e,t,r,i)=>{Ei=!0,J=document.getElementById("c"),Li&&J&&J.style&&(J.style.zIndex="1"),fr=e,Wt=t,he!==r&&ho(),he=r,J.width=Math.round(e*r),J.height=Math.round(t*r),J.style.width=e+"px",J.style.height=t+"px",Z==="webgpu"&&Ue&&(Ue.cvOk=!1,Ue.swapOk=!1,pn=!1);const a=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return g2({warmPipelines:a})},x.renderPixels=()=>ot.readCanvasRgba(),x.renderPixelsAsync=async()=>ot.kind==="webgpu"&&typeof ot.readCanvasRgbaAsync=="function"?ot.readCanvasRgbaAsync():ot.readCanvasRgba(),x.renderInfo=()=>ot.info(),x.renderGrabOf=(e,t,r,i)=>{const a=i*P,o=c;c=new Float32Array(a+P),c.set(e.subarray(0,a));try{const l=el(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let Ao=!1,ed=!1,R2=null;x.keyCatch=e=>{Ao=(e&-5)!==0,ed=(e&4)!==0},x.setKeyPhysical=e=>{R2=e};function td(){if(ee!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Wt-e.height-e.offsetTop;return t>=1?t:0}x.imeInset=td;const A2=1<<30,zh=32<<20,cR=16*1024*1024,ai=new Map;let uR=1;const dR=e=>e&&e.length<=zh?e:"";let Uc=null;const Ii=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function pR(e){if(e.type==="image/png")return e.size<=A2?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>zh)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>cR)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(a=>r.toBlob(a,"image/png"));return i?i.size<=A2?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}x.clipRead=()=>{const e=uR++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};ai.set(e,t);const r=Uc;return Uc=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const a of r.files)a.size>1024*1024*1024||t.files.push([a.name||(a.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await a.arrayBuffer())])}else if(i&&i.read)for(const a of await i.read()){if(a.types.includes("text/plain")&&(t.text=await(await a.getType("text/plain")).text()),a.types.includes("text/html"))try{const l=await a.getType("text/html");l.size<=zh&&(t.html=await l.text())}catch{}const o=a.types.find(l=>l.startsWith("image/"));if(o)try{const[l,f]=await pR(await a.getType(o));t.picture=l,f&&(t.png=f)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,Ke(iv,e,1),x.requestFrame()})(),e},x.clipState=e=>ai.has(e)?ai.get(e).state:-1,x.clipPicture=e=>(ai.get(e)||{}).picture||0,x.clipText=e=>(ai.get(e)||{}).text||"",x.clipHtml=e=>(ai.get(e)||{}).html||"",x.clipPng=e=>(ai.get(e)||{}).png||new Uint8Array(0),x.clipFiles=e=>(ai.get(e)||{}).files?.length||0,x.clipFileName=(e,t)=>(ai.get(e)||{}).files?.[t]?.[0]||"",x.clipFile=(e,t)=>(ai.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),x.clipEnd=e=>{ai.delete(e)},x.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Mo=null,Wh=!1;x.keepAwake=e=>{Wh=!!e,e&&!Mo&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Wh){t.release();return}Mo=t,t.addEventListener("release",()=>{Mo===t&&(Mo=null)})}).catch(()=>{}):!e&&Mo&&(Mo.release().catch(()=>{}),Mo=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Wh&&!Mo&&x.keepAwake(!0)}),x.haptic=()=>{},globalThis.__mbhost=x,Wc()&&$0()&&d2()})();
