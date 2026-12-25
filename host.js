(()=>{const y2='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',T2='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',R2='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',Lc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",nd=new URLSearchParams(location.search),v={},A2=typeof document<"u"?String(document.title||"").trim():"";let Xh=null,id=null;const Pc=new Map,M2=e=>(id?id.get(e):null)??nd.get(e)??"";v.env=e=>{const t=typeof location<"u"?location.search:"";t!==Xh&&(Xh=t,id=t?new URLSearchParams(t):null,Pc.clear());const r=String(e);if(Pc.has(r))return Pc.get(r);const i=M2(r);return Pc.set(r,i),i};let Le=null,ad=0;const ff=13,Fa=20,cf=21,Zr=22,od=Zr+1,ka=Zr+2,Uc=[0,2,7,11,Fa],Dl=[];Uc.forEach((e,t)=>{Dl[e]=ka+1+t});const oi=ka+1+Uc.length,Mn=8,en=32,Ll=(e,t)=>{const r=-e[t+23],i=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(i,1),Math.max(r-i*4096,1)]};function ld(){return Array.from({length:en},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let Q,n,li,Sn,sd,At=new Array(oi).fill(null),Da,uf,Ni,df,pf,mf,hf,mt=0,st=null,Ii=new Array(Mn+1).fill(null),Bi,Cc,Fn,Pl=0,Ul,_f=null,yr,Ae,Je,Tr,Vt=1,Yt=[[0,0]],fd=256,Cl=null,Nl=null,Il=!1,tn=null,rn=null,Ir=new Array(Mn+1).fill(null),Rr=null,Ar=null,nn=0,La=!1,Oi=0,Pa=!1,ke=null,Ce=null,jt=0,Gi=!1,kn=null,It=0,or=0,Mo=0,Xi=!1,Mt=!1,So=!1,gf=0,cd=null,Bl=!1;const xf=new Set;let ee="pending",Be=null,Bt=0,Pt=!1,bf=!1,ud=!1,zh=!1,Ee=null,Pe=null,dd=0,Nc=0,Br=null,Wh=0,$t=0;const S2=64*1024*1024;let Mr=null,Ua=null,gt=new Map,pd=!1,Ic=null,md=!1;v.ready=new Promise(e=>{Ic=e});function F2(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),i=String(e.userAgent||""),a=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(a.test(t)||a.test(r)||a.test(i)||o.test(t)||o.test(r)||o.test(i))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(i))&&l>1||!/win|mac/i.test(t+" "+r+" "+i)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(i)&&l>1)}catch{return!1}}function k2(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function qh(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function hd(){return String(v.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function _d(){const e=hd();return e&&e!=="auto"?null:F2()?"wgpu-mobile-fallback":k2()?"wgpu-safari-fallback":null}function Bc(){const e=hd();return!e||e==="auto"?"webgpu":e}function Oc(){return Bc()==="webgpu"&&!_d()&&!Pt}function ht(){return ee==="webgpu"&&!!(Ee&&!Ee.lost&&Ee.device)}function Ca(e,t=null){if(ee=e,Be=t,!md&&(md=!0,Ic)){const r=Ic;Ic=null,r({backend:ee,fallbackReason:Be})}}function Na(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",i=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(i)}}catch{}}let an=-1,zi=0,Ot=[],Ia=[],We,gd=!1,xd=!1,xt=new Array(oi).fill(null),Or=0,Gr=0,Dn=1;const Ln=()=>Or||Q.width,Pn=()=>Gr||Q.height,si=()=>Dn||he;let bd={},lr=0,Gt=0,he=1,vf=0,wf=0,Wi=!1,Ne=typeof document<"u"?document:null,fi=window;const Ze=16,ae=new Array(Ze).fill(null);let J=0,Ut=0,Ol=!0,Sr=null;const L=64,Kh=1024;let c=new Float32Array(L*4096),ci=!1,ui=0;window.__logs=[];const Hh=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,Gc=nd.get("shot_at"),ft=Gc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(Gc)?Number(Gc):-2;let Ef=0,Ba=0,di=!1,Xc=-1,zc=1e3/60;const Wc=(()=>{const e=v.env("INVAR_FRAME_WORKER");if(e==="0"||ft!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)/.test(t)})();function D2(){let t=0,r=0,i=!1,a=0,o=-1;const l=(u,d)=>{t=0,o=-1,a=12,postMessage([u,performance.timeOrigin+d])},f=u=>performance.timeOrigin+u>r+1,s=u=>{if(t)f(u)&&l(t,u);else if(o=u,--a<=0){i=!1;return}requestAnimationFrame(s)};onmessage=({data:u})=>{if(r=u[1],o>=0&&performance.now()-o<16&&f(o)){if(l(u[0],o),i)return;i=!0,requestAnimationFrame(s);return}t=u[0],!i&&(i=!0,a=12,requestAnimationFrame(s))}}let sr=null,qc=!1,yf=[],L2=1,Gl=0,qi=0,P2=0,Vh=-1;const Yh=150;let Xl=0,jh=0;function $h(e=Yh){Xl||(Xl=setTimeout(()=>{if(Xl=0,!qi||!sr)return;const t=jh+Yh-performance.now();if(t>0)return $h(t);qc=!1,vd()},e))}function Qh(e){Gl&&(cancelAnimationFrame(Gl),Gl=0),qi=0,Vh=Math.min(e,performance.now()),O2(e);const t=yf;yf=[];for(const r of t)r.f&&!j&&r.f(e)}function vd(){Gl||(Gl=requestAnimationFrame(e=>{Gl=0,Qh(e)}))}function Kc(){if(!(qi||!sr)){qi=++P2,jh=performance.now();try{sr.postMessage([qi,performance.timeOrigin+Vh])}catch{Zh();return}qc?$h():vd()}}function Jh(){Xr.clear(),qi=0,Xl&&(clearTimeout(Xl),Xl=0),sr&&sr.terminate(),sr=!1}function Zh(){Tf(!0),Jh(),yf.length&&!j&&vd()}function U2(){if(sr!==null)return!!sr;sr=!1;try{const e=URL.createObjectURL(new Blob([`(${D2})()`],{type:"text/javascript"}));try{sr=new Worker(e)}finally{URL.revokeObjectURL(e)}sr.onerror=t=>{t.preventDefault&&t.preventDefault(),Zh()},sr.onmessage=({data:t})=>{t[0]===qi&&(qc=!0,Qh(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{qc=!1,document.visibilityState==="hidden"&&(Tf(!0),Xr.clear()),qi&&(qi=0,Kc())})}catch{sr=!1}return!!sr}function e_(e){if(!Wc||!U2())return requestAnimationFrame(e);const t=-L2++;return yf.push({id:t,f:e}),Kc(),t}function wd(e){if(e>0)cancelAnimationFrame(e);else for(const t of yf)t.id===e&&(t.f=null)}const Xr=new Map,C2=5,N2=8,t_=24,I2=12;let r_=-1;function B2(e){const t=Xr.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,i=xh(e);for(const a of r&&r.length>0?r:[e]){const o=Math.max(a.timeStamp>0?a.timeStamp:e.timeStamp,t.newest+.01);t.newest=o,t.next.push({clientX:a.clientX,clientY:a.clientY,timeStamp:o,view:i})}Kc()}function O2(e){const t=e-C2,r=[];let i=!1;for(const[a,o]of Xr){const l=r.length;let f=!1;for(;o.next.length>0&&o.next[0].timeStamp<=t;)o.before=o.last,o.last=o.next.shift(),f=!0,o.last.timeStamp>o.said&&r.push({id:a,f:o,e:o.last});const s=o.next.length>0?o.last:o.before,u=o.next.length>0?o.next[0]:o.last,d=s&&u?u.timeStamp-s.timeStamp:0,p=o.next.length>0||f,_=!p&&o.past&&t-o.last.timeStamp<Math.max(2*d,t_),m=f&&!o.past&&o.last.timeStamp<=o.said;let h=null,g=!1;if(m&&o.next.length===0)h={...o.last,timeStamp:t};else if(d>=2&&d<=20&&(p||_)){const b=Math.min(t,u.timeStamp+Math.min(d/2,N2)),x=(b-s.timeStamp)/d;if(h={clientX:s.clientX+(u.clientX-s.clientX)*x,clientY:s.clientY+(u.clientY-s.clientY)*x,timeStamp:b,view:u.view},g=o.next.length===0&&b>u.timeStamp,_){for(const w of["clientX","clientY"])Math.abs(u[w]-o.down[w])<I2&&(h[w]=o.at[w]);h.clientX===o.at.clientX&&h.clientY===o.at.clientY&&(h=null)}}else r.length>l||(o.past&&(o.next.length>0||t-o.last.timeStamp<t_)?g=!0:(o.past||m)&&(h={...o.last,timeStamp:t}));h&&h.timeStamp>(r.length>l?o.last.timeStamp:o.said)&&r.push({id:a,f:o,e:h}),o.past=g,i=i||o.next.length>0||o.past}n_(r),i&&Kc()}function n_(e){const t=new Map;for(const r of e)t.set(r.id,r);e.sort((r,i)=>r.e.timeStamp-i.e.timeStamp);for(const r of e)Xr.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,$r(t.get(r.id)===r?11:14,r.e,r.id))}function Tf(e=!1){if(J!==0)return;const t=[];for(const[r,i]of Xr){const a=t.length;for(const l of i.next)l.timeStamp>i.said&&t.push({id:r,f:i,e:l});let o=!1;i.next.length>0&&(i.before=null,i.last=i.next[i.next.length-1],i.next=[],o=!i.past&&t.length===a),t.length>a?i.past=!1:(o||e&&i.past)&&t.push({id:r,f:i,e:{...i.last,timeStamp:i.said}})}n_(t)}const Hc=new WeakMap;function i_(e){let t=Hc.get(e);if(t)return t;t=e;const r=["width","height"];if(Wc&&J===0&&Object.isExtensible(e)&&r.every(i=>(Object.getOwnPropertyDescriptor(e,i)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const i=t;if(i!==e)for(const a of r)Object.defineProperty(e,a,{configurable:!0,get:()=>i[a],set:o=>{i[a]=o}})}return Hc.set(e,t),t}const G2=50;let Vc=-1;function a_(e,t){const r=performance.now(),i=Math.max(o_(e,r),Math.min(Vc,r));return t.at=i>t.at?i:r}function o_(e,t){return e<=t&&t-e<G2?e:t}function Ed(e){const t=performance.now();if(ci=!1,ui=0,typeof e=="number"&&e>=0){if(Xc>=0){const i=e-Xc;i>=3&&i<=25&&(Wl=Wl*.8+i*.2,zc+=(i-zc)*(i<zc?.5:.02))}Xc=e}else Xc=-1;Md(),di=!0,pd=!1,Eb();const r=ft>=0?Ef:a_(e,z2);if(Td.at=-1,Ga=r,Le.frame(lr,Math.max(1,Gt-J0()),he,r),Ga=-1,di=!1,!j){if(ft===-2){Ba++;const i="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(Gc);window.__shot={frame:Ba,t:r,fail:i},v.log("SHOT FAIL: "+i);return}if(ft<0){Ba++,Yc||gT(t),Mi();return}if(!pd&&(Ba++,!(b_>0))){if(r>=ft){window.__shot={frame:Ba,t:r},v.log(`SHOT ${Ba} ${r}`);return}Ef=Ba*(1e3/60),v.requestFrame()}}}let Fo=!1,j=!1,Yc=!1,pi=null,Qt=0,yd=0,ko=0,Rf=!1,l_=!1,jc=!1,Ki=null;const X2=5e3;let Oa=!1,zl=0,$c=!1;v.stop=()=>{j=!0,Rm(),uo(),ch(),ur=null;for(const e of ae)e&&(e.blPyCache=null);Ds.clear(),_r=new Float32Array(0),Ai=null,typeof nf=="function"&&nf(),bv(),typeof Cu=="function"&&Cu(!1);for(const e of Me.values())dl(e)&&Ls(e);for(const e of pt.values())zm(e);for(const e of Me.values())e.kind===6&&(e.camGen++,h0(e));typeof Y0=="function"&&Y0(),md||Ca("none","stopped"),ui&&wd(ui),Jh(),ci=!1,ui=0;for(let e=1;e<Ze;e++){const t=ae[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof v.micStop=="function"&&v.micStop(),q2(),typeof Ib=="function"&&Ib(),typeof Vb=="function"&&Vb(),ft>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=Ga>=0?Ga:Ef;window.__shot={frame:Ba,t,fail:e},v.log("SHOT FAIL: "+e)}},v.stopped=()=>j,v.requestFrame=()=>{j||!Le||!Fo||window.__done!==void 0||window.__shot!==void 0||(ci||(ci=!0,ui=e_(Ed)),Ut&&QT())};function s_(){if(!ci||!ui||ft>=0||J!==0)return;wd(ui);const e=Yc;Yc=!0;try{Ed()}finally{Yc=e}}v.framesPaced=e=>{ft>=0||!(e>0)||1e3/e<=Wl*1.5?v.requestFrame():v.wakeAfter(Math.max(1,1e3/e-.5*Wl))};const Td={at:-1},z2={at:-1};let Ga=-1,Wl=1e3/60,Do=-1;v.wakeAfter=e=>{if(j||ft>=0)return;const t=J,r=t===0?null:ae[t],i=r?r.wake:Td,a=r?s=>{r.closed||r.win.requestAnimationFrame(s)}:e_,o=(Ga>=0?Ga:performance.now())+e;if(i.at>=0&&i.at<=o)return;i.at=o;const l=s=>{if(j){i.at=-1,Do=-1;return}if(Do>=0&&s-Do>0&&s-Do<100&&(Wl=s-Do),Do=s,i.at===o){if(o_(r?bh(s,r.win):s,performance.now())<o-.5){a(l);return}i.at=-1,Do=-1,!(j||!Le||!Fo||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&h2(r,s):ci||(ci=!0,Ed(s)))}},f=Math.max(0,o-performance.now()-2*Wl);setTimeout(()=>{j||a(l)},f)},v.now=()=>{if(ft>=0)return Ef;const e=performance.now();return di||(Vc=e),e},v.ownClock=()=>ft>=0,v.wallMs=()=>ft>=0?179e10+Ef:Date.now(),v.utcOffsetMin=e=>ft>=0?0:-new Date(e).getTimezoneOffset();const W2=3,Qc=16*1024*1024,Fr=new Map,Hi=new Map;let f_=1,c_=1;v.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const i=f_++,a=document.createElement("input");a.type="file",a.multiple=t!==3,t===1&&(a.accept="image/*,video/*"),t===3&&(a.accept="image/*",a.capture="environment"),t===4&&(a.webkitdirectory=!0,a.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};Fr.set(i,o);const l=(f,s=[])=>{if(o.cancelled||Fr.get(i)!==o){for(const u of s)Hi.delete(u);return}o.state===0&&(o.files=f,o.heldIds=s,o.state=1,u_(i,o),v.requestFrame())};return a.addEventListener("cancel",()=>l([])),a.addEventListener("change",async()=>{const f=[],s=[];for(const u of a.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>Qc){const p=c_++;Hi.set(p,u),s.push(p),f.push({name:d,bytes:new Uint8Array(0),info:`${p}	${u.size}	`})}else try{f.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(f,s)}),a.click(),i},v.pickState=e=>{const t=Fr.get(e);return t?(t.drop&&V2(e,t),t.state):-1},v.pickCount=e=>Fr.get(e)?.files.length||0,v.pickName=(e,t)=>Fr.get(e)?.files[t]?.name||"",v.pickBytes=(e,t)=>Fr.get(e)?.files[t]?.bytes||new Uint8Array(0),v.pickInfo=(e,t)=>{const r=Fr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},v.pickEnd=e=>{const t=Fr.get(e);if(t){if(t.cancelled=!0,t.drop=null,ql.delete(e),!t.taken)for(const r of t.heldIds)Hi.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}Fr.delete(e)};function u_(e,t){we&&queueMicrotask(()=>{j||!we||t.cancelled||Fr.get(e)!==t||we(W2,e,1)})}function q2(){for(const e of Fr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);Fr.clear(),Hi.clear(),ql.clear(),Af=Qc}v.heldFile=e=>{const t=Hi.get(e);return Hi.delete(e),t||null},v.pickRelease=e=>{Hi.delete(e)};const d_=50,p_=256*1024*1024,K2=32;let Af=Qc;v.setDropInlineLimit=e=>{const t=Number(e);Af=!Number.isFinite(t)||t<0?Qc:Math.min(Math.floor(t),p_)},v.dropInlineLimit=()=>Af;const ql=new Set,H2=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],i=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=d_)break;if(o.kind!=="file")continue;let l=null;try{l=i(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let f=null;try{f=typeof o.getAsFile=="function"?o.getAsFile():null}catch{f=null}f&&t.push(f)}return t}for(const o of Array.from(e.files||[])){if(t.length>=d_)break;o&&t.push(o)}return t};v.dropFiles=e=>{if(j)return 0;const t=H2(e);if(t.length===0)return 0;for(;ql.size>=K2;)v.pickEnd(ql.values().next().value);const r=f_++;return Fr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),ql.add(r),r};const V2=async(e,t)=>{const r=t.list=t.drop;t.drop=null,ql.delete(e);const i=t.reading=[],a=t.heldIds;let o=0;const l=(f,s)=>{const u=c_++;Hi.set(u,f),a.push(u),i.push({name:s,bytes:new Uint8Array(0),info:`${u}	${f.size}	`})};for(let f=0;f<r.length&&!(t.cancelled||j);f++){const s=r[f];r[f]=null;const u=String(s.name||""),d=Number(s.size)||0;if(Af===0||d>Af||o+d>p_){l(s,u);continue}try{const p=new Uint8Array(await s.arrayBuffer());if(t.cancelled||j)break;o+=p.length,i.push({name:u,bytes:p,info:`0	${p.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||j||Fr.get(e)!==t){for(const f of a)Hi.delete(f);return}t.files=i,t.state=1,u_(e,t),v.requestFrame()},Kl=new Map,Mf=[],Y2=6e4;let j2=1;const m_=e=>{for(let t=Mf.length-1;t>=0;t--)if(!(!e&&performance.now()-Mf[t].at<Y2)){try{URL.revokeObjectURL(Mf[t].url)}catch{}Mf.splice(t,1)}};window.addEventListener("pagehide",()=>m_(!0));const $2=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";v.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const i=j2++;return Kl.set(i,{name:$2(e),mime:String(t||""),way:r,parts:[],state:0}),i},v.keepAppend=(e,t)=>{const r=Kl.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],v.requestFrame(),0}},v.keepFinish=e=>{const t=Kl.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,m_(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Mf.push({url:r,at:performance.now()});const i=document.createElement("a");i.href=r,i.download=t.name,i.rel="noopener",i.style.display="none",document.body.appendChild(i),i.click(),i.remove(),t.state=1}catch(r){v.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],v.requestFrame()}},v.keepState=e=>{const t=Kl.get(e);return t?t.state:3},v.keepWhere=e=>{const t=Kl.get(e);return t&&t.state===1?t.name:""},v.keepEnd=e=>{Kl.delete(e)},v.setAppState=e=>{let t=-1,r="";const i=()=>{if(j)return;const a=v.windowsNow?v.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=v.windowsSaid?v.windowsSaid():"";a===t&&o===r||(t=a,r=o,e(a),v.requestFrame())};v.tellState=i,document.addEventListener("visibilitychange",i),window.addEventListener("focus",i),window.addEventListener("blur",i),window.addEventListener("pageshow",i),queueMicrotask(i)};const Jc=new Map;let Rd="",Sf=-1;v.pushToken="",v.pushService="",v.noticeTapped=e=>{Rd=String(e),v.requestFrame()};const h_=()=>typeof Notification<"u",__=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;v.noticeShow=(e,t,r,i,a,o)=>{if(!h_()||Notification.permission!=="granted"){v.log(__(t,r,i));return}try{const l=new Notification(r,o?{body:i,tag:t||void 0,silent:!0}:{body:i,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),v.noticeTapped(a)},t&&(Jc.get(t)?.close(),Jc.set(t,l))}catch{v.log(__(t,r,i))}},v.noticeCancel=e=>{Jc.get(e)?.close(),Jc.delete(e)},v.noticeState=e=>{if(!h_())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Sf=-1,Notification.requestPermission().then(t=>{Sf=t==="granted"?1:0,v.requestFrame()},()=>{Sf=0,v.requestFrame()}),1);if(e===2){const t=Sf;return t!==-1&&(Sf=-1),t}return 0},v.noticeText=e=>{if(e===1)return v.pushToken;if(e===2)return v.pushToken?v.pushService:"";if(e!==0)return"";const t=Rd;return Rd="",t};const fr=[];let Xa=[],Lo=null;const g_=typeof TextEncoder=="function"?new TextEncoder:null,Zc=e=>{if(!e)return 0;if(g_)return g_.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const i=e.charCodeAt(r);i<128?t+=1:i<2048?t+=2:i>=55296&&i<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};v.post=(e,t,r)=>{if(j||!e)return;const i=fr.length===0,a=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);fr.push([a,o,l,Zc(a)+Zc(o)+l.length]),i&&(we?queueMicrotask(()=>{j||we(Z2,0,0)}):v.requestFrame())},v.postTake=()=>(fr.length>0&&(Xa=Xa.concat(fr.splice(0))),Xa.length),v.postPeekBytes=()=>Xa.length===0?-1:Xa[0][3],v.postNext=()=>(Lo=Xa.shift()||null,Lo?Lo[0]:""),v.postJson=()=>Lo?Lo[1]:"",v.postBytes=()=>Lo?Lo[2]:new Uint8Array(0),v.postDrop=e=>{const t=String(e||"");let r=0;for(let i=0;i<fr.length;i++)fr[i][0]!==t&&(fr[r++]=fr[i]);fr.length=r,Xa=Xa.filter(i=>i[0]!==t)},v.autoLaunch=()=>!1,v.setAutoLaunch=()=>!1,v.hotkeySet=()=>!1,v.hotkeyClear=()=>{};const rt=1,x_=2,Q2=6,J2=9,Z2=11,ev=12,tv=13,rv=18,eu=19,nv=20,iv=21,Ad=22,tu=23,Ff=26,av=27,ov=31,lv=30,sv=25;let we=null,b_=0,fv="";const Hl=new Set;v.setOutside=e=>(we=e,!0),v.frameAwaiting=(e,t)=>{b_=e,fv=t};function qe(e,t,r){if(!(j||!we)){if(r!==0){const i=e+":"+t;if(Hl.has(i))return;Hl.add(i)}queueMicrotask(()=>{!j&&we&&we(e,t,r)})}}function Md(){cv(),Ky()}function cv(){const e=fi.devicePixelRatio||1;let t=!1;if(e!==he&&(he=e,t=!0,Hr(),Ol=!0),!Ol&&Sr)return;Ol=!1;const r=Q.getBoundingClientRect();vf=r.left,wf=r.top,Wi=!0;const i=lr!==r.width||Gt!==r.height;lr=r.width,Gt=r.height;const a=Math.round(lr*he),o=Math.round(Gt*he),l=Q.width!==a||Q.height!==o;l&&(Q.width=a,Q.height=o),ee==="webgpu"&&Pe&&(t||i||l)?(Pe.cvOk=!1,Pe.swapOk=!1,un=!1):(t||i||l)&&(it=!1),g2&&J===0&&$0()}const v_=`#version 300 es
${w_("","")}`;function w_(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const E_=`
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
  `,uv=`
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
  `,y_=`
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
`,dv=`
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
  ${y_}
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
  }`,T_=`#version 300 es
${w_(dv,`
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
    }`)}`;function pv(e){return e===ff||e===Fa?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function mv(e){if(e===null)return v_;if(e===-1)return T_;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+T_.slice(t.length)}function R_(e){return e===0||e===7||e===11}function hv(e,t,r=!1){const i=`#version 300 es
`,a=t?R_(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return i+"#define ONE_KIND "+e+`
`+a+o+_v.slice(i.length)}const _v=`#version 300 es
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
  ${E_}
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
  }`,Sd=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,Fd=`#version 300 es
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
  }`,gv=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,xv=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${E_}
  ${uv}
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
  }`,kd=`#version 300 es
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
  }`,Dd=`#version 300 es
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
  }`,A_=`#version 300 es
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
  ${y_}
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
  }`;function ru(e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}function Jt(e,t,r){const i=ru(n.FRAGMENT_SHADER,t),a=n.createProgram();return n.attachShader(a,e),n.attachShader(a,i),n.linkProgram(a),{p:a,vs:e,fs:i,label:r}}function Po(e){const{p:t,vs:r,fs:i,label:a}=e;try{if(n.getProgramParameter(t,n.LINK_STATUS))return t;if(n.isContextLost&&n.isContextLost())return n.deleteProgram(t),null;const o=n.getProgramInfoLog(t)||"",l=r&&!n.getShaderParameter(r,n.COMPILE_STATUS)?"VS: "+n.getShaderInfoLog(r)+`
`:"";if(l&&Sn){for(const[s,u]of Sn)if(u===r){Sn.delete(s),n.deleteShader(u);break}}const f=i&&!n.getShaderParameter(i,n.COMPILE_STATUS)?"FS: "+n.getShaderInfoLog(i)+`
`:"";throw n.deleteProgram(t),new Error(`${a}: ${l}${f}${o||"link failed"}`)}finally{e.done=!0,i&&n.deleteShader(i)}}function on(e,t=n){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function bv(){if(Vl(),kf(),n&&!(n.isContextLost&&n.isContextLost())){for(const e of xt)on(e,n);for(const e of Ir)on(e,n);for(const e of[tn,rn,Rr,Ar])on(e,n);ce&&ce.pending&&(on(ce.pending,n),ce.pending=null),Df(Ia,n)}xt=new Array(oi).fill(null),Ir=new Array(Mn+1).fill(null),tn=null,rn=null,Rr=null,Ar=null,Ot=[];for(let e=0;e<ae.length;e++){const t=ae[e];if(!(!t||t.closed||t.wid===J)){if(nu(t.prewarmTimer,t.prewarmIsIdle),au(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])on(r,t.gl);for(const r of t.pendingPostProgs||[])on(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])on(r,t.gl);t.veil&&t.veil.pending&&(on(t.veil.pending,t.gl),t.veil.pending=null),Df(t.pendingFences,t.gl),iu(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(oi).fill(null),t.pendingPostProgs=new Array(Mn+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function nu(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function iu(e=kn,t=n){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===kn&&(kn=null)}}function Vl(){nu(Oi,Pa),Oi=0,Pa=!1,ke&&ke.drawFence&&Un(ke.drawFence,!0),ke=null,Ce=null,jt=0,Gi=!1,La=!1,iu(kn,n)}function au(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function kf(){au(It,J===0?null:ae[J]?.win),It=0}function Df(e,t=n){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const i=e[r];if(i){if(i.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(i.sync)}catch{}i.sync=null,i.signaled=!0}}e.length=0}}function Ld(){ur=null,nn++,J===0&&(cr(We),We=void 0,u0()),Sn=null,Vl(),kf(),Df(Ia,n),or=0,Mo=0,Xi=!1,Mt=!1,an=-1,zi=0,Ot=[],xt=new Array(oi).fill(null),Ir=new Array(Mn+1).fill(null),tn=null,rn=null,Rr=null,Ar=null}const Uo=e=>e>=0&&e<=11||e===16,Pd=e=>e===ff||e===Fa||e===cf;function ou(e){const t=c[e+23];if(t>0)return 6;if(t<-.5)return ff;const r=c[e+11];return r>.106?Fa:r<=.104?cf:ff}const M_=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:Fa},{type:"kind",idx:cf},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],S_=[11,8,6,cf,Fa,"post5","post6","ad","peak",5],F_=e=>{const t=S_.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?S_.length:t},Ud=M_.slice().sort((e,t)=>F_(e)-F_(t)),k_=3,vv=4,wv=8,Ev=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,za=80,Cd=12,Nd=8,yv=48,Co=12,D_=200,L_=20,P_=100,Id=2e4,Lf=5e3,U_=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,Tv=400,Rv="invar-cold-first-draw",Av=[0,1,2,3,4,5,6,7,8,9,10,11,16,ff,Fa,cf,Zr],Mv=xv.slice(16);function Vi(){return Nl||(Nl=ru(n.VERTEX_SHADER,gv)),Nl}function Sv(e){const t=pv(e);return t===null?li:(Sn||(Sn=new Map),Sn.has(t)||Sn.set(t,ru(n.VERTEX_SHADER,mv(t))),Sn.get(t))}function Bd(e){const t=e>ka?Uc[e-ka-1]:e===od?1:e===ka?16:e===Zr?-1:e,r=e>Zr,i=hv(t,r,J===0&&!!We),a=Jt(Sv(t),i,"kind "+t+(r?" short clip":""));return a.idx=e,a.kind=t,a}function Od(e){const t=Jt(Vi(),`#version 300 es
#define POST_MODE ${e}
`+Mv,"post "+e);return t.postMode=e,t}function Fv(e){const t=Po(e);if(!t)return null;const r={};for(const i of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[i]=n.getUniformLocation(t,i);return St(t),st=t,r.u_atlas&&n.uniform1i(r.u_atlas,0),r.u_img&&n.uniform1i(r.u_img,1),r.u_img_mips&&n.uniform1i(r.u_img_mips,1),r.u_bd&&n.uniform1i(r.u_bd,2),r.u_ad&&n.uniform1i(r.u_ad,4),r.u_veil&&n.uniform1i(r.u_veil,5),{p:t,u:r,gen:mt-1,adCurSent:-1}}function kv(e){const t=Po(e);if(!t)return null;const r={};for(const i of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[i]=n.getUniformLocation(t,i);return St(t),st=t,r.u_src&&n.uniform1i(r.u_src,0),r.u_lv1&&n.uniform1i(r.u_lv1,1),r.u_lv2&&n.uniform1i(r.u_lv2,2),r.u_lv3&&n.uniform1i(r.u_lv3,3),{p:t,u:r}}const Gd=e=>e>=0&&(Uo(e)||Pd(e))?e:Zr;function lu(e,t=!1){let r=At[e];if(r)return r;const i=xt[e]||Bd(e);return xt[e]=null,i.prepared?(r=i.prepared,i.done=!0):r=Fv(i),r&&t?(i.prepared=r,i.fs=null,i.done=!1,xt[e]=i):r&&(At[e]=r),r}function Xd(e){let t=Ii[e];if(t)return t;const r=Ir[e]||Od(e);return Ir[e]=null,t=kv(r),t&&(Ii[e]=t),t}function C_(){if(Da)return!0;const e=tn||Jt(li,Sd,"flat");tn=null;const t=Po(e);return t?(Da=t,uf=n.getUniformLocation(t,"u_vp"),!0):!1}function N_(){if(Ni)return!0;const e=rn||Jt(li,Fd,"rect");rn=null;const t=Po(e);return t?(Ni=t,df=n.getUniformLocation(t,"u_vp"),pf=n.getUniformLocation(t,"u_scale"),mf=n.getUniformLocation(t,"u_top"),hf=n.getUniformLocation(t,"u_blur_layer"),!0):!1}function I_(){if(_i)return!0;const e=Rr||Jt(Vi(),Dd,"adaptive");Rr=null;const t=Po(e);if(!t)return!1;_i=t,fn={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])fn[r]=n.getUniformLocation(t,r);return!0}function B_(){if(gi)return!0;const e=Ar||Jt(Vi(),kd,"ad_peak");Ar=null;const t=Po(e);if(!t)return!1;gi=t,ea={};for(const r of["u_bd","u_map","u_uvc","u_box"])ea[r]=n.getUniformLocation(t,r);return!0}function Dv(e,t,r,i){if(t!==6||i)return 0;const a=Math.max(c[e+8],c[e+9],c[e+10])-Math.min(c[e+8],c[e+9],c[e+10]);let o=Math.min(Math.max((c[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((c[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let f=Math.min(Math.max((a-.08)/.08,0),1);f=f*f*(3-2*f);let s=Math.min(Math.max((c[e+11]-.72)/.08,0),1);s=1-s*s*(3-2*s);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const p=Math.min(c[e+2],c[e+3]);let _=Math.min(Math.max((p-16)/12,0),1);_=_*_*(3-2*_);let m=Math.min(Math.max((p-44)/18,0),1);return m=m*m*(3-2*m),(.68+.18*m)*u*d*_*o*Math.max(l,f*s)}function Yl(e,t,r){let i=0;for(r&&e>=2.4&&(i=1);i<t&&e/(1<<i+1)>=2;)i++;const a=e/(1<<i),o=i>0?.75*(1-Math.pow(.25,i))/3+1/6:0;return{k:i,sg:Math.sqrt(Math.max(a*a-o,0))}}function zd(e,t,r){const i=Math.max(e,1);if(r===3&&t===2){const a=Math.pow(i,.3333333333333333);return Math.min(Math.pow(i,2/3),Math.max(a*1.35,i*.1015625))}return Math.pow(i,t/r)}function su(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function Lv(e,t,r){if(t<=0)return r;if(c[e+53]!==0){const i=su(t,c[e+53]);i>0&&(r[1]=Math.min(r[1],Math.max(r[1]-i,c[e+17])))}if(c[e+55]!==0){const i=su(t,c[e+55]);i>0&&(r[3]=Math.max(r[3],Math.min(r[3]+i,c[e+19])))}if(c[e+57]!==0){const i=su(t,c[e+57]);i>0&&(r[0]=Math.min(r[0],Math.max(r[0]-i,c[e+16])))}if(c[e+59]!==0){const i=su(t,c[e+59]);i>0&&(r[2]=Math.max(r[2],Math.min(r[2]+i,c[e+18])))}return r}function O_(e,t,r){const i=t===5&&c[e+7]<0,a=t===5&&c[e+22]<-.5,o=t===6&&c[e+7]<0?0:Math.abs(c[e+7]),l=t===6&&c[e+7]>=-.001&&c[e+7]<=.1&&c[e+11]<.12,f=l&&c[e+11]>.01&&o<.1?1.2:o;let s=Dv(e,t,f,l),u=s>.005,d=u?14:0,p=Math.min(Math.max((f-1.5)/1.5,0),1);p=p*p*(3-2*p);const _=Math.min(s/.1,1),m=f*(1-_*(1-p))*r;let h=0;for(m>=2.4&&(h=1);h<3&&m/(1<<h+1)>=2;)h++;u&&h===0&&r>=2&&(h=1),a&&(m>=2.5&&h<2?h=2:h===0&&m>.5&&(h=1)),h>=3&&(u=!1,s=0,d=0);const g=m/(1<<h),b=h>0?.75*(1-Math.pow(.25,h))/3+1/6:0,x=Math.sqrt(Math.max(g*g-b,0));return{isContained:i,isProgressive:a,isClearLiq:l,blur:f,dualW:s,isDual:u,dualWsp:d,sp:m,k:h,sg:x}}function Wd(e,t){return e===11&&c[t+23]===0?1:e===0&&c[t+23]===0&&c[t+22]===0?16:Gd(e)}function Pf(e,t){if(c[e+44]!==0||c[e+45]!==0||c[e+46]!==0||c[e+47]!==0)return!1;if(c[e+24]===0&&c[e+25]===0&&c[e+26]===0&&c[e+27]===0)return!0;const r=c[e+5],i=r===0||r===16;if(!i&&r!==1&&r!==11||c[e+20]!==0||c[e+23]!==0||r===0&&c[e+22]!==0||c[e+32]!==0||c[e+35]!==0||!(t>=.25&&t<=16))return!1;const a=c[e],o=c[e+1],l=c[e+2],f=c[e+3],s=c[e+60],u=c[e+61],d=c[e+62],p=c[e+63];if(!(l>0&&f>0&&s<d&&u<p&&a>=-32768&&o>=-32768&&a+l<=32768&&o+f<=32768&&s>=-32768&&u>=-32768&&d<=32768&&p<=32768))return!1;const _=(i?1:0)+.5/t+.125,m=a-s-_,h=o-u-_,g=d-(a+l)-_,b=p-(o+f)-_,x=1+2/t;for(let w=0;w<4;w++){const y=c[e+24+w];if(y===0)continue;const E=1.25*y;if(!(E>0&&E<=32768&&c[e+28+w]===1))return!1;const A=w===0||w===3?m:g,R=w<2?h:b;if(A>E||R>E)continue;const M=Math.max(E-A,0),F=Math.max(E-R,0);if(!(E>x&&M*M+F*F<(E-x)*(E-x)))return!1}return!0}function Pv(e,t){if(Dl[e]===void 0||c[t+44]!==0||c[t+45]!==0||c[t+46]!==0||c[t+47]!==0)return!1;const r=t+(R_(e)?28:24);return c[r]===0&&c[r+1]===0&&c[r+2]===0&&c[r+3]===0}function No(e,t,r){if(t===void 0)return e;const i=xt[e];return At[e]||i&&(!At[t]||r.includes(i))?e:t}function G_(e,t){const r=t<0,i=r?-t:t;if(r?Ii[i]:At[i])return!1;const a=r?Ir:xt,o=a[i]||(a[i]=r?Od(i):Bd(i));return e.push(o),!0}function X_(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==Zr)}function fu(e,t){if(t&&e.some(X_))return;const r=e.links;for(;r.length&&!(G_(e,r.shift())&&t););r.length||(e.links=null)}function qd(e,t,r=!1){if(e<=0)return[];if(Il&&Ni&&Da&&(!ce.pending||ce.prog))return an=zr,zi=t,Ot=[],Ot;if(an===zr&&zi===t){if(Ot.length){let E=0;for(let A=0;A<Ot.length;A++){const R=Ot[A];R&&!R.done&&(Ot[E++]=R)}Ot.length=E}return!ce.prog&&ce.pending&&!ce.pending.done&&!Ot.includes(ce.pending)&&Ot.push(ce.pending),Ot.links&&fu(Ot,r),Ot}const i=[];!ce.prog&&ce.pending&&!ce.pending.done&&i.push(ce.pending);let a=!1,o=!1,l=0,f=0,s=!1,u=!1,d=!1,p=!1;const _=E=>{E&&!E.done&&i.push(E)},m=[];let h=0;const g=(E,A=-1)=>{if(At[E])return;const R=1<<E;l&R||(l|=R,m.push(E)),!(h&R)&&(A<0||!Pv(E,A))&&(h|=R)},b=E=>{E>=0&&At[E]||(r?(i.links||=[]).push(E):G_(i,E))},x=E=>{if(Ii[E])return;const A=1<<E;f&A||(f|=A,b(-E))},w=E=>{_i||(Rr||(Rr=Jt(Vi(),Dd,"adaptive")),d||(d=!0,_(Rr))),E&&!gi&&(Ar||(Ar=Jt(Vi(),kd,"ad_peak")),p||(p=!0,_(Ar)))},y=v.env("INVAR_BLUR_FUSED")!=="0"&&!(We&&J===0);for(let E=0;E<e;E++){const A=E*L,R=Math.round(c[A+5]);if(R===12)continue;if(R===14){const F=Math.abs(c[A+7]);if(F>0){const{k:S,sg:k}=Yl(F*t,3,!1);S>=1&&x(1),k>.3&&x(2)}continue}const M=c[A+20]|0;if(R===8){g(8);const F=c[A+7]*t;if(F>.25){const{k,sg:P}=Yl(F,2,!0);k>=1&&x(1),P>.3&&x(2)}const S=xp(E,e);for(let k=E+1;k<=E+S;k++){const P=Math.round(c[k*L+5]);P===5||P===6||P===8||P===9||P===12||P===14||P===15||(c[k*L+20]|0)<0||g(Uo(P)?P:Zr)}E+=S}else if(R===15)g(4);else if(M<0){if(R===6?g(ou(A),A):g(Gd(R)),R===5||R===6){const F=O_(A,R,t);if(F.isDual){x(1);const S=(F.dualWsp>0?F.dualWsp:14)*t/8,k=.75*(1-1/64)/3+1/6,P=Math.sqrt(Math.max(S*S-k,0));F.k===1&&P>=Xf&&y&&x(8),P>.3&&x(6),F.sg>(F.k>0?.55:.3)&&x(2),x(5)}else if(F.isProgressive){(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0)&&x(3);let S=0;for(let k=1;k<=F.k;k++){x(1);const P=zd(F.sp,k,F.k),H=S+.75*(1<<2*k-2),N=Math.max(P*P-H,0),I=Math.sqrt(N)/(1<<k);I>.3&&(y&&I<=ap&&x(7),(!y||I>op)&&x(2)),S=Math.max(H,P*P)}x(4)}else{const S=F.isContained&&(c[A+4]!==0||c[A+24]>0||c[A+25]>0||c[A+26]>0||c[A+27]>0||c[A+44]>0||c[A+45]>0||c[A+46]>0||c[A+47]>0);S&&x(3),F.k>=2&&!S&&F.sg>.3&&(F.k>=3||F.sg>=Xf)&&y?(x(8),F.k>=3&&x(1)):F.k>=1&&x(1),F.sg>.3&&x(2)}if(dr>0&&R===6&&c[A+14]<-.5&&!(c[A+7]<=.1&&c[A+11]<.12)){const S=.2126*c[A+8]+.7152*c[A+9]+.0722*c[A+10];w(c[A+11]>=.05&&S<.35)}}}else if(R===6)g(Zr);else if(M===0&&R===0&&Zf(E))!Ni&&!s&&(s=!0,rn||(rn=Jt(li,Fd,"rect")),_(rn));else{const F=M===0?Wd(R,A):Gd(R);M===0&&F===16&&Pf(A,t)?a=!0:M===0&&F===1&&Pf(A,t)?o=!0:g(F,M===0&&F!==Fa?A:-1),M===0&&R===0&&!Da&&!u&&(u=!0,tn||(tn=Jt(li,Sd,"flat")),_(tn))}}for(const E of m)b(h&1<<E?E:No(E,Dl[E],i));if(a&&!(l&65536)&&b(No(16,ka,i)),o&&!(l&2)&&b(No(1,od,i)),i.links&&fu(i,!0),!Il){let E=!_i||!gi;if(!E){for(const A of Av)if(!At[A]){E=!0;break}}if(!E){for(let A=1;A<=Mn;A++)if(!Ii[A]){E=!0;break}}E||(Il=!0)}return an=zr,zi=t,Ot=i,i}const Kd=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),Zt=()=>Kd(Cl),jl=()=>!!(n&&typeof n.fenceSync=="function"&&typeof n.getSyncParameter=="function"&&n.SYNC_GPU_COMMANDS_COMPLETE===37143&&n.SYNC_STATUS===37140&&n.UNSIGNALED===37144&&n.SIGNALED===37145);function Io(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return n.flush(),Ia.push(e),e}catch{}return Un(e,!0),e}function Un(e,t){if(e.sync){try{n.deleteSync(e.sync)}catch{}e.sync=null;const r=Ia.indexOf(e);r>=0&&Ia.splice(r,1)}e.signaled=!0,e.failed=t}function Bo(e){if(!e||e.signaled)return!0;let t;try{t=n.getSyncParameter(e.sync,n.SYNC_STATUS)}catch{}return t===n.UNSIGNALED?!1:(Un(e,t!==n.SIGNALED),!0)}function cu(e){if(Zt()||!jl()||!e||!e.length)return;let t=null;for(let i=0;i<e.length;i++){const a=e[i];a&&!a.done&&!a.fence&&(t||(t=[]),t.push(a))}if(!t)return;const r=Io();for(let i=0;i<t.length;i++)t[i].fence=r}function Hd(e){return!e||e.done?!0:(e.ready=Zt()?!!n.getProgramParameter(e.p,Cl.COMPLETION_STATUS_KHR):Bo(e.fence),e.ready)}let Vd=!1,uu=null;function z_(){!Vd||J!==0||(Vd=!1,uu&&Un(uu,!1),uu=Zt()&&jl()&&Uf()?Io():null)}function Yd(e){return Hd(e)?!e||e.done||J!==0||Bo(uu):!1}function jd(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(J===0&&(Vd=!0),r.idx!==void 0?lu(r.idx):r.postMode!==void 0?Xd(r.postMode):r.label==="rect"?N_():r.label==="flat"?C_():r.label==="adaptive"?I_():r.label==="ad_peak"?B_():r.label==="veil"&&ug())}}function $d(){return!!((Zt()||jl()&&typeof requestIdleCallback=="function")&&ft<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function W_(e){return e===0&&Ce.nonKhrEligible&&Ce.items===Ud&&!We}function Uf(){return!!((Zt()||jl())&&ft<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!bi&&yn===null)}function q_(){return!Zt()&&jl()&&Uf()&&typeof n.flush=="function"&&typeof n.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!n.isContextLost()}function K_(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function Uv(){if(!q_())return null;try{const e=v.renderInfo();if(typeof e=="string"&&U_.test(e))return K_();J===0&&Ce&&typeof e=="string"&&Ev.test(e)&&(Ce.nonKhrEligible=!0)}catch{}return null}function $l(){return document.hidden||gd||xd||window.closed}function cr(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function Cv(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},i=()=>{e.turn===r&&(e.unlocked=!0,cr(e))};try{const a=globalThis.navigator?.locks;return a?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||i()},Lf),a.request(Rv,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return i();if($l()||t.done||Rn()?.isContextLost()){cr(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(i,Lf)}catch{return i()}return new Promise(f=>{r.release=f})}).catch(i),!1):(i(),!0)}catch{return i(),!0}}function Nv(e,t){const r=e.find(X_);if(!r)return!1;if(!Cv(t,r))return!0;const i=r.postMode!==void 0,a=!i&&!r.prepared&&(Pd(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=i?Xd(r.postMode):lu(r.idx,a);if(n.isContextLost())return!1;try{if(o&&Bi&&Ul&&Ae&&H_(r,o,i,a)&&!n.isContextLost()){const l=Io();if(!l.failed)return l.draw=!0,l.vertexOnly=a,t.fence=l,t.started=performance.now(),!0}}catch{}return We=null,!1}finally{t.fence||cr(t)}}function H_(e,t,r,i,a=!1){let o,l=!0;try{if(n.activeTexture(n.TEXTURE0),a&&!r){if(kn||(kn=Tu(n.RGBA8,1,1,!0)),o=kn,!o)return!1;l=!1,n.bindFramebuffer(n.FRAMEBUFFER,o.fb)}else if(o=Tu(r?n.RGB10_A2:n.RGBA8,1,1,!0),!o)return!1;n.bindTexture(n.TEXTURE_2D,Ae),n.bindTexture(n.TEXTURE_2D_ARRAY,yr);for(let u=1;u<=5;u++)n.activeTexture(n.TEXTURE0+u),n.bindTexture(n.TEXTURE_2D,Ae);if(n.bindVertexArray(Bi),n.disable(n.SCISSOR_TEST),r){n.disable(n.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),Ye({t:Ae,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}n.enable(n.BLEND),n.viewport(0,0,1,1);const f=new Float32Array(L);f.set([0,0,1,1,0,Pd(e.kind)?6:e.kind,0,1,1,1,1,1]),f.set([0,0,1,1],16),st!==t.p&&(St(t.p),st=t.p),ig(f);const s=t.u;n.uniform2f(s.u_vp,1,1),n.uniform1f(s.u_scale,1),n.uniform1f(s.u_top,1);try{i&&n.enable(n.RASTERIZER_DISCARD),n.drawArraysInstanced(n.TRIANGLES,0,6,1)}finally{i&&n.disable(n.RASTERIZER_DISCARD),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Fn||Ae)}return!0}finally{o&&l&&(n.deleteFramebuffer(o.fb),n.deleteTexture(o.t)),Wf(),n.bindTexture(n.TEXTURE_2D,null),vi()}}function Oo(){return Mt=!0,ct=!0,V_(J,nn),!1}function V_(e,t){if(j||It)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:a=>ae[e]&&!ae[e].closed&&typeof ae[e].win.requestAnimationFrame=="function"?ae[e].win.requestAnimationFrame(a):0;if(!r)return;const i=r(()=>{let a=!1;me(e,()=>{if(!(j||nn!==t||It!==i)){if(It=0,!n||!un||n.isContextLost&&n.isContextLost()){e===0&&cr(We),or=0,Mo=0,Xi=!1,Mt=!1,a=!0;return}Am(!0)&&Zd(),!It&&!Mt&&(a=!0)}}),a&&Mi()});It=i}function Xt(e,t,r){if(Oi)return;const i=a=>{me(e,()=>{nn===t&&(Oi=0,Pa=!1,Iv(e,t,a))})};r>0?typeof setTimeout=="function"&&(Pa=!1,Oi=setTimeout(i,r)):typeof requestIdleCallback=="function"?(Pa=!0,Oi=requestIdleCallback(i,{timeout:yv})):typeof setTimeout=="function"&&(Pa=!1,Oi=setTimeout(i,Co))}function Cn(){Ce&&(Ce.nonKhrEligible=!1),ke&&ke.drawFence&&Un(ke.drawFence,!0),ke=null,jt=0,iu(kn,n),Mi(!0)}function Qd(){for(const e of Uc)if(At[Dl[e]]&&!At[e]&&!xt[e])return e;return-1}function Jd(e,t){return Ce.cursor<t||e&&Qd()>=0}function du(){iu(kn,n),La=!1}function Iv(e,t,r){if(j||!n||!Ce||nn!==t||!$d()||n.isContextLost&&n.isContextLost()){Vl();return}const i=!Zt();if(i){if(!W_(e)){Cn();return}if(It||Mt){La=!1;return}}else if(It){Xt(e,t,Nd);return}const a=i?Math.min(Ce.items.length,k_):Ce.items.length;if(ke&&ke.phase!=="draw"){if(ke.phase==="drawWait"){const d=ke.drawFence;let p=!1;try{p=Bo(d)}catch{Cn(),Vl();return}if(!d||d.failed){Cn();return}if(!p){if(++jt>=P_){Cn();return}Xt(e,t,jt>=L_?D_:Co);return}ke=null,jt=0,Jd(i,a)?(Gi=typeof requestIdleCallback=="function",Xt(e,t,Cd)):du(),Mi(!0);return}const u=ke.type==="kind"?xt[ke.idx]:ke.type==="post"?Ir[ke.mode]:ke.peak?Ar:Rr;if(u&&u===ke.pend&&!u.done){let d=!1;try{d=Hd(u)}catch{Cn(),Vl();return}if(i&&(!u.fence||u.fence.failed)){Cn();return}if(!d){if(++jt>=P_){i&&Cn();return}Xt(e,t,jt>=L_?D_:Co);return}if(i&&ke.type==="kind"&&!At[ke.idx]){ke.phase="draw",jt=0,Gi=typeof requestIdleCallback=="function",Xt(e,t,0);return}}else if(i&&ke.pend?.fence?.failed){Cn();return}ke=null,jt=0,Jd(i,a)?(Gi=typeof requestIdleCallback=="function",Xt(e,t,Cd)):i&&du(),Mi(!0);return}if(Gi&&(Gi=!1,typeof requestIdleCallback=="function")){Xt(e,t,0);return}const o=u=>{if((Ce.retries=(Ce.retries||0)+1)>=wv){La=!1,Ce.retries=0;return}Xt(e,t,u)};if(i){if(!r||typeof r.timeRemaining!="function"){Xt(e,t,0);return}if($l()||r.didTimeout||r.timeRemaining()<vv){o(za);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!i&&!Ce.checked){try{if(U_.test(v.renderInfo()))return}catch{return}Ce.checked=!0}if(gt.size||l<Ce.wheelUntil){i?o(za):Xt(e,t,za);return}const f=l-gf;if(i&&f<za){o(Math.ceil(za-Math.max(0,f)));return}if(!i&&f>0&&f<Nd){Xt(e,t,Math.ceil(Nd-f));return}if(i&&ke&&ke.phase==="draw"){if(bi){o(za);return}const{idx:u,pend:d}=ke;if(At[u]||!xt[u]||xt[u]!==d){ke=null,jt=0,Jd(i,a)?(Gi=typeof requestIdleCallback=="function",Xt(e,t,Cd)):du(),Mi(!0);return}try{const p=lu(u);if(!n||n.isContextLost()){Cn();return}if(p&&Bi&&Ul&&Ae&&H_(d,p,!1,!1,!0)&&!n.isContextLost()){const _=Io();if(!_.failed&&_.sync){ke.phase="drawWait",ke.drawFence=_,jt=0,Ce.retries=0,Xt(e,t,Co);return}}}catch{}Cn();return}const s=()=>{if(!i&&typeof n.flush=="function")try{n.flush()}catch{}};for(;;){const u=Ce.cursor<a?-1:i?Qd():-1;if(Ce.cursor>=a&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Ce.items[Ce.cursor++];if(d.type==="kind"){let p=d.idx;if(u<0&&p===16&&(!At[ka]||At[0]||xt[0]||At[16]||xt[16])&&(p=0),At[p]||xt[p])continue;const _=Bd(p);if(xt[p]=_,i){if(cu([_]),!_.fence||_.fence.failed||!_.fence.sync){Cn();return}Ce.retries=0}else s();ke={type:"kind",idx:p,pend:_},jt=0,Xt(e,t,Co);return}else if(d.type==="post"){if(Ii[d.mode]||Ir[d.mode])continue;const p=Od(d.mode);Ir[d.mode]=p,s(),ke={type:"post",mode:d.mode,pend:p},jt=0,Xt(e,t,Co);return}else{if(d.peak?gi||Ar:_i||Rr)continue;const p=d.peak?Ar=Jt(Vi(),kd,"ad_peak"):Rr=Jt(Vi(),Dd,"adaptive");s(),ke={type:"ad",peak:d.peak,pend:p},jt=0,Xt(e,t,Co);return}}i&&du()}function Zd(){j||!So||!Ce||La||!$d()||!Zt()&&(!W_(J)||It||Mt||Ce.cursor>=k_&&!ke&&Qd()<0)||(La=!0,Xt(J,nn,za))}let kr=null;function ep(e){kr&&kr.u.u_img_mips&&n.uniform1i(kr.u.u_img_mips,e>0?e:1)}function Go(e,t){let r=Math.max(e,t)|0,i=1;for(;r>1&&i<16;)r>>=1,i++;return i}function pu(){return Ge&&$e&&De&&$e===De[0].fb?le[1]:0}function Y_(){return $e!=null&&(Dr.includes($e)||De&&$e===De[0].fb)?1:0}function Ql(e){const t=lu(e);if(!t)return;kr=t;const r=t.gen!==mt,i=!!t.u.u_ad_cur&&t.adCurSent!==dn;if(st===t.p&&!r&&!i)return;if(st!==t.p&&(st=t.p,St(t.p)),!r){i&&(t.adCurSent=dn,n.uniform1i(t.u.u_ad_cur,dn));return}t.gen=mt;const a=t.u,o=Ln(),l=Pn(),f=si();if(a.u_vp&&n.uniform2f(a.u_vp,qa>0?qa:o/f,Ka>0?Ka:l/f),a.u_origin&&n.uniform2f(a.u_origin,Xo,zo),a.u_scale&&n.uniform1f(a.u_scale,f),a.u_blur_layer&&n.uniform1i(a.u_blur_layer,Y_()),a.u_gamut){const s=Qe?1:0;n.uniform1f(a.u_gamut,s),t.gamutSent=s}a.u_top&&n.uniform1f(a.u_top,Ha>0?Ha:l-pu()),a.u_map&&n.uniform4fv(a.u_map,Ct),a.u_uvc&&n.uniform4fv(a.u_uvc,_t),a.u_gb&&n.uniform4fv(a.u_gb,Of),a.u_shape&&n.uniform4fv(a.u_shape,rp),a.u_rad&&n.uniform4fv(a.u_rad,np),a.u_n&&n.uniform1i(a.u_n,Gf),a.u_through&&n.uniform1f(a.u_through,mi),a.u_glight&&n.uniform2f(a.u_glight,Math.cos(tr),Math.sin(tr)),a.u_ad_box&&n.uniform4fv(a.u_ad_box,xi),a.u_ad_n&&n.uniform1i(a.u_ad_n,ss),a.u_ad_cur&&(t.adCurSent=dn,n.uniform1i(a.u_ad_cur,dn))}let tp=0;function j_(){tp||typeof setTimeout!="function"||(tp=setTimeout(()=>{tp=0,mh()},yb))}function mu(e,t){Tt(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let i=e.isContextLost()===!0;for(let a=0;a<8&&!i;a++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;i=!0}return i?(e.deleteTexture(r),Tt(e),j_(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function Wa(){if(n=i_(Q).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!n)throw new Error("WebGL2 is required to run this application.");nw(n),Ld(),Cl=n.getExtension("KHR_parallel_shader_compile"),Ce={items:M_,cursor:0,checked:!1,wheelUntil:0},fd=n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)|0||256,gp.delete(n);try{const e=wg();e&&gp.set(n,e)}catch{}Re=null,nt=null,it=!1,Lr=!1,At=new Array(oi).fill(null),Ii=new Array(Mn+1).fill(null),Il=!1,Da=null,uf=null,qf=-1,Kf=-1,Ni=null,df=pf=mf=hf=null,_i=null,gi=null,Nl=null,sd=null,kr=null,bd={},fn={},ea={},li=ru(n.VERTEX_SHADER,v_),rn=Jt(li,Fd,"rect"),tn=Jt(li,Sd,"flat"),ce=xu(),mt++,st=null,cs(),_f=null,$i=n.getParameter(n.MAX_TEXTURE_SIZE)|0||2048,Bi=n.createVertexArray(),n.bindVertexArray(Bi),Cc=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,Cc),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,12,0),n.vertexAttribDivisor(0,0),Fn=null,Pl=0,Ul=tg(16,1),n.activeTexture(n.TEXTURE0),yr=mu(n,Vt),Ae=n.createTexture(),n.bindTexture(n.TEXTURE_2D,Ae),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,1,1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),go=!1,_o=!1,Qe=0,Rl()}let ye=null,Yi=0,ji=0,dt=null,bt=null,Nn=0,In=0,Xo=0,zo=0,qa=0,Ka=0,Ha=0;const hu=4,$_=8,Bv=64;function Ov(e,t){const r=Math.min(t-1,e+$_+1);for(let i=e+1;i<=r;i++){const a=Math.round(c[i*L+5]);if(a===15)return i>e+1;if(a!==0||c[i*L+20]!==0)return!1}return!1}function Q_(e){if(!(c[e+18]<c[e+16]||c[e+19]<c[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(c[e+t]))return!1;for(let t=40;t<L;t++)if(c[e+t]!==0)return!1;return!0}function J_(e,t,r=!1){const i=Math.min(t-1,e+(r?Bv:$_)+1);for(let a=e+1;a<=i;a++){const o=a*L,l=Math.round(c[o+5]);if(l===15){if(r){for(let s=40;s<60;s++)if(c[o+s]!==0)return-1}return a}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||c[o+20]!==0)return-1}return-1}let ln=[null,null,null,null],Dr=[null,null,null,null],Cf=0,Nf=0,De=null,Bn=0,On=0,ur=null;function Z_(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const i=r*L;if(c[i+5]!==0&&c[i+5]!==2||c[i+23]!==0||c[i+32]!==0||c[i+35]!==0)return null}return new Uint32Array(c.buffer,c.byteOffset+(e+1)*L*4,(t-e-1)*L)}function eg(e,t,r,i,a){const o=r/a,l=i/a,f=Math.fround(a);if(e.length!==t.length||t.length%L!==0)return!1;const s=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let p=0;p<t.length;p+=L){const _=u[p+60]!==0||u[p+61]!==0||u[p+62]!==0||u[p+63]!==0,m=s[p+60]!==0||s[p+61]!==0||s[p+62]!==0||s[p+63]!==0,h=u[p+44]!==0||u[p+45]!==0||u[p+46]!==0||u[p+47]!==0,g=s[p+44]!==0||s[p+45]!==0||s[p+46]!==0||s[p+47]!==0;if(_!==m||h!==g)return!1;for(let b=0;b<L;b++){const x=s[p+b],w=u[p+b];if(Number.isNaN(x)||Number.isNaN(w))return!1;if(b===0){if(!(Math.abs(w-(x+o))<=d))return!1}else if(b===1){if(!(Math.abs(w-(x+l))<=d))return!1}else if(b>=16&&b<=19){const y=b&1?l:o;if(Math.abs(x)>=1e8){if(t[p+b]!==e[p+b])return!1}else{if(!(Math.abs(w-(x+y))<=d))return!1;const E=b&1?i:r,A=x*a,R=w*a,M=b<18,F=M?Math.ceil:Math.floor;if(F(R-.5)-F(A-.5)!==E)return!1;const S=Math.round(A-.5);if(Math.abs(A-(S+.5))<.001||Math.abs(R-(Math.floor(R)+.5))<.001)for(let k=-1;k<=1;k++){const P=Math.fround((S+k+.5)/f),H=Math.fround((S+E+k+.5)/f);if((M?P>=x:P<=x)!=(M?H>=w:H<=w))return!1}}}else if(b>=40&&b<=43){const y=b&1?l:o;if(h){if(Math.abs(x)>=1e8){if(t[p+b]!==e[p+b])return!1}else if(!(Math.abs(w-(x+y))<=d))return!1}else if(t[p+b]!==e[p+b]&&!(Math.abs(w-(x+y))<=d))return!1}else if(b>=60&&b<=63){if(_){const y=b&1?l:o;if(Math.abs(x)>=1e8){if(t[p+b]!==e[p+b])return!1}else if(!(Math.abs(w-(x+y))<=d))return!1}}else if(b===33||b===34){const y=b===33?o:l;if(t[p+b]!==e[p+b]&&!(Math.abs(w-(x+y))<=d))return!1}else if(b===52||b===54||b===56||b===58){const y=b===56||b===58?o:l;if(u[p+b+1]!==0||s[p+b+1]!==0){if(!(Math.abs(w-(x+y))<=d))return!1}else if(t[p+b]!==e[p+b])return!1}else if(t[p+b]!==e[p+b])return!1}}return!0}function Gv(e,t,r,i){const a=ur;if(!a||a.gamutP3!==(Qe?1:0)||a.tw!==t||a.th!==r||a.sc!==i||a.sigma!==e.sigma||a.w!==e.w||a.h!==e.h||a.blPyW!==Bn||a.blPyH!==On||!De?.[a.k]?.t||a.k!==Yl(e.sigma*i,3,!1).k||a.bits.length!==e.bits.length)return!1;if(a.px0===e.px0&&a.py0===e.py0&&a.pb0===e.pb0){for(let s=0;s<a.bits.length;s++)if(a.bits[s]!==e.bits[s])return!1;return!Hf()}if(v.env("INVAR_BLUR_SHIFT")==="0"||!(i>0))return!1;const o=e.px0-a.px0,l=e.py0-a.py0;return e.pb0-a.pb0!==-l?!1:eg(a.bits,e.bits,o,l,i)&&!Hf()}let $i=2048;function tg(e,t){const r=n.createTexture();return n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA32F,e,t),r}const rg=new WeakMap;function St(e){n.useProgram(e),_f=e}function ng(e){const t=_f;if(!t)return;let r=rg.get(t);if(!r){const i=n.getUniformLocation(t,"u_inst");i&&n.uniform1i(i,6),r={loc:n.getUniformLocation(t,"u_base_inst"),sent:-1},rg.set(t,r)}r.loc&&r.sent!==e&&(n.uniform1i(r.loc,e),r.sent=e)}function ig(e){n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Ul),n.texSubImage2D(n.TEXTURE_2D,0,0,0,16,1,n.RGBA,n.FLOAT,e,0),ng(0)}const et=new Float32Array(L);function If(e,t){if(!(De&&Bn>=e&&On>=t)){if(ur=null,De&&n)for(const r of De)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Bn=Math.min(Math.max(Ln(),e),Math.ceil(Math.max(e,Bn)/256)*256),On=Math.min(Math.max(Pn(),t),Math.ceil(Math.max(t,On)/256)*256),De=[];for(let r=0;r<4;r++)De.push(Gn(n.RGBA8,Bn+(1<<r)-1>>r,On+(1<<r)-1>>r));De.push(Gn(n.RGBA8,Bn,On));for(let r=1;r<4;r++)De.push(Gn(n.RGBA8,De[r].w,De[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function ag(e){return e>0?De[4+e]:De[4]}function Xv(e,t,r){if(Cf!==t||Nf!==r){if(n)for(let i=0;i<hu;i++)ln[i]&&(n.deleteTexture(ln[i]),ln[i]=null),Dr[i]&&(n.deleteFramebuffer(Dr[i]),Dr[i]=null);else ln=[null,null,null,null],Dr=[null,null,null,null];Cf=t,Nf=r}if(!ln[e]){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),ln[e]=i,Dr[e]=a}}let vt=ld(),Jl=0,sn=new Int32Array(256),Ft=new Int32Array(64);const Qi=[0,0,0,0];let Ji=0,Zi=0,Zl=0;const og=new Float32Array(32),lg=new Float32Array(32),zv=new Float32Array(36),Bf=new Float32Array(36);let Va=0;const Ct=new Float32Array(4),_t=new Float32Array(4),Of=new Float32Array(4),rp=new Float32Array(32),np=new Float32Array(32);let Gf=0,mi=0,_u=!1;function Gn(e,t,r){const i=n.createTexture();n.bindTexture(n.TEXTURE_2D,i),n.texStorage2D(n.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const a=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,i,0),{t:i,fb:a,w:Math.max(1,t),h:Math.max(1,r),format:e}}const ip=180,Xf=1.5,ap=3.5,sg=32768,op=1.45,wt=16,gu=32,Wv=.42,qv=64,hi=32,fg=.09,cg=.5;function lp(){const e=[];for(let t=0;t<wt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let _i=null,fn={},gi=null,ea={},ta=[null,null],ra=[null,null],na=null,Wo=null,qo=0,Ke=lp(),es=0,cn=0,ia=!1,Ya=0,ts=0,dr=1,rs=0,ns=!1,is=!1;function xu(){const e=[];for(let t=0;t<hi;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ce=xu();function Kv(){for(const e of ce.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function Hv(){if(!ce.tex[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,hi,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),ce.tex[e]=t,ce.fb[e]=r}ce.cur=0}}function ug(){if(ce.prog)return;const e=ce.pending;ce.pending=null;const t=Po(e||Jt(Vi(),A_,"veil"));if(t){ce.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ce.U[r]=n.getUniformLocation(t,r)}}function sp(e,t){if(dr<0)return;if(dr===0){for(let i=0;i<e;i++){const a=i*L;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||!(c[a+6]>0))continue;const l=ce.slots.findIndex(f=>f.who===c[a+6]);l>=0&&(c[a+6]=-(l+1),qt=-1)}return}let r=!1;for(let i=0;i<e;i++){const a=i*L;if(c[a+23]>=0)continue;const o=Math.round(c[a+5]);if(o!==2&&o!==7||c[a+6]===0)continue;if(c[a+6]<0){const s=Math.round(-c[a+6])-1;s>=0&&s<hi&&(ce.slots[s].seen=t);continue}r=!0;const l=c[a+6];let f=ce.slots.findIndex(s=>s.who===l);if(f<0){let s=1/0;for(let u=0;u<hi;u++){const d=ce.slots[u];if(d.who===0){f=u;break}d.seen!==t&&d.seen<s&&(s=d.seen,f=u)}if(f<0)continue;Object.assign(ce.slots[f],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ce.slots[f].seen=t,c[a+6]=-(f+1),qt=-1}r&&!ht()&&(!ce.prog&&!ce.pending&&(ce.pending=Jt(Vi(),A_,"veil")),Hv())}function Vv(e,t,r,i,a,o,l=null){if(dr<=0||!dt||!ce.tex[0])return;const f=c[e*L+20];let s=!1,u=!1;for(let d=t;d<r;d++){const p=d*L,_=Math.round(c[p+5]);if((_===5||_===6)&&c[p+20]<0&&c[p+20]!==f){if(!l)break;u=!0;continue}if(_!==7||c[p+23]>=0||c[p+6]>=0)continue;const m=l?l[d]:0;if(u?m!==(f|0):m<0)continue;const h=Math.round(-c[p+6])-1;if(h<0||h>=hi)continue;const g=ce.slots[h];if(g.updated===o)continue;if(!s){if(!ce.prog&&(ug(),!ce.prog))return;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,ce.fb[ce.cur]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.fb[1-ce.cur]),n.blitFramebuffer(0,0,hi,1,0,0,hi,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ce.fb[1-ce.cur]),n.viewport(0,0,hi,1),n.enable(n.SCISSOR_TEST),St(ce.prog),st=ce.prog,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,dt),n.uniform1i(ce.U.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ce.tex[ce.cur]),n.uniform1i(ce.U.u_prev,1),n.uniform4fv(ce.U.u_map,Ct),n.uniform4fv(ce.U.u_uvc,_t),s=!0}const[b,x,w,y]=Ll(c,p);n.scissor(h,0,1,1),n.uniform4f(ce.U.u_box,b,x,w,y),n.uniform4f(ce.U.u_ink,c[p+8],c[p+9],c[p+10],1),n.uniform4f(ce.U.u_param,g.isNew?1:0,a,h,fg),n.drawArrays(n.TRIANGLES,0,3),g.isNew?g.settleLeft=0:i?g.settleLeft=cg:g.settleLeft=Math.max(g.settleLeft-a,0),g.isNew=!1,g.updated=o,g.cx=b,g.cy=x,g.hx=w,g.hy=y}return s&&(ce.cur=1-ce.cur),s}function Yv(e,t){let r=!1;for(let i=0;i<hi;i++){const a=ce.slots[i];if(a.who!==0){if(e&&a.seen!==t){Object.assign(a,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}a.settleLeft>0&&(r=!0)}}return r}let ja=0,as=0,os=0,ls=0,un=!1;const xi=new Float32Array(wt*4);let ss=0,dn=0,fs=0,$a=!1;function jv(){for(let e=0;e<wt;e++){const t=Ke[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}es=0,ia=!1,ss=0,dn=0}function $v(){if(!ta[0]){for(let e=0;e<2;e++){const t=n.createTexture();n.bindTexture(n.TEXTURE_2D,t),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,wt,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const r=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,r),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,t,0),ta[e]=t,ra[e]=r}qo=0}}function Qv(){if(na)return;const e=n.createTexture();n.bindTexture(n.TEXTURE_2D,e),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,gu,wt),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const t=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,t),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0),na=e,Wo=t}function fp(){if(dr<0){ss=0;return}let e=0;for(let t=0;t<wt;t++){const r=Ke[t];r.active?(xi[t*4]=r.cx,xi[t*4+1]=r.cy,xi[t*4+2]=r.hx,xi[t*4+3]=r.hy,e=t+1):(xi[t*4]=-1e9,xi[t*4+1]=-1e9,xi[t*4+2]=-1e9,xi[t*4+3]=-1e9)}ss=e}function dg(e,t,r,i,a,o,l,f=!1,s=null){if(dr<=0||o<0)return[];const u=e*L;if(Math.round(c[u+5])!==6)return[];const p=c[u+23]>0,_=[];if(p){const g=c[u+7]<=.1&&c[u+11]<.12;if(c[u+14]<-.5&&!g){const x=.2126*c[u+8]+.7152*c[u+9]+.0722*c[u+10];_.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:c[u+11]>=.05&&x<.35?c[u+11]>.42?2:1:0,isInverting:c[u+6]<0?1:0,tintA:Math.min(Math.max(c[u+11],0),1)})}}else{const g=c[u+20];for(let b=e;b<t&&_.length<wt;b++){const x=b*L;if(c[x+20]!==g||Math.round(c[x+5])!==6||c[x+23]>0)continue;const w=c[x+7]<=.1&&c[x+11]<.12;if(!(c[x+14]<-.5)||w)continue;const E=.2126*c[x+8]+.7152*c[x+9]+.0722*c[x+10];_.push({cx:c[x]+c[x+2]*.5,cy:c[x+1]+c[x+3]*.5,hx:Math.max(c[x+2]*.5,1),hy:Math.max(c[x+3]*.5,1),isDark:c[x+11]>=.05&&E<.35?c[x+11]>.42?2:1:0,isInverting:c[x+6]<0?1:0,tintA:Math.min(Math.max(c[x+11],0),1)})}}const m=r&&r.through?1:0,h=[];for(const g of _){let b=-1,x=0,w=!1;for(let R=0;R<wt;R++){const M=Ke[R];if(M.active&&M.seenSerial===l&&M.isDark>0==g.isDark>0&&Math.hypot(g.cx-M.cx,g.cy-M.cy)<=2){b=R,(M.isDark!==g.isDark||M.isInverting!==g.isInverting||Math.abs(M.tintA-g.tintA)>.002||M.through!==m)&&(M.isDark=g.isDark,M.isInverting=g.isInverting,M.tintA=g.tintA,M.through=m,w=!0);break}}if(b<0){let R=qv+.001;for(let F=0;F<wt;F++){const S=Ke[F];if(!S.active||S.seenSerial===l||S.isDark>0!=g.isDark>0)continue;const k=Math.hypot(g.cx-S.cx,g.cy-S.cy);k<=R&&(R=k,b=F)}if(b<0){for(let S=0;S<wt;S++)if(!Ke[S].active){b=S;break}if(b<0){let S=1/0;for(let k=0;k<wt;k++)Ke[k].seenSerial!==l&&Ke[k].seenSerial<S&&(S=Ke[k].seenSerial,b=k);b<0&&(b=0)}x=1;const F=Ke[b];F.active=!0,F.isDark=g.isDark,F.isInverting=g.isInverting,F.through=m,F.tintA=g.tintA,F.lastBd=null,F.settleLeft=0,F.updatedSerial=0}else(Ke[b].isDark!==g.isDark||Ke[b].isInverting!==g.isInverting||Math.abs(Ke[b].tintA-g.tintA)>.002||Ke[b].through!==m)&&(Ke[b].isDark=g.isDark,Ke[b].isInverting=g.isInverting,Ke[b].through=m,Ke[b].tintA=g.tintA,w=!0);const M=Ke[b];M.cx=g.cx,M.cy=g.cy,M.hx=g.hx,M.hy=g.hy,M.seenSerial=l}const y=Ke[b];if(!x&&!w&&y.updatedSerial===l)continue;const E=s&&y.lastKey?s!==y.lastKey:y.lastBd!==a,A=i||w||!f&&E;y.lastKey=s,(x||A||y.settleLeft>0)&&(x||y.tintA>=.88?y.settleLeft=0:A?y.settleLeft=Wv:y.settleLeft=Math.max(0,y.settleLeft-o),y.lastBd=a,y.updatedSerial=l,h.push({sid:b,isNew:x,isDark:y.isDark,isInverting:y.isInverting,through:y.through,tintA:y.tintA,cx:y.cx,cy:y.cy,hx:y.hx,hy:y.hy}))}return h}function pg(e,t,r,i,a){let o=a?0:dn;if(dr>=0&&e<t){const l=e*L;if(Math.round(c[l+5])===6){const f=c[l+23]>0,s=f?e+1:t;for(let u=e;u<s;u++){const d=u*L;if(Math.round(c[d+5])!==6||!f&&c[d+23]>0)continue;const p=c[d+7]<=.1&&c[d+11]<.12;if(c[d+14]>=-.5||p)continue;const _=.2126*c[d+8]+.7152*c[d+9]+.0722*c[d+10],m=c[d+11]>=.05&&_<.35?c[d+11]>.42?2:1:0,h=f?(r[0]+r[2])*.5:c[d]+c[d+2]*.5,g=f?(r[1]+r[3])*.5:c[d+1]+c[d+3]*.5;let b=-1;for(let x=0;x<wt;x++){const w=Ke[x];if(w.active&&(dr===0||w.seenSerial===i)&&w.isDark>0==m>0&&Math.hypot(h-w.cx,g-w.cy)<=2){b=x;break}}if(b>=0){for(let x=0;x<wt;x++)o&1<<x&&Ke[x].active&&Math.hypot(h-Ke[x].cx,g-Ke[x].cy)<=2&&(o&=~(1<<x));o|=1<<b}}}}return o!==dn?(dn=o,!0):!1}function Jv(e,t){if(!e.length||!dt||!I_())return;$v();const r=qo,i=1-r,a=e.some(l=>l.isDark>0);n.disable(n.BLEND),n.disable(n.SCISSOR_TEST);let o=!1;if(a&&B_()){Qv(),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Ae),n.bindFramebuffer(n.FRAMEBUFFER,Wo),n.viewport(0,0,gu,wt),n.enable(n.SCISSOR_TEST),St(gi),st=gi,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,dt),n.uniform1i(ea.u_bd,0),n.uniform4fv(ea.u_map,Ct),n.uniform4fv(ea.u_uvc,_t);for(const l of e)l.isDark<=0||(n.scissor(0,l.sid,gu,1),n.uniform4f(ea.u_box,l.cx,l.cy,l.hx,l.hy),n.drawArrays(n.TRIANGLES,0,3));n.disable(n.SCISSOR_TEST),o=!0}n.bindFramebuffer(n.READ_FRAMEBUFFER,ra[r]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ra[i]),n.blitFramebuffer(0,0,wt,1,0,0,wt,1,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,ra[i]),n.viewport(0,0,wt,1),n.enable(n.SCISSOR_TEST),St(_i),st=_i,n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,dt),n.uniform1i(fn.u_bd,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ta[r]),n.uniform1i(fn.u_prev,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,o&&na?na:Ae),n.uniform1i(fn.u_peak,2),n.uniform4fv(fn.u_map,Ct),n.uniform4fv(fn.u_uvc,_t);for(const l of e)n.scissor(l.sid,0,1,1),n.uniform4f(fn.u_box,l.cx,l.cy,l.hx,l.hy),n.uniform4f(fn.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),n.drawArrays(n.TRIANGLES,0,3);n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Ae),n.activeTexture(n.TEXTURE0),qo=i}function cp(){if(ft>=0)return 1/60;const e=performance.now()/1e3,t=es>0?Math.min(Math.max(e-es,0),.1):1/60;return es=e,t}function up(e){if(Ya||ft>=0||bi)return;Ya=(e===0?requestAnimationFrame:r=>ae[e]&&!ae[e].closed?ae[e].win.requestAnimationFrame(r):0)(()=>{me(e,()=>{if(Ya=0,!(j||!ia&&!m0()||ja<=0)&&!(It||Mt)){if(e===0?ci:ae[e]?.pending){up(e);return}er=!0,ct=!1,zt=[],ht()?Ee.backend.presentFromCache():Am(!0)}})})}function dp(e,t){let r=!1;for(let i=0;i<wt;i++){const a=Ke[i];if(a.active){if(e&&a.seenSerial!==t){a.active=!1,a.settleLeft=0,a.lastBd=null;continue}a.settleLeft>0&&(r=!0)}}Yv(e,t)&&(r=!0),ia=r,r&&up(J)}function bu(){for(const e of vt)e.valid=!1,e.refs=null;if(Pe&&Pe.glassSlots)for(let e=0;e<Pe.glassSlots.length;e++)Pe.glassSlots[e].valid=!1,Pe.glassSlots[e].refs=null}function Ko(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let i=0;i<e.picked;i++)if(r[i*L+20]===t)return!0;return!1}function pn(e){const t=Math.fround(e);for(let r=0;r<en;r++)Ko(vt[r],t)&&(vt[r].valid=!1,vt[r].refs=null);if(Pe&&Pe.glassSlots)for(let r=0;r<Pe.glassSlots.length;r++)Ko(Pe.glassSlots[r],t)&&(Pe.glassSlots[r].valid=!1,Pe.glassSlots[r].refs=null);if(Ut)for(let r=0;r<Ze;r++){const i=ae[r];if(!(!i||r===J)){if(i.glassSlots)for(let a=0;a<en;a++)Ko(i.glassSlots[a],t)&&(i.glassSlots[a].valid=!1,i.glassSlots[a].refs=null);if(i.wgpuWin&&i.wgpuWin.glassSlots)for(let a=0;a<i.wgpuWin.glassSlots.length;a++)Ko(i.wgpuWin.glassSlots[a],t)&&(i.wgpuWin.glassSlots[a].valid=!1,i.wgpuWin.glassSlots[a].refs=null)}}}function cs(e=!1){ye=null,Yi=0,ji=0,dt=null,bt=null,Nn=0,In=0,Xo=0,zo=0,qa=0,Ka=0,Ha=0,ln=[null,null,null,null],Dr=[null,null,null,null],Cf=0,Nf=0,De=null,Bn=0,On=0,ur=null;for(let t=0;t<en;t++){const r=vt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}ta=[null,null],ra=[null,null],na=null,Wo=null,qo=0,bu(),jv(),e||(ce.tex=[null,null],ce.fb=[null,null],ce.cur=0,Kv(),un=!1)}function mg(e=!1){if(ye&&n)for(const t of ye)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(bt&&n)for(const t of bt)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(ur=null,De&&n)for(const t of De)n.deleteTexture(t.t),n.deleteFramebuffer(t.fb);if(n){for(let t=0;t<hu;t++)ln[t]&&n.deleteTexture(ln[t]),Dr[t]&&n.deleteFramebuffer(Dr[t]);for(let t=0;t<en;t++){const r=vt[t];r.bt&&(n.deleteFramebuffer(r.bfb),n.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)ra[t]&&n.deleteFramebuffer(ra[t]),ta[t]&&n.deleteTexture(ta[t]),!e&&ce.fb[t]&&n.deleteFramebuffer(ce.fb[t]),!e&&ce.tex[t]&&n.deleteTexture(ce.tex[t]);Wo&&n.deleteFramebuffer(Wo),na&&n.deleteTexture(na)}cs(e)}function vu(){if(Va++,$a){if(Ce&&Ce.items!==Ud&&(Ce.items=Ud,Ce.cursor=0),fs=0,n)for(let e=0;e<en;e++){const t=vt[e];t.bt&&Va-t.lastFrame>=ip&&(n.deleteFramebuffer(t.bfb),n.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else fs<ip&&++fs===ip&&(ye||vt.some(e=>e.bt))&&mg();if($a=!1,J===0&&to.size>0&&n&&!(n.isContextLost&&n.isContextLost()))for(const e of to)(!e.flip||Va-e.flip.lastFrame>=Vw)&&fa(e)}function Zv(){for(let e=0;e<Ze;e++){const t=ae[e];!t||e!==0&&t.closed||me(e,()=>{mg(e===0&&We&&Mt&&un),fs=0,Re&&n&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),nt&&n&&(n.deleteTexture(nt.t),n.deleteFramebuffer(nt.fb)),Re=null,nt=null,it=!1,Lr=!1})}_r.length>L*8192&&(_r=new Float32Array(0)),sn.length>4096&&(sn=new Int32Array(256)),Ie.kind.length>16384&&mw(),c.length>L*8192&&!(J===0&&We&&Mt)&&(c=new Float32Array(L*4096))}function pp(){We&&(cr(We),me(0,()=>{kf(),or=0,Xi=!1}))}function mp(){me(0,()=>{or>0&&(Xi=!0)})}function hp(){!We||$l()||me(0,()=>{!Mt||!un||!n||n.isContextLost()||(We.fence&&(We.started=performance.now()),V_(0,nn))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)mp(),pp(),Zv();else{hp();for(const e of Me.values())dl(e)&&e.doc===document&&e.videoDirty&&mc(e)}}),document.addEventListener("freeze",()=>{xd=!0,mp(),pp()}),document.addEventListener("resume",()=>{xd=!1,hp()}),window.addEventListener("pagehide",e=>{gd=!0,mp(),pp(),We&&!e.persisted&&me(0,()=>Df(Ia))}),window.addEventListener("pageshow",()=>{gd=!1,hp()});function hg(e,t){if(!(ye&&Yi>=e&&ji>=t)){if(ye)for(const r of ye)n.deleteTexture(r.t),n.deleteFramebuffer(r.fb);Yi=Math.min(Math.max(Ln(),e),Math.max(512,Math.ceil(Math.max(e,Yi)/256)*256)),ji=Math.min(Math.max(Pn(),t),Math.max(512,Math.ceil(Math.max(t,ji)/256)*256)),ye=[];for(let r=0;r<4;r++)ye.push(Gn(r===0?n.RGBA8:n.RGB10_A2,Yi+(1<<r)-1>>r,ji+(1<<r)-1>>r));ye.push(Gn(n.RGB10_A2,Yi,ji));for(let r=1;r<4;r++)ye.push(Gn(n.RGB10_A2,ye[r].w,ye[r].h));n.bindFramebuffer(n.FRAMEBUFFER,null)}}function zf(e){return e>0?ye[4+e]:ye[4]}function ew(e,t){return!e||e.fb==null||!n||typeof n.invalidateFramebuffer!="function"||qh()?!1:t?!!(De&&De.includes(e)):!!(ye&&e!==ye[0]&&ye.includes(e))}function _g(e,t){if(bt&&Nn>=e&&In>=t)return;if(bt)for(const l of bt)n.deleteTexture(l.t),n.deleteFramebuffer(l.fb);const r=Math.max(Ln(),2048),i=Math.max(Pn(),2048),a=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(i,t+255&-256));Nn=Math.max(a,Nn),In=Math.max(o,In),bt=[Gn(n.RGBA8,Nn,In),Gn(n.RGBA8,Nn+1>>1,In+1>>1),Gn(n.RGBA8,Nn+3>>2,In+3>>2),Gn(n.RGBA8,Nn,In)],n.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(e,t,r,i,a,o,l,f,s,u,d=!1,p=null,_=0,m=0){const h=Xd(l);if(!h)return!1;st!==h.p&&(st=h.p,St(h.p));const g=h.u;return n.bindFramebuffer(n.FRAMEBUFFER,i.fb),ew(i,d)&&n.invalidateFramebuffer(n.FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),d&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),n.viewport(0,0,a,o),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.t),g.u_a&&n.uniform4f(g.u_a,1/e.w,1/e.h,l,f),g.u_b&&(l===1||l===8?n.uniform4f(g.u_b,(_+t-.5)/e.w,(m+r-.5)/e.h,_/e.w,m/e.h):n.uniform4f(g.u_b,(t-.5)/e.w,(r-.5)/e.h,s,u)),p&&g.u_c&&n.uniform4fv(g.u_c,p),n.drawArrays(n.TRIANGLES,0,3),!0}function Wf(){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,null),n.activeTexture(n.TEXTURE0)}let Re=null,nt=null,it=!1,$e=null,qf=-1,Kf=-1,bi=!1,zt=[],ct=!1,er=!1,Xn=!1,pr=!1,Ge=!1,Lr=!1,Ho=0,Vo=0,us=0,ds=0,Yo=0,jo=0;const le=[0,0,0,0];let tr=0;function _p(e=!1){if(Pe&&(Pe.cvOk=!1,Pe.swapOk=!1),e)for(const t of Object.values(ae))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function gg(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==tr&&(tr=t,mt++,it=!1,_p(!1))}function xg(e,t,r,i){er=!0,r<0||i<0?ct=!0:r>0&&i>0&&zt.push([e,t,r,i])}function bg(e,t,r,i,a,o){const l=a|0,f=o|0;if(!(l===0&&f===0)){if(er=!0,Lr){ct=!0,Lr=!1;return}Lr=!0,Ho=e,Vo=t,us=r,ds=i,Yo=l,jo=f}}function tw(){const e=Q.width,t=Q.height,r=e*4,i=new Uint8Array(r*t),a=new Uint8Array(r*t);n.readPixels(0,0,e,t,n.RGBA,n.UNSIGNED_BYTE,i);for(let o=0;o<t;o++)a.set(i.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:a}}const rw=["getError","checkFramebufferStatus","getProgramParameter","getShaderParameter","getProgramInfoLog","getShaderInfoLog","getUniformLocation","getAttribLocation","getActiveUniform","getUniformBlockIndex","getParameter","getExtension","readPixels","getBufferSubData","clientWaitSync","finish"],zn={calls:0,ms:0,open:0,started:0},ps=new Float64Array(5),wu=new WeakSet;function Eu(e,t,r){const i=e[t];if(typeof i=="function")try{e[t]=r(i)}catch{}}const vg=e=>function(...t){const r=performance.now();try{return e.apply(this,t)}finally{zn.calls++,zn.ms+=performance.now()-r}};function nw(e){if(!wu.has(e)){wu.add(e);for(const t of rw)Eu(e,t,r=>{const i=vg(r);return t==="getProgramParameter"?function(a,o){return o===37297?r.call(this,a,o):i.call(this,a,o)}:t==="readPixels"?function(...a){return(typeof a[6]=="number"?r:i).apply(this,a)}:i});Eu(e,"linkProgram",t=>function(r){return zn.started++,t.call(this,r)})}}function iw(e){if(!(!e||wu.has(e))){wu.add(e),Eu(e,"createRenderPipeline",t=>{const r=vg(t);return function(i){return zn.started++,r.call(this,i)}});for(const t of["createRenderPipelineAsync","createComputePipelineAsync"])Eu(e,t,r=>function(i){const a=r.call(this,i);zn.started++,zn.open++;const o=()=>{zn.open--};return Promise.resolve(a).then(o,o),a})}}const $o=e=>{if(!e||e.done||e.prepared||e.ready)return 0;try{return Hd(e)?0:1}catch{return 0}};v.gpuWaits=()=>{const e=ee==="webgl2"?1:ee==="webgpu"?2:0;if(!e)return null;let t=zn.open;if(e===1){t=$o(tn)+$o(rn)+$o(Rr)+$o(Ar)+$o(ce&&ce.pending);for(let r=0;r<xt.length;r++)t+=$o(xt[r]);for(let r=0;r<Ir.length;r++)t+=$o(Ir[r])}return ps[0]=e,ps[1]=zn.calls,ps[2]=zn.ms,ps[3]=t,ps[4]=zn.started,ps};const gp=new WeakMap;function wg(){const e=n.getExtension("WEBGL_debug_renderer_info");return e?n.getParameter(e.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)}function aw(){return!Hf()&&gp.get(n)||wg()}function ow(e){return e===11?tf:e!==10||(ef=n.getExtension("WEBGL_lose_context"),!ef)?!1:(tf=!1,ef.loseContext(),!0)}function Hf(){return!n||typeof n.isContextLost=="function"&&n.isContextLost()}const yu={kind:"webgl2",info:aw,readCanvasRgba:tw,drive:ow,present:NE,canPresentQuiet:Ex,renderDirty:xg,renderScrollShift:bg,glassLightAngle:gg,isLost:Hf};let at=yu;v.backendKind=()=>ee,v.backendInfo=()=>{let e="";if(ee==="webgpu"||ee==="webgl2"&&n)try{e=String(at.info()??"")}catch{e=""}return{backend:ee,requested:Bc(),fallbackReason:Be,renderer:e}},v.glassLightAngle=e=>at.glassLightAngle(e),v.renderDirty=(e,t,r,i)=>at.renderDirty(e,t,r,i),v.renderScrollShift=(e,t,r,i,a,o)=>at.renderScrollShift(e,t,r,i,a,o);function Eg(e,t,r){const i=er,a=ct,o=zt;if(er=!1,ct=!1,zt=[],!i||a||!e||Xn)return null;const l=Q.width,f=Q.height,s=[];for(let u=0;u<o.length;u++){const[d,p,_,m]=o[u];if(d*he>=l||p*he>=f||(d+_)*he<=0||(p+m)*he<=0)continue;const h=Math.max(0,Math.floor(d*he)-1),g=Math.max(0,Math.floor(p*he)-1),b=Math.min(l,Math.ceil((d+_)*he)+1),x=Math.min(f,Math.ceil((p+m)*he)+1);b>h&&x>g&&(s.push([h,f-x,b-h,x-g]),t&&u>=r&&t.push([h,f-x,b,f-g]))}return s}function Tu(e,t,r,i){let a,o;try{if(a=n.createTexture(),!a)return null;if(n.bindTexture(n.TEXTURE_2D,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texStorage2D(n.TEXTURE_2D,1,e,t,r),o=n.createFramebuffer(),o&&(n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0),!i||n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE))return{t:a,fb:o,w:t,h:r}}catch(l){if(!i)throw l}return o&&n.deleteFramebuffer(o),a&&n.deleteTexture(a),null}function lw(e=!1){const t=Q.width,r=Q.height;if(Re&&Re.w===t&&Re.h===r||(Re&&(n.deleteTexture(Re.t),n.deleteFramebuffer(Re.fb)),nt&&(n.deleteTexture(nt.t),n.deleteFramebuffer(nt.fb),nt=null),Re=null,it=!1,!(t>0&&r>0)))return;const i=J===0&&We;if(i&&i.failedCanvas){if(i.failedCanvas.w===t&&i.failedCanvas.h===r)return;i.failedCanvas=null}Re=Tu(n.RGBA8,t,r,e),e&&!Re&&(i.failedCanvas={w:t,h:r})}function yg(){const e=Q.width,t=Q.height;nt&&nt.w===e&&nt.h===t||(nt&&(n.deleteTexture(nt.t),n.deleteFramebuffer(nt.fb)),nt=null,e>0&&t>0&&(nt=Tu(n.RGBA8,e,t,!0)))}function Ru(){return!(lr>0)||!(Gt>0)||!(he>0)||Math.abs(lr*he-Q.width)>=.5||Math.abs(Gt*he-Q.height)>=.5}function Vf(e,t,r,i,a,o,l){let f=!0;for(;f&&r>e&&i>t;){f=!1;for(let s=0;s<l.length&&r>e&&i>t;s++){const u=l[s];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],f=!0),u[3]>=i&&u[1]<i&&(i=u[1],f=!0)),i>t&&u[1]<=t&&u[3]>=i&&(u[0]<=e&&u[2]>e&&(e=u[2],f=!0),u[2]>=r&&u[0]<r&&(r=u[0],f=!0))}}r>e&&i>t&&n.blitFramebuffer(e+a,t+o,r+a,i+o,e,t,r,i,n.COLOR_BUFFER_BIT,n.NEAREST)}const sw=3,fw=8,cw=32;function Tg(e,t,r){if(!t)return e&&{...e,parts:Rg(e.parts.concat(r))};const i=Q.width,a=Q.height,o=Math.max(0,Math.ceil(Ho*he-1e-6)),l=Math.min(i,Math.floor((Ho+us)*he+1e-6)),f=a-Math.max(0,Math.ceil(Vo*he-1e-6)),s=a-Math.min(a,Math.floor((Vo+ds)*he+1e-6)),u=Yo,d=-jo;if(!e)return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:u,dy:d,parts:r,spent:0};const p=Ag(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==s||e.by1Gl!==f)return null;const _=[],m=(g,b,x,w)=>{x>g&&w>b&&_.push([g,b,x-g,w-b])};for(const[g,b,x,w]of e.parts){const y=g+x,E=b+w,A=Math.max(g,o),R=Math.max(b,s),M=Math.min(y,l),F=Math.min(E,f);if(M<=A||F<=R){m(g,b,y,E);continue}m(Math.max(o,A+u),Math.max(s,R+d),Math.min(l,M+u),Math.min(f,F+d)),m(g,b,y,R),m(g,F,y,E),m(g,R,A,F),m(M,R,y,F)}const h=Rg(_.concat(r));return{bx0:o,by0Gl:s,bx1:l,by1Gl:f,dx:e.dx+u,dy:e.dy+d,parts:h,spent:e.spent+sw*Math.max(0,Ag(h)-p)}}function Rg(e){if(e.length>cw)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const i=e[t],a=e[r],o=Math.min(i[0],a[0]),l=Math.min(i[1],a[1]),f=Math.max(i[0]+i[2],a[0]+a[2])-o,s=Math.max(i[1]+i[3],a[1]+a[3])-l;if(!(f*s>i[2]*i[3]+a[2]*a[3]+4096)){e[t]=[o,l,f,s],e.splice(r,1),t=-1;break}}return e}const Ag=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function Mg(e,t){return t.length<=fw&&e.spent<=Q.width*Q.height&&yn===null&&!bi&&ft<0}function uw(e,t,r,i){const a=Q.width,o=Q.height;if(!(a>0&&o>0)||Ru())return!1;const{bx0:l,by0Gl:f,bx1:s,by1Gl:u,dx:d,dy:p}=i,_=s-l,m=u-f;if(_<=0||m<=0||Math.abs(d)>=_||Math.abs(p)>=m)return!1;const h=[];for(let y=0;y<r.length;y++){const E=r[y],A=Math.max(0,E[0]),R=Math.max(0,E[1]),M=Math.min(a,E[0]+E[2]),F=Math.min(o,E[1]+E[3]);M>A&&F>R&&h.push([A,R,M,F])}n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t),f>0&&Vf(0,0,a,f,0,0,h),u<o&&Vf(0,u,a,o,0,0,h),l>0&&Vf(0,f,l,u,0,0,h),s<a&&Vf(s,f,a,u,0,0,h);const g=Math.max(l,l+d),b=Math.min(s,s+d),x=Math.max(f,f+p),w=Math.min(u,u+p);return b>g&&w>x&&Vf(g,x,b,w,-d,-p,h),n.bindFramebuffer(n.FRAMEBUFFER,t),!0}function Qo(e,t,r,i=null,a=!1,o=_u){const l=e*L,f=Math.round(c[l+5]),s=si(),u=O_(l,f,s),{isContained:d,isProgressive:p,blur:_,dualW:m,isDual:h,dualWsp:g,sp:b,k:x,sg:w}=u,y=f===6&&c[l+23]>0,E=f===6&&!y,A=f===6&&Math.abs(c[l+7])<.01&&c[l+11]>.005&&c[l+11]<.31?2.2:1;let R=d||p?0:3*_+(f===6?c[l+21]*A*(1+Math.abs(c[l+22]))+Math.max(c[l+23],0):0)+2,M=1e9,F=1e9,S=-1e9,k=-1e9,P=0;a||(og.fill(0),lg.fill(0));const H=og,N=lg;for(let be=e;be<t;be++){const C=be*L;let $=Math.max(c[C],c[C+16]),oe=Math.max(c[C+1],c[C+17]),_e=Math.min(c[C]+c[C+2],c[C+18]),Te=Math.min(c[C+1]+c[C+3],c[C+19]);if(f===6){const T=Math.max(E?c[C+23]:c[l+23],0)+(E&&c[C+23]<=-2.5?13:E&&c[C+23]<-.5?8:0);if($=c[C]-T,oe=c[C+1]-T,_e=c[C]+c[C+2]+T,Te=c[C+1]+c[C+3]+T,!a&&y&&P<8){for(let D=0;D<4;D++)H[P*4+D]=c[C+D];if(Math.max(Math.abs(c[C+36]),Math.abs(c[C+37]),Math.abs(c[C+38]),Math.abs(c[C+39]))>0)for(let D=0;D<4;D++)N[P*4+D]=c[C+36+D];else for(let D=0;D<4;D++)N[P*4+D]=c[C+4];P++}if(E){const D=3*_+c[C+21]*A*(1+Math.abs(c[C+22]))+Math.max(c[C+23],0)+2;D>R&&(R=D)}}else if(f===5&&c[C+21]===0&&c[C+22]===0&&c[C+23]<-.5){const T=c[C+23]<=-2.5?13:8;$=Math.max(c[C]-T,c[C+16]),oe=Math.max(c[C+1]-T,c[C+17]),_e=Math.min(c[C]+c[C+2]+T,c[C+18]),Te=Math.min(c[C+1]+c[C+3]+T,c[C+19])}M=Math.min(M,$),F=Math.min(F,oe),S=Math.max(S,_e),k=Math.max(k,Te)}const I=ms(r),G=(f===5||E)&&c[l+20]<0?I.tidAt.get(c[l+20]):null;for(let be=0;G&&be<G.length;be++){const C=G[be];if(C<t)continue;const $=C*L;if(E){const oe=Math.max(c[$+23],0)+(c[$+23]<=-2.5?13:c[$+23]<-.5?8:0);M=Math.min(M,c[$]-oe),F=Math.min(F,c[$+1]-oe),S=Math.max(S,c[$]+c[$+2]+oe),k=Math.max(k,c[$+1]+c[$+3]+oe);{const _e=3*_+c[$+21]*A*(1+Math.abs(c[$+22]))+Math.max(c[$+23],0)+2;_e>R&&(R=_e)}}else{const oe=c[$+21]===0&&c[$+22]===0&&c[$+23]<-.5?c[$+23]<=-2.5?13:8:0;M=Math.min(M,Math.max(c[$]-oe,c[$+16])),F=Math.min(F,Math.max(c[$+1]-oe,c[$+17])),S=Math.max(S,Math.min(c[$]+c[$+2]+oe,c[$+18])),k=Math.max(k,Math.min(c[$+1]+c[$+3]+oe,c[$+19]))}}let W=M,z=F,K=S,X=k;p&&([W,z,K,X]=Lv(l,_,[W,z,K,X]));for(let be=t;be<r;){const C=be*L,$=Math.round(c[C+5]);if($===8){let oe=Math.round(c[C+12]);oe<0&&(oe=0),be+1+oe>r&&(oe=r-be-1),be+=1+oe;continue}if(($===5||$===6)&&c[C+20]<0&&c[C+20]!==c[l+20])break;if(($===2||$===7||$===10||$===11||$===18)&&c[C+23]<0&&(!i||i[be]>=0)){let oe,_e,Te,T;$===2||$===7?[oe,_e,Te,T]=Ll(c,C):$===10?(oe=c[C]+c[C+2]*.5,_e=c[C+1]+c[C+3]*.5,Te=T=Math.max(-c[C+23]*.5,1)):(oe=c[C]+c[C+2]*.5+c[C+6],_e=c[C+1]+c[C+3]*.5+c[C+7],Te=T=Math.max(-c[C+23]*.5,1)),W=Math.min(W,oe-Te),z=Math.min(z,_e-T),K=Math.max(K,oe+Te),X=Math.max(X,_e+T)}be++}const V=Ln(),ie=Pn(),pe=Math.max(0,Math.floor((W-R)*s)),re=Math.min(V,Math.ceil((K+R)*s)),ue=Math.max(0,ie-Math.ceil((X+R)*s)),ge=Math.min(ie,ie-Math.floor((z-R)*s));if(re<=pe||ge<=ue||S<=M||k<=F)return null;if(a)return{px0:pe,pb0:ue,w:re-pe,h:ge-ue,top:ie};if(Ge&&(re<=le[0]||le[0]+le[2]<=pe||ge<=le[1]||le[1]+le[3]<=ue))return null;const xe=re-pe,Z=ge-ue,O=(d||p)&&(c[l+4]!==0||[24,25,26,27,44,45,46,47].some(be=>c[l+be]>0));let Y=null;if(O){Y=zv,Y.set([pe/s,(ie-ue)/s,1/s,-1/s],0),Y.set([c[l],c[l+1],c[l]+c[l+2],c[l+1]+c[l+3]],4),p&&(Y[4]=Math.min(Y[4],W),Y[5]=Math.min(Y[5],z),Y[6]=Math.max(Y[6],K),Y[7]=Math.max(Y[7],X));for(let be=0;be<4;be++)Y[8+be]=c[l+36+be],Y[12+be]=c[l+(c[l+24]>0||c[l+25]>0||c[l+26]>0||c[l+27]>0?60:16)+be],Y[16+be]=c[l+24+be],Y[20+be]=c[l+28+be],Y[24+be]=c[l+40+be],Y[28+be]=c[l+44+be],Y[32+be]=c[l+48+be]}const se=p?[c[l+52],c[l+53],c[l+54],c[l+55]]:null,de=p?[c[l+56],c[l+57],c[l+58],c[l+59]]:null;let Se=0,He=0,Ue=xe,Ve=Z;if(p){let be=Math.floor(M*s)-pe-2,C=ie-Math.ceil(k*s)-ue-2,$=Math.ceil(S*s)-pe+2,oe=ie-Math.floor(F*s)-ue+2;be<0&&(be=0),C<0&&(C=0),$>xe&&($=xe),oe>Z&&(oe=Z),$<=be&&(be=0,$=xe),oe<=C&&(C=0,oe=Z),Se=be,He=C,Ue=$-be,Ve=oe-C}let ut=(f===6||p)&&o;if(f===6||p){const be=W-R,C=z-R,$=K+R,oe=X+R;for(let _e=0;_e<I.holesN;_e++){const Te=I.holes[_e];if(Te>=e)break;if(I.kind[Te]!==9)continue;const T=Te*L,D=Math.max(c[T],c[T+16]),ne=Math.max(c[T+1],c[T+17]),U=Math.min(c[T]+c[T+2],c[T+18]),te=Math.min(c[T+1]+c[T+3],c[T+19]);if(D<U&&ne<te&&D<$&&be<U&&ne<oe&&C<te){ut=!0;break}}}return{px0:pe,pb0:ue,w:xe,h:Z,top:ie,k:x,contained:O,progressive:p,dualScale:h,dualW:m,dualWsp:g,n:P,through:ut,sg:w,sp:b,fade:se,fadex:de,visX:Se,visY:He,visW:Ue,visH:Ve,gb:[M-2,F-2,S+2,k+2],shape:H,rad:N,edge:Y}}function xp(e,t){let r=Math.round(c[e*L+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function bp(e){return e===8||e===14||e===15}function vp(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),i=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*i<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function Sg(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||vp(t,r)))for(let i=0;i<2;i++){const a=1-i;r[a]>t[a]||r[a+2]<t[a+2]||(r[i]<=t[i]&&t[i]<r[i+2]&&r[i+2]<t[i+2]&&(t[i]=r[i+2]),t[i]<r[i]&&r[i]<t[i+2]&&t[i+2]<=r[i+2]&&(t[i+2]=r[i]))}}function wp(e,t,r,i,a=null,o=null,l=null){if(!e||!e.length||t<=0)return;const f=Ln(),s=Pn(),u=[],d=Ge;Ge=!1,mr.clear();const p=new Set;let _=t,m=0,h=0;for(;_>0&&Math.round(c[(_-1)*L+5])===12;)_--;for(let b=0;b<_;){const x=Math.round(c[b*L+5]),w=c[b*L+20]|0;if(x===12){b++;continue}if(bp(x)&&(h=0),x===8){b+=1+xp(b,_);continue}if(x===14||x===15){x===14?m++:m&&m--,b++;continue}if(w>=0||w===h){b++;continue}const y=c[b*L+20];p.has(y)?mr.set(y,null):p.add(y);let E=b+1;for(;E<_&&(c[E*L+20]|0)===w&&Math.round(c[E*L+5])===x;)E++;h=w;const A=Qo(b,E,t,r,!0);if(A){a&&!m&&(x===5||x===6)&&a.set(b,{end:E,m:A});const R=[Math.max(0,A.px0-1),Math.max(0,A.pb0-1),Math.min(f,A.px0+A.w+1),Math.min(s,A.pb0+A.h+1)],M=i&&!m&&(x===5||x===6)&&!o?.some(F=>R[0]<F[2]&&R[2]>F[0]&&R[1]<F[3]&&R[3]>F[1]);u.push({start:b,end:E,box:R,probe:M,hit:!1})}b=E}for(const b of e)b[2]+=b[0],b[3]+=b[1];let g;do{g=!1;for(let b=0;b<2;b++){b===1&&Sg(e);for(const x of e)for(const w of u){const y=w.box;if(!(x[0]>=y[2]||x[2]<=y[0]||x[1]>=y[3]||x[3]<=y[1])){if(w.probe){w.probe=!1;const E=Qo(w.start,w.end,t,r),A=yp(w.start,t,_,E,r)&&(l?l(E,i,w.start):Bg(E,i,w.start));A&&(l?A.tex:A.bt)&&(Zo.has(A)||Zo.size<en-Gg-1)?(Zo.add(A),$f.set(w.start,A),Qf(w.start,A),w.hit=!0):Qf(w.start,null)}w.hit||x[0]<=y[0]&&x[1]<=y[1]&&x[2]>=y[2]&&x[3]>=y[3]||b===0&&!vp(x,y)||(x[0]=Math.min(x[0],y[0]),x[1]=Math.min(x[1],y[1]),x[2]=Math.max(x[2],y[2]),x[3]=Math.max(x[3],y[3]),g=!0)}}if(b===0&&g)break}for(let b=0;b<e.length;b++){const x=e[b];for(let w=b+1;w<e.length;){const y=e[w];vp(x,y)?(x[0]=Math.min(x[0],y[0]),x[1]=Math.min(x[1],y[1]),x[2]=Math.max(x[2],y[2]),x[3]=Math.max(x[3],y[3]),e.splice(w,1),g=!0):w++}}}while(g);for(const b of e)b[2]-=b[0],b[3]-=b[1];Ge=d}function Ep(e){const t=[e.w],r=[e.h];for(let i=1;i<=3;i++)t[i]=t[i-1]+1>>1,r[i]=r[i-1]+1>>1;return[t,r]}function Fg(e){const t=e.k>0?.55:.3;return e.useRgba8Py?De[4]:e.progressive||e.contained&&e.k===0?ye[4]:e.dualScale&&e.sg<=t?zf(e.k):ye[e.k]}function dw(e,t,r,i){const[a,o]=Ep(e),l=e.progressive?0:e.k,f=1<<l,s=si();for(let u=0;u<4;u++)Of[u]=e.gb[u];rp.set(e.shape),np.set(e.rad),Gf=e.n,mi=e.through?1:0,dt=t,Ct[0]=s/f/r,Ct[1]=-s/f/i,Ct[2]=-e.px0/f/r,Ct[3]=(e.top-e.pb0)/f/i,e.progressive?(_t[0]=(e.visX+.5)/r,_t[1]=(e.visY+.5)/i,_t[2]=(e.visX+e.visW-.5)/r,_t[3]=(e.visY+e.visH-.5)/i):(_t[0]=.5/r,_t[1]=.5/i,_t[2]=(a[l]-.5)/r,_t[3]=(o[l]-.5)/i)}function kg(e,t,r){r.fill(0);const i=-.5/(e*e);if(t){const a=Math.exp(i),o=Math.exp(4*i),l=Math.exp(9*i),f=.5+a,s=o+l,u=a/f,d=(2*o+3*l)/Math.max(s,1e-6),p=.5/(f+s);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=s*p,r[5]=f*p,r[6]=f*p,r[7]=s*p,r[17]=1}else{const a=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=a&&o<7;l+=2,o++){const f=Math.exp(l*l*i),s=Math.exp((l+1)*(l+1)*i);r[o*2]=(l*f+(l+1)*s)/(f+s),r[o*2+1]=f+s}r[16]=o}}function pw(e){const t=e.w,r=e.h,i=e.k,a=e.contained,o=v.env("INVAR_BLUR_FUSED")!=="0"&&!(We&&J===0),l=!!($e&&Re&&$e===Re.fb&&Re.t&&i>=1&&!e.progressive&&!a),f=!!(e.progressive&&e.through&&!(De&&$e===De[0].fb));e.useRgba8Py=f,f?(If(t,r),ur=null):hg(t,r);const s=f?De:ye,u=f?ag:zf;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),l||(n.bindFramebuffer(n.READ_FRAMEBUFFER,$e),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),!qh()&&typeof n.invalidateFramebuffer=="function"&&n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[n.COLOR_ATTACHMENT0]),n.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)),Wf();const[d,p]=Ep(e);if(e.dualScale){if(!Ye(l?Re:ye[0],d[0],p[0],ye[1],d[1],p[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const m=(e.dualWsp>0?e.dualWsp:14)*si()/8,h=.75*(1-1/64)/3+1/6,g=Math.sqrt(Math.max(m*m-h,0));if(i===1&&g>=Xf&&o){if(!Ye(ye[1],d[1],p[1],ye[3],d[3],p[3],8,0,0,0))return}else for(let R=2;R<=3;R++)if(!Ye(ye[R-1],d[R-1],p[R-1],ye[R],d[R],p[R],1,0,0,0))return;if(g>.3){const R=zf(3);if(!Ye(ye[3],d[3],p[3],R,d[3],p[3],6,g,1,0)||!Ye(R,d[3],p[3],ye[3],d[3],p[3],6,g,0,1))return}const b=Bf;b.fill(0);const x=1<<3-i,w=ye[3].w,y=ye[3].h;b[16]=(d[3]-.5)/w,b[17]=(p[3]-.5)/y,b[18]=1-e.dualW,b[19]=i>0?.277:0,b[20]=1/(x*w),b[21]=1/(x*y),b[22]=1/w,b[23]=1/y;const E=i>0?.55:.3,A=zf(i);if(e.sg>E){if(!Ye(ye[i],d[i],p[i],A,d[i],p[i],2,e.sg,1,0))return;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),Ye(A,d[i],p[i],ye[i],d[i],p[i],5,e.sg,0,1,!1,b)}else n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,ye[3].t),Ye(ye[i],d[i],p[i],A,d[i],p[i],5,0,0,0,!1,b);Wf();return}if(e.progressive){if(a){if(!Ye(s[0],t,r,s[4],t,r,3,0,0,0,!1,e.edge))return;n.bindFramebuffer(n.READ_FRAMEBUFFER,s[4].fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s[0].fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST)}let _=0;for(let g=1;g<=i;g++){const b=zd(e.sp,g,i),x=_+.75*(1<<2*g-2),w=Math.max(b*b-x,0),y=Math.sqrt(w)/(1<<g),E=d[g]*p[g]<=sg,A=o&&y>.3&&(E?y<=ap:y<=op),R=u(g);if(A){if(!Ye(s[g-1],d[g-1],p[g-1],R,d[g],p[g],1,0,0,0)||(kg(y,!E,Bf),!Ye(R,d[g],p[g],s[g],d[g],p[g],7,y,0,0,!1,Bf)))return}else if(!Ye(s[g-1],d[g-1],p[g-1],s[g],d[g],p[g],1,0,0,0)||y>.3&&(!Ye(s[g],d[g],p[g],R,d[g],p[g],2,y,1,0)||!Ye(R,d[g],p[g],s[g],d[g],p[g],2,y,0,1)))return;_=Math.max(x,b*b)}const m=si(),h=Bf;h.fill(0),h[0]=e.px0/m,h[1]=(e.top-e.pb0)/m,h[2]=1/m,h[3]=-1/m;for(let g=0;g<4;g++)h[4+g]=e.fade[g],h[8+g]=e.fadex[g];h[12]=e.sp,h[13]=i;for(let g=0;g<4;g++){const b=1<<g,x=s[g].w,w=s[g].h;h[16+g*4+0]=1/(b*x),h[16+g*4+1]=1/(b*w),h[16+g*4+2]=(d[g]-.5)/x,h[16+g*4+3]=(p[g]-.5)/w}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,s[1].t),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,s[2].t),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,s[3].t),n.enable(n.SCISSOR_TEST),n.scissor(e.visX,e.visY,e.visW,e.visH),Ye(s[0],t,r,s[4],t,r,4,0,0,0,!1,h),n.disable(n.SCISSOR_TEST),Wf();return}if(!(a&&!Ye(ye[0],t,r,ye[4],t,r,3,0,0,0,!1,e.edge))){if(i>=2&&!a&&e.sg>.3&&(i>=3||e.sg>=Xf)&&o){if(!Ye(l?Re:ye[0],d[0],p[0],ye[2],d[2],p[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let _=3;_<=i;_++)if(!Ye(ye[_-1],d[_-1],p[_-1],ye[_],d[_],p[_],1,0,0,0))return}else for(let _=1;_<=i;_++){const m=_===1&&l;if(!Ye(m?Re:_===1&&a?ye[4]:ye[_-1],d[_-1],p[_-1],ye[_],d[_],p[_],1,0,0,0,!1,null,m?e.px0:0,m?e.pb0:0))return}if(e.sg>.3){const _=Fg(e),m=a&&i===0?ye[0]:zf(i);if(!Ye(_,d[i],p[i],m,d[i],p[i],2,e.sg,1,0))return;Ye(m,d[i],p[i],_,d[i],p[i],2,e.sg,0,1)}}}function Dg(e,t,r,i){const a=e*L,o=Math.round(c[a+5]),l=o===17?0:c[a+32];if(l!==0&&o===6&&(c[a+23]>0||c[t*L+23]>0)){r[i]=-1/0,r[i+1]=-1/0,r[i+2]=1/0,r[i+3]=1/0;return}let f=o===2||o===14||o===15?Math.abs(c[a+7])*3+(o===2&&c[a+20]<=-2.5?14:2):1;const s=(o===0||o===5)&&c[a+21]===0&&c[a+22]===0&&c[a+23]<-.5;o===6?f=Math.max(c[a+23],c[t*L+23],0)+(c[a+23]<=-2.5?14:c[a+23]<-.5?9:2):s&&(f=c[a+23]<=-2.5?14:9),f+=1;const u=Math.min(c[a],c[a]+c[a+2])-f,d=Math.max(c[a],c[a]+c[a+2])+f,p=Math.min(c[a+1],c[a+1]+c[a+3])-f,_=Math.max(c[a+1],c[a+1]+c[a+3])+f;let m=u,h=d,g=p,b=_;if(l!==0){const x=Math.cos(l),w=Math.sin(l),y=c[a+33],E=c[a+34],A=u-y,R=d-y,M=p-E,F=_-E,S=y+x*A-w*M,k=E+w*A+x*M,P=y+x*R-w*M,H=E+w*R+x*M,N=y+x*A-w*F,I=E+w*A+x*F,G=y+x*R-w*F,W=E+w*R+x*F;m=Math.min(S,P,N,G)-1,h=Math.max(S,P,N,G)+1,g=Math.min(k,H,I,W)-1,b=Math.max(k,H,I,W)+1}if(o!==14&&o!==15&&(l===0||c[a+35]>.5)){const x=o===6&&(c[a+23]>0||c[t*L+23]>0)?t*L:a;if(c[x+16]>m&&(m=c[x+16]),c[x+17]>g&&(g=c[x+17]),c[x+18]<h&&(h=c[x+18]),c[x+19]<b&&(b=c[x+19]),(c[x+24]>0||c[x+25]>0||c[x+26]>0||c[x+27]>0)&&(c[x+60]-1>m&&(m=c[x+60]-1),c[x+61]-1>g&&(g=c[x+61]-1),c[x+62]+1<h&&(h=c[x+62]+1),c[x+63]+1<b&&(b=c[x+63]+1)),(c[x+44]>0||c[x+45]>0||c[x+46]>0||c[x+47]>0)&&(c[x+40]-1>m&&(m=c[x+40]-1),c[x+41]-1>g&&(g=c[x+41]-1),c[x+42]+1<h&&(h=c[x+42]+1),c[x+43]+1<b&&(b=c[x+43]+1)),h<=m||b<=g){r[i]=1e9,r[i+1]=1e9,r[i+2]=-1e9,r[i+3]=-1e9;return}}r[i]=m,r[i+1]=g,r[i+2]=h,r[i+3]=b}const Yf=new Float64Array(4);function Lg(e,t,r){return Dg(e,t,Yf,0),Yf[2]>r[0]&&Yf[0]<r[2]&&Yf[3]>r[1]&&Yf[1]<r[3]}let zr=0;const Ie={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function mw(){Ie.f32=null,Ie.gen=-1,Ie.n=-1,Ie.sc=-1,Ie.kind=new Int32Array(0),Ie.box=new Float64Array(0),Ie.wide=new Int32Array(0),Ie.holes=new Int32Array(0),Ie.tidAt.clear(),Ie.ext.clear()}function ms(e){if(Ie.f32===c&&Ie.gen===zr&&Ie.n===e)return Ie;if(Ie.kind.length<e){const f=Math.max(e,Ie.kind.length+(Ie.kind.length>>1),256);Ie.kind=new Int32Array(f),Ie.box=new Float64Array(f*4),Ie.wide=new Int32Array(f),Ie.holes=new Int32Array(f)}const t=Ie.kind,r=Ie.wide,i=Ie.holes,a=Ie.tidAt;a.clear(),Ie.ext.clear(),Ie.boxed=!1;let o=0,l=0;for(let f=0;f<e;f++){const s=f*L,u=c[s+20],d=Math.round(c[s+5]);if(t[f]=d,u<0){const p=a.get(u);p?p.push(f):a.set(u,[f])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&c[s+23]>0)&&(r[o++]=f),d===9&&(i[l++]=f)}return Ie.wideN=o,Ie.holesN=l,Ie.f32=c,Ie.gen=zr,Ie.n=e,Ie}function jf(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let i=0;i<e.n;i++)i>0&&c[i*L+20]!==c[(i-1)*L+20]&&(r=i),Dg(i,r,t,i*4);return e.boxed=!0,t}function Jo(e,t,r){const i=t*4;return e[i+2]>r[0]&&e[i]<r[2]&&e[i+3]>r[1]&&e[i+1]<r[3]}function Pg(e,t,r,i,a){(e.sc!==i||e.donorOf!==a)&&(e.ext.clear(),e.sc=i,e.donorOf=a);const o=e.ext.get(t);if(o!==void 0)return o;const f=e.tidAt.get(t)[0];let s=f+1;for(;s<r&&c[s*L+20]===t;){const p=e.kind[s];if(p===8||p===14||p===15)break;s++}const u=Qo(f,s,r,a,!0),d=u?[u.px0/i,(u.top-(u.pb0+u.h))/i,(u.px0+u.w)/i,(u.top-u.pb0)/i]:null;return e.ext.set(t,d),d}function Ug(e){const t=c[e*L+20]|0,r=ht();if(t>=Et)return!0;if(t>ve){const i=Oe.get(t-ve);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&J!==0){const a=ae[J],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>gr)return!0;if(t>0&&Math.round(c[e*L+5])!==9){const i=ot.get(t);if(!i||!(r?i.wgpuView&&!(Ee&&Ee.pendingMipTex&&Ee.pendingMipTex.has(i.wgpuTex)):i.tex))return!0;if(!r&&J!==0){const a=ae[J],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function yp(e,t,r,i,a=null){const o=si(),l=Qi;l[0]=i.px0/o,l[1]=(i.top-(i.pb0+i.h))/o,l[2]=(i.px0+i.w)/o,l[3]=(i.top-i.pb0)/o;const f=ms(t),s=jf(f),u=f.kind,d=f.wide,p=[];let _=!1;for(let y=0;y<32;y++){let E=!1;const A=(y&1)===1;for(let R=A?0:f.wideN-1;A?R<f.wideN:R>=0;R+=A?1:-1){const M=d[R];if(M>=e||!Jo(s,M,l))continue;const F=M*L,S=c[F+20];if(S<0){if(p.indexOf(S)>=0)continue;if(p.length>=32)return!1;p.push(S);const k=Pg(f,S,t,o,a);k&&(k[0]<l[0]&&(l[0]=k[0],E=!0),k[1]<l[1]&&(l[1]=k[1],E=!0),k[2]>l[2]&&(l[2]=k[2],E=!0),k[3]>l[3]&&(l[3]=k[3],E=!0))}else if(u[M]===8){let k=Math.round(c[F+12]);k<0&&(k=0),M+1+k>e&&(k=e-M-1);for(let P=M+1;P<=M+k;P++){const H=u[P],N=P*L;if(H===7&&c[N+23]<0){const[I,G,W,z]=Ll(c,N);I-W<l[0]&&(l[0]=I-W,E=!0),G-z<l[1]&&(l[1]=G-z,E=!0),I+W>l[2]&&(l[2]=I+W,E=!0),G+z>l[3]&&(l[3]=G+z,E=!0)}else if(H===7||(H===10||H===11||H===18)&&c[N+23]>0){const I=c[N+23]+4;c[N+21]-I<l[0]&&(l[0]=c[N+21]-I,E=!0),c[N+22]-I<l[1]&&(l[1]=c[N+22]-I,E=!0),c[N+21]+I>l[2]&&(l[2]=c[N+21]+I,E=!0),c[N+22]+I>l[3]&&(l[3]=c[N+22]+I,E=!0)}}}else if(u[M]===7&&c[F+23]<0){const[k,P,H,N]=Ll(c,F);k-H<l[0]&&(l[0]=k-H,E=!0),P-N<l[1]&&(l[1]=P-N,E=!0),k+H>l[2]&&(l[2]=k+H,E=!0),P+N>l[3]&&(l[3]=P+N,E=!0)}else{const k=c[F+23]+4,P=c[F+21]-k,H=c[F+22]-k,N=c[F+21]+k,I=c[F+22]+k;P<l[0]&&(l[0]=P,E=!0),H<l[1]&&(l[1]=H,E=!0),N>l[2]&&(l[2]=N,E=!0),I>l[3]&&(l[3]=I,E=!0)}}if(!E){_=!0;break}}if(!_)return!1;sn.length<e&&(sn=new Int32Array(Math.max(e,sn.length*2)));const m=t-r;let h=0,g=!1,b=0,x=0,w=0;for(let y=0;y<e;y++){const E=u[y];if(E===8){let R=Math.round(c[y*L+12]);if(R<0&&(R=0),y+1+R>e&&(R=e-y-1),g||Jo(s,y,l))for(let M=y;M<=y+R;M++){if(Ug(M))return!1;sn[b++]=M,w+=L}y+=R;continue}E===14&&(h===0&&(g=Jo(s,y,l)),h++);const A=g||Jo(s,y,l);if(E===15&&h>0&&--h===0&&(g=!1),!!A){if(Ug(y))return!1;sn[b++]=y,w+=L}}x=hw(x);for(let y=0;y<x;y+=2)w+=(Ft[y+1]-Ft[y])*L;return Ji=w,Zi=b,Zl=x,!0}function Cg(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function hw(e){if(e<=2)return e;let t=!0;for(let a=2;a<e;a+=2)if(Ft[a]<=Ft[a-1]){t=!1;break}if(t)return e;const r=[];for(let a=0;a<e;a+=2)r.push([Ft[a],Ft[a+1]]);r.sort((a,o)=>a[0]-o[0]||a[1]-o[1]);let i=0;for(const[a,o]of r)i>0&&a<=Ft[i-1]?o>Ft[i-1]&&(Ft[i-1]=o):(Ft[i++]=a,Ft[i++]=o);return i}function Ng(e,t,r,i){if(v.env("INVAR_GLASS_SHIFT")==="0")return null;const a=e.grab;if(!a||a.contained||t.contained||a.progressive||t.progressive||a.w!==t.w||a.h!==t.h||a.top!==t.top||a.visX!==t.visX||a.visY!==t.visY||a.visW!==t.visW||a.visH!==t.visH||a.k!==t.k||a.dualScale!==t.dualScale||a.dualW!==t.dualW||a.dualWsp!==t.dualWsp||a.n!==t.n||a.through!==t.through||a.sg!==t.sg||a.sp!==t.sp)return null;const o=r*L;if(e.gkind!==c[o+5]||e.gw!==c[o+2]||e.gh!==c[o+3])return null;const l=c[o]-e.gx,f=c[o+1]-e.gy;if(l===0&&f===0||!(i>0))return null;const s=l*i,u=-f*i,d=Math.round(s),p=Math.round(u);if(Math.abs(s-d)>1/256||Math.abs(u-p)>1/256||t.px0-a.px0!==d||t.pb0-a.pb0!==p)return null;const _=1e-4;if(Math.abs(t.gb[0]-(a.gb[0]+l))>_||Math.abs(t.gb[2]-(a.gb[2]+l))>_||Math.abs(t.gb[1]-(a.gb[1]+f))>_||Math.abs(t.gb[3]-(a.gb[3]+f))>_)return null;for(let m=0;m<t.n;m++){const h=m*4;if(Math.abs(t.shape[h]-(a.shape[h]+l))>_||Math.abs(t.shape[h+1]-(a.shape[h+1]+f))>_||t.shape[h+2]!==a.shape[h+2]||t.shape[h+3]!==a.shape[h+3])return null;for(let g=0;g<4;g++)if(t.rad[h+g]!==a.rad[h+g])return null}return[l,f]}function _w(e){const t=Math.round(c[e+5]);if(t===7)return!0;const r=c[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(c[e+21]===0&&c[e+22]===0&&r<-.5&&r>-2.5):!1}function gw(e,t,r,i,a){if(Math.round(c[e+5])!==0||!(c[e+2]>=0&&c[e+3]>=0&&c[e+6]<=0&&c[e+11]>=1)||c[e+4]!==0||c[e+20]!==0||c[e+21]!==0||c[e+22]!==0||c[e+23]!==0||c[e+32]!==0||c[e+36]!==0||c[e+37]!==0||c[e+38]!==0||c[e+39]!==0||c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+24]<0||c[e+25]<0||c[e+26]<0||c[e+27]<0||c[e+44]<0||c[e+45]<0||c[e+46]<0||c[e+47]<0||c[e]>t||c[e+1]>r||c[e]+c[e+2]<i||c[e+1]+c[e+3]<a||c[e+16]>t||c[e+17]>r||c[e+18]<i||c[e+19]<a)return!1;if(c[e+60]!==0||c[e+61]!==0||c[e+62]!==0||c[e+63]!==0||c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0){const f=Math.max(c[e+24],c[e+25],c[e+26],c[e+27]),s=f>0?1.75*f+1:0;if(c[e+60]>t-s||c[e+61]>r-s||c[e+62]<i+s||c[e+63]<a+s)return!1}const l=Math.max(c[e+44],c[e+45],c[e+46],c[e+47]);if(l>0){const f=1.75*l+1;if(c[e+40]>t-f||c[e+41]>r-f||c[e+42]<i+f||c[e+43]<a+f)return!1}return!0}function Tp(e,t,r,i,a,o,l,f,s,u,d,p){let m=0;if(a>=0)for(let g=0;g<4;g++){const b=c[e+a+g],x=t[r+a+g];if(b!==x)return!1;b<0&&(p=!0),b>m&&(m=b)}const h=m>0?1.75*m+1:0;for(let g=0;g<4;g++){const b=c[e+i+g],x=t[r+i+g],w=g&1?l:o;if(Math.abs(x)>=1e8){if(b!==x)return!1;continue}if(Math.abs(b-(x+w))<=1e-4)continue;if(p||b!==x)return!1;const y=g===0?f:g===1?s:g===2?u:d;if(g<2?!(b<=y-h):!(b>=y+h))return!1}return!0}function Au(e,t,r,i,a,o){const l=Math.fround(i),f=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,s=Math.fround(f*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),p=Math.fround(Math.fround(e[t+2]+f)*l),_=Math.fround(Math.fround(e[t+3]+f)*l),m=Math.max(0,Math.floor(u-s)),h=Math.max(0,Math.floor(d-s)),g=Math.min(a,Math.ceil(u+p)),b=Math.min(o,Math.ceil(d+_));return[m,h,g,b]}function Ig(e,t,r,i,a,o,l,f,s,u){const p=Math.min(o.px0/f,l.px0/f,Qi[0],Qi[0]-i),_=Math.min((o.top-o.pb0-o.h)/f,(l.top-l.pb0-l.h)/f,Qi[1],Qi[1]-a),m=Math.max((o.px0+o.w)/f,(l.px0+l.w)/f,Qi[2],Qi[2]-i),h=Math.max((o.top-o.pb0)/f,(l.top-l.pb0)/f,Qi[3],Qi[3]-a),g=o.px0-l.px0,b=l.pb0-o.pb0;let x=0,w=0;for(let y=0;y<Zi;y++){const E=sn[y]*L,A=c[E+20];if(t&&t[y]&&(!(A<0)||A===c[r*L+20]||mr.get(A)!==t[y]))return!1;let R=!0;for(let G=0;G<L;G++)if(!(G===20&&t&&t[y])&&e[w+G]!==c[E+G]){R=!1;break}const M=Math.round(c[E+5]);if(M===15&&x>0&&x--,R){if(x>0||!gw(E,p,_,m,h))return!1;w+=L;continue}if(M===17)return!1;if(M===14){const G=Au(c,E,Math.abs(c[E+7]),f,s,u),W=Au(e,w,Math.abs(e[w+7]),f,s,u);if(G[0]-W[0]!==g||G[2]-W[2]!==g||G[1]-W[1]!==b||G[3]-W[3]!==b)return!1}const S=c[E+32]!==0&&c[E+35]<=.5||x>0||M===14,k=_w(E),P=c[E+60]!==0||c[E+61]!==0||c[E+62]!==0||c[E+63]!==0,H=e[w+60]!==0||e[w+61]!==0||e[w+62]!==0||e[w+63]!==0,N=c[E+44]!==0||c[E+45]!==0||c[E+46]!==0||c[E+47]!==0,I=e[w+44]!==0||e[w+45]!==0||e[w+46]!==0||e[w+47]!==0;if(P!==H||N!==I)return!1;for(let G=0;G<L;G++){if(G===20&&t&&t[y])continue;const W=e[w+G],z=c[E+G];if(G===0){if(Math.abs(z-(W+i))>1e-4)return!1}else if(G===1){if(Math.abs(z-(W+a))>1e-4)return!1}else if(G===16){if(!Tp(E,e,w,16,-1,i,a,p,_,m,h,S))return!1}else{if(G===17||G===18||G===19)continue;if(G===40)if(N){if(!Tp(E,e,w,40,44,i,a,p,_,m,h,S))return!1}else for(let K=0;K<4;K++){const X=K&1?a:i;if(c[E+40+K]!==e[w+40+K]&&Math.abs(c[E+40+K]-(e[w+40+K]+X))>1e-4)return!1}else{if(G===41||G===42||G===43)continue;if(G===60){if(P&&!Tp(E,e,w,60,24,i,a,p,_,m,h,S))return!1}else{if(G===61||G===62||G===63)continue;if(G===33||G===34){const K=G===33?i:a;if(c[E+32]!==0){if(Math.abs(z-(W+K))>1e-4)return!1}else if(z!==W&&Math.abs(z-(W+K))>1e-4)return!1}else if(G===52||G===54||G===56||G===58){const K=G===56||G===58?i:a;if(c[E+G+1]!==0||e[w+G+1]!==0){if(Math.abs(z-(W+K))>1e-4)return!1}else if(z!==W)return!1}else if(k&&G===21){if(Math.abs(z-(W+i))>1e-4)return!1}else if(k&&G===22){if(Math.abs(z-(W+a))>1e-4)return!1}else if(z!==W)return!1}}}}M===14&&x++,w+=L}for(let y=0;y<Zl;y+=2){const E=Ft[y]*L,A=Ft[y+1]*L;for(let R=E;R<A;R++)if(e[w++]!==c[R])return!1}return!0}function Bg(e,t,r){const i=Qe?1:0;for(let a=0;a<en;a++){const o=vt[a];if(!o.valid||o.gamutP3!==i||o.underN!==Ji||o.picked!==Zi)continue;let l=!0;for(let f=0;f<6;f++)if(o.key[f]!==t[f]){l=!1;break}if(!(!l||!Cg(o.grab,e))&&Og(o.under,o.refs,r))return o}for(let a=0;a<en;a++){const o=vt[a];if(!o.valid||o.gamutP3!==i||o.underN!==Ji||o.picked!==Zi)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!l)continue;const f=Ng(o,e,r,t[2]);if(f&&Ig(o.under,o.refs,r,f[0],f[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function Og(e,t,r){let i=0;for(let a=0;a<Zi;a++){const o=sn[a]*L,l=c[o+20];if(t&&t[a]){if(!(l<0)||l===c[r*L+20]||mr.get(l)!==t[a])return!1;for(let f=0;f<L;f++)if(f!==20&&e[i+f]!==c[o+f])return!1}else for(let f=0;f<L;f++)if(e[i+f]!==c[o+f])return!1;i+=L}for(let a=0;a<Zl;a+=2){const o=Ft[a]*L,l=Ft[a+1]*L;for(let f=o;f<l;f++)if(e[i++]!==c[f])return!1}return!0}const Gg=16;let Wn=new Int32Array(0);const aa=new Set,Mu=new Set,Zo=new Set,$f=new Map,hs=new Map;function Rp(e,t){return e.px0+e.w+t<=le[0]||e.px0>=le[0]+le[2]+t||e.pb0+e.h+t<=le[1]||e.pb0>=le[1]+le[3]+t}let _s=0,gs=!1,Su=-1;function Fu(e,t,r,i){if(aa.clear(),_s=0,e<=0)return 0;Wn.length<e&&(Wn=new Int32Array(e)),Wn.fill(0,0,e);const a=new Map;let o=!1;for(let _=0;_<e;){const m=_*L,h=Math.round(c[m+5]);if(h===8){let b=Math.round(c[m+12]);b<0&&(b=0),_+1+b>e&&(b=e-_-1),_+=1+b;continue}const g=c[m+20]|0;g<0&&(a.set(g,(a.get(g)||0)+1),h===5&&c[m+22]<-.5&&(o=!0)),_++}if(!o)return 0;const l=[];let f=-1,s=0,u=0,d=0;const p=1/(i>0?i:1);for(let _=0;_<e;){const m=_*L,h=Math.round(c[m+5]);if(h===8){let b=Math.round(c[m+12]);b<0&&(b=0),_+1+b>e&&(b=e-_-1),_+=1+b;continue}const g=c[m+20]|0;if(g<0&&h===5&&c[m+22]<-.5&&l.length<Gg&&c[m+11]<=.001&&c[m+15]>=.999&&Math.abs(c[m+6]-1)<=.001&&c[m+12]===0&&c[m+13]===0&&c[m+14]===0&&c[m+32]===0&&c[m+24]===0&&c[m+25]===0&&c[m+26]===0&&c[m+27]===0&&c[m+44]===0&&c[m+45]===0&&c[m+46]===0&&c[m+47]===0&&c[m+4]===0&&c[m+36]===0&&c[m+37]===0&&c[m+38]===0&&c[m+39]===0){const b=Math.max(c[m],c[m+16]),x=Math.max(c[m+1],c[m+17]),w=Math.min(c[m]+c[m+2],c[m+18]),y=Math.min(c[m+1]+c[m+3],c[m+19]);w>b&&y>x&&a.get(g)===1&&(l.push({idx:_,tid:g,vx0:b,vy0:x,vx1:w,vy1:y}),aa.add(g))}if((h===5||h===6)&&g<0){let b=0;if(h===6){const x=c[m+7]<0?0:Math.abs(c[m+7]),y=c[m+7]>=-.001&&c[m+7]<=.1&&c[m+11]<.12&&c[m+11]>.01&&x<.1?1.2:x,E=Math.abs(c[m+7])<.01&&c[m+11]>.005&&c[m+11]<.31?2.2:1;b=3*y+c[m+21]*E*(1+Math.abs(c[m+22]))+Math.max(c[m+23],0)+2}g!==u?(f=_,s=h,u=g,d=b):h===6&&b>d&&(d=b)}else if((h===2||h===7||h===10||h===11||h===18)&&c[m+23]<0&&c[m+32]===0&&s===6&&l.length>0){const b=Math.max(c[m],0),x=Math.max(c[m+1],0),w=Math.min(c[m]+c[m+2],t),y=Math.min(c[m+1]+c[m+3],r);if(w>b&&y>x){let E,A,R,M;h===2||h===7?[E,A,R,M]=Ll(c,m):h===10?(E=c[m]+c[m+2]*.5,A=c[m+1]+c[m+3]*.5,R=M=Math.max(-c[m+23]*.5,1)):(E=c[m]+c[m+2]*.5+c[m+6],A=c[m+1]+c[m+3]*.5+c[m+7],R=M=Math.max(-c[m+23]*.5,1));const F=[Math.max(E-.76*R-p,0),Math.max(A-.6*M-p,0),Math.min(E+.76*R+p,t),Math.min(A+.6*M+p,r)];if(F[2]>F[0]&&F[3]>F[1]){const S=Math.min(b,F[0]),k=Math.min(x,F[1]),P=Math.max(w,F[2]),H=Math.max(y,F[3]),N=[F[0]-d,F[1]-d,F[2]+d,F[3]+d];for(let I=l.length-1;I>=0;I--){const G=l[I];if(!(G.idx>=f)&&G.vx0<=S&&G.vy0<=k&&G.vx1>=P&&G.vy1>=H){let W=!1,z=G.idx+1,K=0,X=!1;for(let V=G.idx+1;V<f;){const ie=V*L,pe=Math.round(c[ie+5]);if(pe===12){X=!1,V++;continue}if(pe===8){let ue=Math.round(c[ie+12]);if(ue<0&&(ue=0),V+1+ue>e&&(ue=e-V-1),c[ie+32]!==0){W=!0;break}const ge=Math.max(c[ie+7],0)*3+Math.max(c[ie+14],0)+4;let xe=c[ie],Z=c[ie+1],O=c[ie]+c[ie+2],Y=c[ie+1]+c[ie+3];for(let se=V+1;se<V+1+ue;se++){const de=se*L;Math.round(c[de+5])===12||c[de+2]<=0||c[de+3]<=0||(c[de]<xe&&(xe=c[de]),c[de+1]<Z&&(Z=c[de+1]),c[de]+c[de+2]>O&&(O=c[de]+c[de+2]),c[de+1]+c[de+3]>Y&&(Y=c[de+1]+c[de+3]))}if(O+ge>N[0]&&xe-ge<N[2]&&Y+ge>N[1]&&Z-ge<N[3]){W=!0;break}X=!1,V+=1+ue;continue}if(pe===9){if(Lg(V,V,N)){W=!0;break}X=!1,V++;continue}const re=c[ie+20];if(re<0?(!X||re!==K)&&(z=V,K=re,X=!0):(z=V,X=!1),Lg(V,z,N)){W=!0;break}V++}W||(Wn[_]=G.tid,_s++);break}}}}}_++}return _s}function xw(e,t){const r=Fg(e);let i=-1,a=-1,o=-1,l=-1,f=-1,s=-1;for(let p=0;p<en;p++){if(Mu.has(p)||Zo.has(vt[p]))continue;const _=vt[p];if((s<0||_.used<vt[s].used)&&(s=p),_.used>t)continue;const m=_.bt!==null,h=m&&_.bw===r.w&&_.bh===r.h&&_.bf===r.format;_.valid?h&&(o<0||_.used<vt[o].used)&&(o=p):h?i<0&&(i=p):m?l<0&&(l=p):a<0&&(a=p),(f<0||_.used<vt[f].used)&&(f=p)}const u=i>=0?i:a>=0?a:o>=0?o:l>=0?l:f>=0?f:s,d=vt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const p=d.bt,_=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=p,r.fb=_}else{d.bt&&(n.deleteFramebuffer(d.bfb),n.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const p=Gn(d.bf,d.bw,d.bh);r.t=p.t,r.fb=p.fb}return d}function bw(e,t){t.used=++Jl,t.lastFrame=Va+1,dw(e,t.bt,t.bw,t.bh)}const mr=new Map;function Qf(e,t){const r=c[e*L+20],i=t&&t.valid?t.key:null;mr.has(r)?mr.get(r)!==i&&mr.set(r,null):mr.set(r,i)}function vw(e,t,r,i){(!e.under||e.under.length<Ji||e.under.length>Math.max(Ji*4,L*64))&&(e.under=new Float32Array(Math.max(Ji,L)));const a=e.under;let o=null,l=0;for(let s=0;s<Zi;s++){const u=sn[s]*L,d=c[u+20];if(d<0){const p=mr.get(d);if(!p||d===c[i*L+20])return;(o??=[])[s]=p}for(let p=0;p<L;p++)a[l+p]=c[u+p];l+=L}for(let s=0;s<Zl;s+=2){const u=Ft[s]*L,d=Ft[s+1]*L;a.set(c.subarray(u,d),l),l+=d-u}e.underN=Ji,e.picked=Zi,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const f=i*L;e.gx=c[f],e.gy=c[f+1],e.gw=c[f+2],e.gh=c[f+3],e.gkind=c[f+5],e.key=r,e.refs=o,e.gamutP3=Qe?1:0,e.valid=!0}function ww(e,t,r,i,a,o,l,f,s=null){Su=-1;const u=Qo(e,t,r,s);if(!u)return Qf(e,null),!1;const d=[Ln(),Pn(),si(),a,o,l];let p=$e===Re?.fb?$f.get(e):null,_=p||yp(e,r,i,u,s);!p&&_&&(p=Bg(u,d,e));let m=!1;if(!p){m=!0,pw(u),p=xw(u,f);const w=!Ge||u.px0>=le[0]&&u.px0+u.w<=le[0]+le[2]&&u.pb0>=le[1]&&u.pb0+u.h<=le[1]+le[3];_&&!pr&&w&&(vw(p,u,d,e),p.valid||(_=!1))}Qf(e,p),Su=vt.indexOf(p),bw(u,p);const h=m&&(_||!ns),g=dg(e,r,u,h,dt,ts,cn,m&&!h,p.valid?p.key:null),b=g.length>0;b&&Jv(g,ts);const x=Vv(e,t,r,h,ts,cn,s);return fp(),m||b||x?vi():(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,dt||Ae),mt++),!0}function vi(){n.bindFramebuffer(n.FRAMEBUFFER,$e);const e=pu();n.viewport(0,0-e,Ln(),Pn()),Ge?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1]-e,le[2],le[3])):n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),n.bindVertexArray(Bi),n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Fn||Ae),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,yr),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,dt||Ae),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,ta[qo]||Ae),n.activeTexture(n.TEXTURE5),n.bindTexture(n.TEXTURE_2D,ce.tex[ce.cur]||Ae),mt++,st=null}const xs=4096,Xg=16384,zg=2,Ew=8,Wg=140,oa=new Int32Array(Wg*5),rr=new Int32Array(Wg*5),mn={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},hn={x0:0,y0:0,x1:0,y1:0},Nt=new Float32Array(4),wi=[0,0],_n=new Int32Array(11),gn=new Int32Array(11),xn=new Int32Array(11),bn=new Int32Array(11);function qg(e,t,r,i){const a=e.x0+r,o=e.y0+r,l=e.x1-r,f=e.y1-r;if(t<o||t>f||l<=a)return!1;const s=t<(e.y0+e.y1)*.5,u=s?e.r0:e.r3,d=s?e.r1:e.r2,p=s?t-o:f-t;let _=0,m=0;const h=u-r;if(h>0&&p<h){const w=h-p;_=h-Math.sqrt(Math.max(h*h-w*w,0))}const g=d-r;if(g>0&&p<g){const w=g-p;m=g-Math.sqrt(Math.max(g*g-w*w,0))}const b=a+_,x=l-m;return wi[i]=b,wi[i+1]=x,b<x}function yw(e,t,r,i){const a=qg(e,t,i,0),o=wi[0],l=wi[1],f=qg(e,r,i,0),s=wi[0],u=wi[1],d=Math.max(o,s),p=Math.min(l,u);return wi[0]=d,wi[1]=p,a&&f&&d<p}function Ap(e,t,r,i,a){const o=c[e+2]*.5,l=c[e+3]*.5,f=Math.min(o,l);if(f<=r)return!1;for(let u=0;u<4;u++){const d=c[e+36+u];if(d<0){Nt[u]=Math.min(-d,f)*i;continue}const p=Math.min(d,f);if(p<=0){Nt[u]=0;continue}if(f-p<.25*p)return!1;Nt[u]=Math.min(p*1.25,f)*i}const s=r*i;return a.x0=c[e]*i+s,a.y0=(c[e+1]-t)*i+s,a.x1=(c[e]+c[e+2])*i-s,a.y1=(c[e+1]-t+c[e+3])*i-s,a.r0=Math.max(Nt[0]-s,0),a.r1=Math.max(Nt[1]-s,0),a.r2=Math.max(Nt[2]-s,0),a.r3=Math.max(Nt[3]-s,0),a.x0<a.x1&&a.y0<a.y1}function Tw(e,t){for(let r=16;r<L;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&c[e+r]!==c[t+r])return!1;return!0}function Kg(e,t,r,i,a,o,l){const f=t===2?c[e+7]*3+2:1;let s=Math.floor((c[e]-f)*r),u=Math.floor((c[e+1]-f)*r),d=Math.ceil((c[e]+c[e+2]+f)*r),p=Math.ceil((c[e+1]+c[e+3]+f)*r);c[e+35]<.5&&(s=Math.max(s,Math.floor(Math.max(c[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(c[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(c[e+18]*r,1e8))),p=Math.min(p,Math.ceil(Math.min(c[e+19]*r,1e8))),(c[e+24]>0||c[e+25]>0||c[e+26]>0||c[e+27]>0)&&(s=Math.max(s,Math.floor(Math.max(c[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(c[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(c[e+62]*r,1e8))+1),p=Math.min(p,Math.ceil(Math.min(c[e+63]*r,1e8))+1))),hn.x0=Math.max(s,i),hn.y0=Math.max(u,a),hn.x1=Math.min(d,o),hn.y1=Math.min(p,l)}function Rw(e,t,r,i,a,o,l,f){for(let K=0;K<4;K++)if(c[e+24+K]>0||c[e+44+K]!==0)return-1;if(c[e+53]!==0||c[e+55]!==0||c[e+57]!==0||c[e+59]!==0||c[e+35]>.5)return-1;Kg(e,0,t,r,i,a,o);const s=c[e+2]*.5,u=c[e+3]*.5,d=Math.min(s,u);for(let K=0;K<4;K++){const X=c[e+36+K];if(X<0){Nt[K]=Math.min(-X,d)*t;continue}const V=Math.min(X,d);if(V<=0){Nt[K]=0;continue}if(d-V<.25*V)return-1;Nt[K]=Math.min(V*1.25,d)*t}const p=zg,_=c[e]*t,m=c[e+1]*t,h=(c[e]+c[e+2])*t,g=(c[e+1]+c[e+3])*t,b=Math.max(Math.ceil(c[e+16]*t)+1,r),x=Math.max(Math.ceil(c[e+17]*t)+1,i),w=Math.min(Math.floor(c[e+18]*t)-1,a),y=Math.min(Math.floor(c[e+19]*t)-1,o),E=hn.x0,A=hn.x1,R=hn.y0,M=hn.y1;let F=Math.ceil(_+p),S=Math.floor(h-p),k=Math.ceil(m+p),P=Math.floor(g-p);if(F<b&&(F=b),S>w&&(S=w),k<x&&(k=x),P>y&&(P=y),F<E||k<R||S>A||P>M||F>=S||k>=P)return-1;let H=Math.ceil(_+Math.max(Nt[0],Nt[3])),N=Math.floor(h-Math.max(Nt[1],Nt[2])),I=Math.ceil(m+Math.max(Nt[0],Nt[1])),G=Math.floor(g-Math.max(Nt[3],Nt[2]));if(H<F&&(H=F),N>S&&(N=S),I<k&&(I=k),G>P&&(G=P),H>N){const K=(H+N)/2|0;H=N=K<F?F:K>S?S:K}if(I>G){const K=(I+G)/2|0;I=G=K<k?k:K>P?P:K}_n[0]=H,gn[0]=k,xn[0]=N,bn[0]=I,_n[1]=F,gn[1]=I,xn[1]=S,bn[1]=G,_n[2]=H,gn[2]=G,xn[2]=N,bn[2]=P,_n[3]=E,gn[3]=R,xn[3]=A,bn[3]=k,_n[4]=E,gn[4]=k,xn[4]=H,bn[4]=I,_n[5]=N,gn[5]=k,xn[5]=A,bn[5]=I,_n[6]=E,gn[6]=I,xn[6]=F,bn[6]=G,_n[7]=S,gn[7]=I,xn[7]=A,bn[7]=G,_n[8]=E,gn[8]=G,xn[8]=H,bn[8]=P,_n[9]=N,gn[9]=G,xn[9]=A,bn[9]=P,_n[10]=E,gn[10]=P,xn[10]=A,bn[10]=M;let W=0,z=0;for(let K=0;K<11;K++){const X=_n[K],V=gn[K],ie=xn[K],pe=bn[K];if(ie<=X||pe<=V)continue;const re=z*5;l[re]=X,l[re+1]=V,l[re+2]=ie,l[re+3]=pe,l[re+4]=K<3?1:0,K<3&&(W+=(ie-X)*(pe-V)),z++}return W<f||W<z*Xg?-1:z}function Aw(e){const t=Math.round(c[e*L+5]);return t===0||t===2}let ku=!0,Jf=!0;function Hg(e,t,r,i,a,o,l,f,s){if(!ku)return-1;const u=e*L,d=Math.round(c[u+5]);if(c[u+32]!==0||c[u+20]!==0||c[u+23]<0)return-1;if(d===2){if(c[u+12]<-.5)return-1;if(c[u+12]>.5){if(!Ap(u,c[u+13],0,r,mn))return-1}else{if(e+1>=t)return-1;const X=u+L;if(Math.round(c[X+5])!==0||c[X+20]!==0||c[X+11]!==1||c[X+22]>0||c[X+6]>0&&c[X+15]!==1||!Tw(u,X))return-1;for(let V=0;V<4;V++)if(c[X+24+V]>0||c[X+44+V]>0)return-1;if(c[X+53]!==0||c[X+55]!==0||c[X+57]!==0||c[X+59]!==0||!Ap(X,0,0,r,mn))return-1}}else if(d===0){if(c[u+22]>0)return-1;if(c[u+11]>0&&c[u+6]<=0)return Math.abs(c[u+2])*Math.abs(c[u+3])*r*r<Xg?-1:Rw(u,r,i,a,o,l,f,s);if(c[u+11]!==0||c[u+6]<=0||!Ap(u,0,c[u+6],r,mn))return-1}else return-1;Kg(u,d,r,i,a,o,l);const p=hn.x0,_=hn.y0,m=hn.x1,h=hn.y1,g=m>p&&h>_?(m-p)*(h-_):0;if(g<=xs)return-1;const b=zg,x=_,w=h;let y=Math.ceil(mn.y0+b),E=Math.floor(mn.y1-b);const A=Math.max(mn.r0,mn.r1),R=Math.max(mn.r2,mn.r3),M=Math.max(p,Math.ceil(mn.x0+b)),F=Math.max(_,y),S=Math.min(m,Math.floor(mn.x1-b)),k=Math.min(h,E);if((S>M&&k>F?(S-M)*(k-F):0)<=2*xs)return-1;let H=y+Math.ceil(A),N=E-Math.ceil(R);H>N&&(H=N=(H+N)/2|0);const I=X=>X<x?x:X>w?w:X;y=I(y),E=I(E),H=I(H),N=I(N);let G=g+xs,W=-1,z=-1;const K=Math.max(H-y,E-N);for(let X=1;X<=32&&(X===1||(K/X|0)>=Ew);X*=2){let V=0,ie=0;for(let pe=0;pe<2*X+3;pe++){let re,ue;if(y>=E){if(pe>0)break;re=x,ue=w}else if(pe===0)re=x,ue=y;else if(pe<=X)re=y+((H-y)*(pe-1)/X|0),ue=y+((H-y)*pe/X|0);else if(pe===X+1)re=H,ue=N;else if(pe<=2*X+1){const Z=pe-X-2;re=N+((E-N)*Z/X|0),ue=N+((E-N)*(Z+1)/X|0)}else re=E,ue=w;if(re>=ue)continue;let ge=0,xe=0;if(re>=y&&ue<=E&&yw(mn,re,ue,b)&&(ge=Math.max(p,Math.ceil(wi[0])),xe=Math.min(m,Math.floor(wi[1]))),ge>=xe){if(m>p){const Z=V*5;rr[Z]=p,rr[Z+1]=re,rr[Z+2]=m,rr[Z+3]=ue,rr[Z+4]=0,V++,ie+=(m-p)*(ue-re)+xs}}else{if(ge>p){const Z=V*5;rr[Z]=p,rr[Z+1]=re,rr[Z+2]=ge,rr[Z+3]=ue,rr[Z+4]=0,V++,ie+=(ge-p)*(ue-re)+xs}if(m>xe){const Z=V*5;rr[Z]=xe,rr[Z+1]=re,rr[Z+2]=m,rr[Z+3]=ue,rr[Z+4]=0,V++,ie+=(m-xe)*(ue-re)+xs}}}if(ie<G&&(G=ie,z=V,f.set(rr.subarray(0,V*5),0)),W>=0&&ie>=W)break;W=ie}return z}function Ei(e,t){ng(e),n.drawArraysInstanced(n.TRIANGLES,0,6,t)}function Zf(e){if(!Jf)return!1;const t=e*L;return Math.round(c[t+5])===0&&c[t+6]<=0&&c[t+20]===0&&c[t+21]===0&&c[t+22]===0&&c[t+23]===0&&c[t+24]<=0&&c[t+25]<=0&&c[t+26]<=0&&c[t+27]<=0&&c[t+32]===0&&c[t+4]>=0&&c[t+36]===0&&c[t+37]===0&&c[t+38]===0&&c[t+39]===0&&c[t+44]===0&&c[t+45]===0&&c[t+46]===0&&c[t+47]===0&&c[t+53]===0&&c[t+55]===0&&c[t+57]===0&&c[t+59]===0}function Mp(e,t,r,i,a,o){if(!(t>0&&r>0))return!1;const l=e*L;return Math.round(c[l+5])===0&&c[l+2]>0&&c[l+3]>0&&c[l+4]===0&&c[l+6]<=0&&c[l+20]===0&&c[l+21]===0&&c[l+22]===0&&c[l+23]===0&&c[l+24]<=0&&c[l+25]<=0&&c[l+26]<=0&&c[l+27]<=0&&c[l+32]===0&&c[l+36]===0&&c[l+37]===0&&c[l+38]===0&&c[l+39]===0&&c[l+44]===0&&c[l+45]===0&&c[l+46]===0&&c[l+47]===0&&c[l+53]===0&&c[l+55]===0&&c[l+57]===0&&c[l+59]===0&&c[l]<=0&&c[l+1]<=0&&c[l]+c[l+2]>=t&&c[l+1]+c[l+3]>=r&&c[l+16]<=0&&c[l+17]<=0&&c[l+18]>=t&&c[l+19]>=r&&Math.abs(c[l+11]-1)<=1e-6&&Math.abs(c[l+8]-i)<=1e-6&&Math.abs(c[l+9]-a)<=1e-6&&Math.abs(c[l+10]-o)<=1e-6}function Mw(e,t,r){const i=Ln(),a=Pn(),o=si(),l=pu(),f=Ge?le[0]:0,s=Ge?a-(le[1]+le[3]):0,u=Ge?le[0]+le[2]:i,d=Ge?a-le[1]:a,p=We&&J===0||v.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let _=e;for(let m=e;m<t;m++){if(!Aw(m))continue;if(p){const w=m*L;if(Math.round(c[w+5])===0&&c[w+11]>0&&c[w+6]<=0&&(c[w+2]*c[w+3]*o*o<p||c[w+36]===0&&c[w+37]===0&&c[w+38]===0&&c[w+39]===0||c[w+22]!==0||c[w+23]!==0))continue}const h=Hg(m,r,o,f,s,u,d,oa,p);if(h<0)continue;m>_&&Ei(_,m-_),n.enable(n.SCISSOR_TEST);let g=!1;const b=i/o,x=a/o;for(let w=0;w<h;w++){const y=w*5,E=!!(oa[y+4]&&C_());(w===0||E!==g)&&(St(E?Da:st),E&&(qf!==b||Kf!==x)&&(n.uniform2f(uf,b,x),qf=b,Kf=x),g=E),n.scissor(oa[y],a-oa[y+3]-l,oa[y+2]-oa[y],oa[y+3]-oa[y+1]),Ei(m,1)}g&&St(st),Ge?n.scissor(le[0],le[1]-l,le[2],le[3]):n.disable(n.SCISSOR_TEST),_=m+1}t>_&&Ei(_,t-_)}const ve=12582912,Et=16777216,Qa=20971520,Du=4194303,Vg=1,Sp=2,Fp=4,kp=8,Dp=16,Yg=32,sR=64,Lu=-1,jg=1,$g=2,Qg=4,Jg=8,Sw=65536,Zg=8,Fw=16777216,vn=16,kw=256,Lp=268435456,Pp=1048576,e1=1572863,Dw=2097151,Oe=new Map;let el=new Float32Array(L*256);const qn=new Map;let ec=null,Kn=null;const Up=new Float32Array(64),Cp=new Float32Array(4);function Ja(e){if(e>=Et)return null;if(e>ve)return Oe.get(e-ve);if(e>ul)return Me.get(e-ul);if(e>gr){const t=pt.get(e-gr);return t&&t.shown&&t.uploadedGen!==t.shownGen&&ml(t),t}return e?ot.get(e):null}function t1(e,t){for(let r=0;r<t;r++){const i=r*L,a=Math.round(e[i+5]),o=e[i+20]|0;if(o>ve&&o<Et&&(a===4||a===17)){const l=Oe.get(o-ve);(!l||!l.topDown)&&(e[i+13]=1-e[i+13],e[i+15]=-e[i+15])}}}const Lw=4,Pw=1e4,Uw=100,r1=1e3,Wt=new Set,bs=new Set;let yi=[],Np=0,tc=1/0,n1=0,i1=0,Ip=-1/0;function Cw(){let e=0;for(const t of Oe.values())e+=t.w*t.h*(t.isF16?8:4);return e}function a1(){Oe.clear(),Wt.clear(),bs.clear(),yi=[],tc=1/0,Ip=-1/0}function o1(e){kt(e),fa(e),e.fb&&n.deleteFramebuffer(e.fb),e.tex&&n.deleteTexture(e.tex),e.tex=e.fb=null}function Nw(e,t,r){performance.now()-n1>=Pw&&(tc=1/0);const i=Cw()+t*r*4;if(i>=tc||n.isContextLost&&n.isContextLost())return null;const a=n.createTexture(),o=n.createFramebuffer();if(!a||!o)return a&&n.deleteTexture(a),o&&n.deleteFramebuffer(o),null;n.bindTexture(n.TEXTURE_2D,a),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,a,0);const l={tex:a,fb:o,w:t,h:r,isF16:!1,topDown:!1,job:null,unsure:!0,made:performance.now(),asked:!1};return yi.push({id:e,L:l,bytes:i,fence:null}),l}function Bp(){if(Np||!yi.length)return;const e=yi[yi.length-1];e.fence||(e.fence=Io()),Np=setTimeout(()=>{Np=0,me(0,Op)},Lw)}function l1(e,t,r){o1(t),Oe.delete(e);for(const i of Wt){const a=Oe.get(i);a?.job?.tids.has(ve+e)&&l1(i,a,!0)}r&&(i1=performance.now(),bs.add(e),G1(e))}function Op(e=!0,t=0){if(j||!n||!yi.length)return;if(n.isContextLost&&n.isContextLost()){yi=[];return}if(e&&!yi.some(l=>l.fence&&Bo(l.fence))){Bp();return}const r=yi;yi=[];const i=Tt(n),a=performance.now(),o=a-Ip<r1;for(const l of r){if(l.fence&&Un(l.fence,!1),Oe.get(l.id)!==l.L||!l.L.fb)continue;n.bindFramebuffer(n.FRAMEBUFFER,l.L.fb);const f=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(f&&!i){l.L.unsure=!1;continue}!f||o?(tc=Math.min(tc,l.bytes),n1=a):Ip=a,l1(l.id,l.L,l.id!==t)}n.bindFramebuffer(n.FRAMEBUFFER,null)}function Gp(e){for(const t of Wt){const r=Oe.get(t)?.job;r&&e(r,t)&&la(t)}}function Pu(e,t,r){const i=e.get(r);return i?(Wt.size&&Gp(a=>a.tids.has(t+r)),e.delete(r),Eo(t+r),i):null}function s1(e,t,r,i){Gp(({cells:a})=>{for(let o=0;o<a.length;o+=4)if(a[o]<e+r&&e<a[o]+a[o+2]&&a[o+1]<t+i&&t<a[o+1]+a[o+3])return!0;return!1})}function rc(e,t,r){const i=Oe.get(e);if(!i||!Wt.size)return i;const a=i.w!==t||i.h!==r;return Gp((o,l)=>l!==e&&o.tids.has(ve+e)&&(a||l>=Pp&&l<=Dw)),Oe.get(e)}function Iw(e,t,r,i,a,o){const l=performance.now(),f=rc(e,t,r),s=f&&f.job?f.job.at:l;let u=f;bs.delete(e);const d=()=>(n.bindFramebuffer(n.FRAMEBUFFER,null),0),p=()=>(u.unsure&&Op(!1,e),Oe.get(e)===u);if((!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps)&&(u&&o1(u),Oe.delete(e),u=Nw(e,t,r),!u||(Oe.set(e,u),f&&l-f.made<Uw&&!p())))return d();const _=dr>=0&&e>=Pp&&e<=e1&&Math.abs(i-Dn)<.001&&t===Or&&r===Gr,m={f64:a,count:o,scale:i,whole:_,angle:tr,at:s,pends:null,tids:new Set,cells:[],going:!1},h=()=>{for(let b=0;b<o*L;b+=L){const x=a[b+20]|0,w=Math.round(a[b+5]);(x>gr||x>0&&(w===4||w===17))&&m.tids.add(x),(w===1||w===3||w===7||w===11)&&m.cells.push(a[b+12],a[b+13],a[b+14],a[b+15])}},g=Wt.size>0;return g&&h(),Xp(u,m)?(m.f64=Float32Array.from(typeof a.subarray=="function"?a.subarray(0,o*L):a),g||h(),u.job=m,Wt.delete(e),Wt.add(e),Eo(ve+e),pn(ve+e),it=!1,Bp(),1):p()?(Bp(),Uu(e,u,m),1):d()}function Xp(e,t,r=new Set){if(r.add(t),J!==0||Ut||We||!Uf()||typeof requestAnimationFrame!="function"||typeof setTimeout!="function"||typeof document<"u"&&document.hidden||performance.now()-t.at>=(Zt()?Id:Lf))return!1;if(!t.pends){const a=c;try{c=t.f64,zr++,t.pends=qd(t.count,t.scale).slice(),cu(t.pends)}finally{c=a,zr++,an=-1,zi=0}}let i=!!e.unsure;for(const a of t.pends)Yd(a)||(i=!0);if(Wt.size)for(const a of t.tids){const o=a>ve?Oe.get(a-ve):null;o&&o.job&&!r.has(o.job)&&Xp(o,o.job,r)&&(i=!0)}return i}function Bw(){let e=!1;for(const t of Wt){const r=Oe.get(t)?.job?.pends;r&&!r.links&&r.every(Yd)&&jd(r)}for(const t of Wt){const r=Oe.get(t);!r||!r.job?Wt.delete(t):Xp(r,r.job)?e=!0:Uu(t,r,r.job)}return e}function f1(e,t){for(let r=0;r<e;r++){const i=c[r*L+20]|0;if(i>ve&&i<Et&&t(i-ve))return!0}return!1}function la(e){const t=Oe.get(e);return!t||!t.job||me(0,()=>Uu(e,t,t.job)),t}const zp=e=>e>ve&&e<Et?la(e-ve):Ja(e);function Uu(e,t,r){const{f64:i,count:a,scale:o}=r,l=t.w,f=t.h;r.going=!0;for(const R of r.tids){const M=R>ve?Oe.get(R-ve):null;M&&M.job&&!M.job.going&&Uu(R-ve,M,M.job)}if(Oe.get(e)!==t||(t.job=null,Wt.delete(e),t.unsure&&(Op(!1),Oe.get(e)!==t)))return;r.pends&&r.pends.links&&fu(r.pends,!1),jd(r.pends);const s=a*L;if(el.length<s+L&&(el=new Float32Array(s*2+L)),s>0){if(typeof i.subarray=="function")el.set(i.subarray(0,s),0);else for(let R=0;R<s;R++)el[R]=i[R];t1(el,a)}el.fill(0,s,s+L),zr++;const u=c,d=$e,p=Or,_=Gr,m=Dn,h=Ge,g=le[0],b=le[1],x=le[2],w=le[3],y=pr,E=dr,A=tr;try{c=el,$e=t.fb,r.angle!==A&&(tr=r.angle,mt++),dr=r.whole?0:-1,r.whole&&sp(a,cn),qt=-1,d0(a),p0(a,0,0,0,!1,0,l,f,o,!1)}finally{We?.turn?.pend.done&&!We.fence&&cr(We),tr=A,c=u,zr++,an=-1,zi=0,$e=d,dr=E,qt=-1,Or=p,Gr=_,Dn=m,Ge=h,le[0]=g,le[1]=b,le[2]=x,le[3]=w,pr=y,mt++,n.bindFramebuffer(n.FRAMEBUFFER,null)}z_(),t.gamutP3=Qe?1:0,t.topDown=!1,kt(t),Eo(ve+e),pn(ve+e),it=!1,t.asked&&(t.asked=!1,queueMicrotask(()=>{!j&&we&&we(ov,e,0)}))}v.layerSupported=()=>ee==="webgpu"?ht()?1:0:Rn()?1:0,v.layerRender=(e,t,r,i,a,o)=>{Fm(a,o)&&(a=_r,o=ir);const l=tr;return me(0,()=>{const f=tr,s=l!==f;s&&(tr=l,ht()||mt++);try{if(ht())return WT(e,t,r,i,a,o);if(!n||e<=0||e>=Et-ve||t<=0||r<=0||!(i>0)||o<0)return 0;for(let u=0;u<o;u++)if((a[u*L+20]|0)>=Et)return 0;return Iw(e,t,r,i,a,o)}finally{s&&(tr=f,ht()||mt++)}})||0},v.layerReady=e=>{if(ht())return 1;const t=Oe.get(e);return t&&t.job&&(t.asked=!0),t&&!t.job?1:0},v.layerDestroy=e=>{me(0,()=>{const t=Pu(Oe,ve,e);t&&(t.gpu3dWgpu&&Ee&&Ee.backend&&Ee.backend.gpu3dDestroyLayer&&Ee.backend.gpu3dDestroyLayer(t),kt(t),fa(t),t.wgpuTex&&Sc(t.wgpuTex),n&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex)),pn(ve+e),it=!1,_p(!0))})},v.layerReadRgba=(e,t)=>me(0,()=>{if(ee==="webgpu"||!n||(e|0)<=0||!t||!t.byteLength)return 0;const r=la(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const i=r.w|0,a=r.h|0,o=i*4,l=o*a;if(l<=0||t.byteLength<l)return 0;const f=n.getParameter(n.READ_FRAMEBUFFER_BINDING),s=n.getParameter(n.PACK_ALIGNMENT);try{if(Tt(n),n.bindFramebuffer(n.READ_FRAMEBUFFER,r.fb),n.getError()!==n.NO_ERROR)return 0;if(n.pixelStorei(n.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.FLOAT,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)for(let d=0;d<l;d++){const p=u[d];t[d]=p>0?p>=1?255:Math.round(p*255):0}else for(let d=0;d<a;d++){const p=(a-1-d)*o,_=d*o;for(let m=0;m<o;m++){const h=u[p+m];t[_+m]=h>0?h>=1?255:Math.round(h*255):0}}}else{const u=new Uint8Array(l);if(n.readPixels(0,0,i,a,n.RGBA,n.UNSIGNED_BYTE,u),n.getError()!==n.NO_ERROR)return 0;if(r.topDown)t.set(u);else for(let d=0;d<a;d++){const p=(a-1-d)*o;t.set(u.subarray(p,p+o),d*o)}}return l}finally{n.pixelStorei(n.PACK_ALIGNMENT,s||4),n.bindFramebuffer(n.READ_FRAMEBUFFER,f)}})||0,v.layerUploadRgba=(e,t,r,i)=>me(0,()=>{if(ee==="webgpu")return Ee&&Ee.backend&&Ee.backend.layerUploadRgba&&Ee.backend.layerUploadRgba(e|0,t|0,r|0,i)?1:0;const a=t|0,o=r|0;if(!n||(e|0)<=0||a<=0||o<=0||a>16384||o>16384||!i)return 0;const l=a*4,f=l*o;if(i.byteLength<f)return 0;la(e|0);let s=rc(e|0,a,o);if(s&&s.isF16)return 0;const u=!!(s&&s.tex&&s.fb&&s.w===a&&s.h===o);if(!u){const S=n.getParameter(n.MAX_TEXTURE_SIZE)|0;if(S<=0||a>S||o>S)return 0}const d=new Uint8Array(f);for(let S=0;S<o;S++){const k=(o-1-S)*l;d.set(i.subarray(k,k+l),S*l)}const p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING),h=n.getParameter(n.UNPACK_ALIGNMENT),g=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),b=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS);n.activeTexture(n.TEXTURE0);const E=n.getParameter(n.TEXTURE_BINDING_2D);let A=!0,R=null,M=null;try{if(!u)for(;n.getError()!==n.NO_ERROR;);if(n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),u?(n.bindTexture(n.TEXTURE_2D,s.tex),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),s.mipmaps&&n.generateMipmap(n.TEXTURE_2D)):(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,a,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texSubImage2D(n.TEXTURE_2D,0,0,0,a,o,n.RGBA,n.UNSIGNED_BYTE,d),M=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,M),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),A=!!R&&!!M&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE),!u&&n.getError()!==n.NO_ERROR)for(A=!1;n.getError()!==n.NO_ERROR;);}catch{A=!1}finally{n.pixelStorei(n.UNPACK_ALIGNMENT,h||4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!g),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!b),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,m),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,_)}let F=E;return u||(A?(s&&(kt(s),fa(s),F===s.tex&&(F=null),s.fb&&n.deleteFramebuffer(s.fb),s.tex&&n.deleteTexture(s.tex)),s={tex:R,fb:M,w:a,h:o,isF16:!1,f16Oom:!1,topDown:!1},Oe.set(e|0,s)):(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R))),n.bindTexture(n.TEXTURE_2D,F),n.activeTexture(p),A?(s.gamutP3=Qe?1:0,s.topDown=!1,kt(s),Eo(ve+(e|0)),pn(ve+(e|0)),it=!1,1):0})||0;const Pr=new Map;let Ow=1;function Cu(e,t=!1){if(!Pr.size)return;const r=[...Pr.entries()];Pr.clear();const i=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,i.push(o)));if(!i.length||j||!we)return;const a=()=>{for(let o=0;o<i.length&&!(j||!we);o++)we(Ff,i[o],-1);j||v.requestFrame()};t?queueMicrotask(a):a()}v.layerReadStart=e=>{const t=e|0;if(t<=0||j)return 0;const r=Oe.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const i=r.w|0,a=r.h|0,o=Ow++;if(ht()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Bt,cancelled:!1,notified:!1,data:null,w:i,h:a};return Pr.set(o,u),f2(t).then(d=>{if(!(u.cancelled||u.notified||j||Pr.get(o)!==u)){if(u.deviceGen!==Bt||!d||!d.px){Pr.delete(o),u.notified=!0,we&&we(Ff,o,-1),v.requestFrame();return}u.data=d.px,u.notified=!0,we&&we(Ff,o,d.px.byteLength),v.requestFrame()}},()=>{u.cancelled||u.notified||j||Pr.get(o)!==u||(Pr.delete(o),u.notified=!0,we&&we(Ff,o,-1),v.requestFrame())}),o}const l=new Uint8Array(i*a*4);if(v.layerReadRgba(t,l)!==l.byteLength)return 0;const s={layerId:t,layerGen:0,deviceGen:Bt,cancelled:!1,notified:!1,data:l,w:i,h:a};return Pr.set(o,s),queueMicrotask(()=>{s.cancelled||s.notified||j||Pr.get(o)!==s||(s.notified=!0,we&&we(Ff,o,l.byteLength),v.requestFrame())}),o},v.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const i=Pr.get(r);if(!i||i.cancelled||!i.data)return 0;const a=i.data.byteLength;return t.byteLength<a?0:(t.set(i.data),i.data=null,Pr.delete(r),a)},v.layerReadCancel=e=>{const t=e|0,r=Pr.get(t);r&&(r.cancelled=!0,r.data=null,Pr.delete(t))},v.layerReadRgbaAsync=async e=>{if(ht())return f2(e|0);const t=Oe.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return v.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Gw=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Xw=`#version 300 es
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
`,zw=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function c1(e){if(!n||!e||!e.src)return!1;const t=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(t,Gw),n.compileShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))return n.deleteShader(t),!1;const r=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(r,Xw+e.src+zw),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return console.error("invar custom shader compile failed:",n.getShaderInfoLog(r)),n.deleteShader(t),n.deleteShader(r),!1;const i=n.createProgram();return n.attachShader(i,t),n.attachShader(i,r),n.linkProgram(i),n.deleteShader(t),n.deleteShader(r),n.getProgramParameter(i,n.LINK_STATUS)?(e.prog&&n.deleteProgram(e.prog),e.prog=i,e.uRes=n.getUniformLocation(i,"invar_res"),e.uData=n.getUniformLocation(i,"u_data"),e.uFlip=n.getUniformLocation(i,"u_flip"),e.uTex=[n.getUniformLocation(i,"u_tex0"),n.getUniformLocation(i,"u_tex1"),n.getUniformLocation(i,"u_tex2"),n.getUniformLocation(i,"u_tex3")],!0):(console.error("invar custom shader link failed:",n.getProgramInfoLog(i)),n.deleteProgram(i),!1)}function Wp(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function qp(e){if(!e)return;n&&e.prog&&n.deleteProgram(e.prog),e.prog=null;const t=Wp();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}v.shaderCreate=(e,t,r="")=>me(0,()=>{if(j||!Q||e<=0||typeof t!="string"||!t)return 0;const i={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(ee==="webgpu"||ee==="pending"){const a=ee==="webgpu"?Wp():null;if(i.wgsl&&(ee==="pending"||a&&a.shaderCreate(i)))return qp(qn.get(e)),qn.set(e,i),1;if(i.wgpu=null,!Ui("wgpu-custom-shader",ee==="webgpu"||bf,!0))return 0}return!n||!c1(i)?0:(qp(qn.get(e)),qn.set(e,i),1)})||0,v.shaderDestroy=e=>{me(0,()=>{const t=qn.get(e);t&&(qn.delete(e),qp(t))})},v.shaderRun=(e,t,r,i,a,o,l,f,s)=>me(0,()=>{if(ee==="webgpu"){const y=qn.get(e);if(!y||e<=0||t<=0||r<=0||i<=0)return 0;const E=Wp(),A=E&&y.wgsl?E.shaderRun(y,t,r,i,a,o,l,f,s):-1;if(A!==-1)return A?1:0;if(ee==="webgpu"&&!Ui("wgpu-custom-shader",!0,!0))return 0}if(ee==="pending"||!n||e<=0||t<=0||r<=0||i<=0)return 0;const u=Math.min(4,Math.max(0,f|0)),d=ve+t;for(let y=0;y<u;y++){const E=l[y]|0;if(E===d||E>=Et)return 0;if(E>=ve){const A=la(E-ve);if(!A||!A.tex)return 0}}const p=qn.get(e);if(!p||!p.prog&&!c1(p))return 0;Kn===null&&(Kn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),la(t);let _=rc(t,r,i);const m=!_||_.w!==r||_.h!==i,h=!m&&!!_.f16Oom,g=(s&1)!==0&&Kn&&!h,b=(s&2)!==0;if(!m&&_.topDown&&_.isF16===g&&!!_.mipmaps===b&&!zu(_,t,!1))return 0;if(m||_.isF16!==g||!!_.mipmaps!==b){const y=b?32-Math.clz32(Math.max(r,i)):1;_&&(kt(_),fa(_),_.fb&&n.deleteFramebuffer(_.fb),_.tex&&n.deleteTexture(_.tex));let E=g,A=!1,R=null,M=null;if(E){Tt(n),R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA16F,r,i);let F=!1,S=!1,k;for(;(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;let P=n.FRAMEBUFFER_UNSUPPORTED;if(!F&&!S){for(n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,b?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0);(k=n.getError())!==n.NO_ERROR;)k===n.OUT_OF_MEMORY?F=!0:S=!0;!F&&!S&&(P=n.checkFramebufferStatus(n.FRAMEBUFFER))}if(F||S||P!==n.FRAMEBUFFER_COMPLETE)for(M&&n.deleteFramebuffer(M),R&&n.deleteTexture(R),R=null,M=null,E=!1,F&&!S?A=!0:Kn=!1;n.getError()!==n.NO_ERROR;);}if(!R&&(R=n.createTexture(),n.bindTexture(n.TEXTURE_2D,R),n.texStorage2D(n.TEXTURE_2D,y,n.RGBA8,r,i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,b?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),M=n.createFramebuffer(),n.bindFramebuffer(n.FRAMEBUFFER,M),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE))return n.deleteFramebuffer(M),n.deleteTexture(R),n.bindFramebuffer(n.FRAMEBUFFER,null),0;_={tex:R,fb:M,w:r,h:i,isF16:E,mipmaps:b,mips:y,f16Oom:A,topDown:!1},Oe.set(t,_)}ec||(ec=n.createVertexArray()),Up.fill(0);const x=Math.min(64,Math.max(0,o|0));for(let y=0;y<x;y++)Up[y]=a[y];Cp.fill(0);const w=[Ae,Ae,Ae,Ae];for(let y=0;y<u;y++){const E=l[y]|0;if(E<=0)continue;const A=Ja(E);A&&A.tex&&(w[y]=A.tex,E>ve&&!A.topDown&&(Cp[y]=1))}n.bindFramebuffer(n.FRAMEBUFFER,_.fb),n.viewport(0,0,r,i),n.disable(n.SCISSOR_TEST),n.disable(n.BLEND),St(p.prog),p.uRes&&n.uniform2f(p.uRes,r,i),p.uData&&n.uniform4fv(p.uData,Up),p.uFlip&&n.uniform4fv(p.uFlip,Cp);for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,w[y]),p.uTex[y]&&n.uniform1i(p.uTex[y],y);n.bindVertexArray(ec),n.drawArrays(n.TRIANGLES,0,3),b&&(n.bindTexture(n.TEXTURE_2D,_.tex),n.generateMipmap(n.TEXTURE_2D));for(let y=0;y<4;y++)n.activeTexture(n.TEXTURE0+y),n.bindTexture(n.TEXTURE_2D,Ae);return n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),St(null),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),st=null,mt++,_.gamutP3=void 0,_.topDown=!1,kt(_),Eo(ve+t),pn(ve+t),it=!1,1})||0;let Kp=null,vs=null,ws=null,Es=null,ys=null,yt=null;function Ww(){if(Kp===n&&vs&&ws&&Es&&ys)return!0;Kp=null,vs=null,ws=null,Es=null,ys=null,yt=null;const e=`#version 300 es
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
}`,r=n.createShader(n.VERTEX_SHADER);if(n.shaderSource(r,e),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))return n.deleteShader(r),!1;const i=n.createShader(n.FRAGMENT_SHADER);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))return n.deleteShader(r),n.deleteShader(i),!1;const a=n.createProgram();return n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),n.getProgramParameter(a,n.LINK_STATUS)?(vs=a,yt={view:n.getUniformLocation(a,"u_view"),sel1:n.getUniformLocation(a,"u_sel1"),sel2:n.getUniformLocation(a,"u_sel2"),tint:n.getUniformLocation(a,"u_tint"),params:n.getUniformLocation(a,"u_params"),flip:n.getUniformLocation(a,"u_flip"),t0:n.getUniformLocation(a,"u_t0"),t1:n.getUniformLocation(a,"u_t1")},ws=n.createVertexArray(),Es=n.createBuffer(),ys=n.createBuffer(),Kp=n,!0):(n.deleteProgram(a),!1)}function Za(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}v.meshDrawBatch=(e,t,r,i,a,o,l,f,s,u)=>me(0,()=>{if(ee==="webgpu")return Ee&&Ee.backend&&Ee.backend.meshDrawBatch(e,t,r,i,a,o,l,f,s,u)?1:0;if(!n||e<=0||t<=0||r<=0||o<0||f<0||u<0||o>0&&(!a||a.length<o*4)||f>0&&(!l||l.length<f)||u>0&&(!s||s.length<u*24))return 0;const d=ve+e;for(let m=0;m<u;m++){const h=m*24,g=Za(s[h]),b=Za(s[h+1]),x=Za(s[h+2]),w=Za(s[h+3]),y=Za(s[h+4]),E=Za(s[h+5]),A=Za(s[h+6]);if(g===null||b===null||x===null||w===null||y===null||E===null||A===null||w===d||y===d||w>=Et||y>=Et||E<0||E>6||A<0||A>2||b<3||g<0||b>f-g||x<0||x>=o)return 0;const R=o-x;for(let M=0;M<b;M++){const F=l[g+M];if(F<0||F>=R)return 0}}if(Wt.size)for(let m=0;m<u;m++)zp(s[m*24+3]),zp(s[m*24+4]);if(!Ww())return 0;la(e);let p=rc(e,t,r);if(p&&p.isF16)return 0;let _=!1;if(!p||p.w!==t||p.h!==r){_=!0,p&&(kt(p),fa(p),p.fb&&n.deleteFramebuffer(p.fb),p.tex&&n.deleteTexture(p.tex));const m=n.createTexture();n.bindTexture(n.TEXTURE_2D,m),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);const h=n.createFramebuffer();if(n.bindFramebuffer(n.FRAMEBUFFER,h),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return n.deleteFramebuffer(h),n.deleteTexture(m),n.bindFramebuffer(n.FRAMEBUFFER,null),0;p={tex:m,fb:h,w:t,h:r,isF16:!1,f16Oom:!1,topDown:!1},Oe.set(e,p)}if(!i&&!_&&p.topDown&&!zu(p,e,!1))return 0;if(n.bindFramebuffer(n.FRAMEBUFFER,p.fb),n.viewport(0,0,t,r),n.disable(n.SCISSOR_TEST),n.disable(n.CULL_FACE),n.colorMask(!0,!0,!0,!0),(i||_)&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),u>0&&o>0&&f>0&&a&&l){n.enable(n.BLEND),St(vs),n.bindVertexArray(ws),n.bindBuffer(n.ARRAY_BUFFER,Es),n.bufferData(n.ARRAY_BUFFER,a.subarray(0,o*4),n.STREAM_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,ys),n.bufferData(n.ELEMENT_ARRAY_BUFFER,l.subarray(0,f),n.STREAM_DRAW),n.enableVertexAttribArray(0),n.enableVertexAttribArray(1),yt.t0&&n.uniform1i(yt.t0,0),yt.t1&&n.uniform1i(yt.t1,1);let m=-1,h=-1;for(let g=0;g<u;g++){const b=g*24,x=s[b]|0,w=s[b+1]|0,y=s[b+2]|0;if(w<3||x<0||x+w>f||y<0||y>=o)continue;const E=s[b+3]|0,A=s[b+4]|0;let R=s[b+5]|0;if((R<0||R>6)&&(R=0),R!==m&&(R===0?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA)):R===1?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.DST_COLOR,n.ZERO,n.ZERO,n.ONE)):R===2?(n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)):(n.colorMask(R===3,R===4,R===5,R===6),n.blendEquationSeparate(n.MAX,n.MAX),n.blendFuncSeparate(n.ONE,n.ONE,n.ONE,n.ONE)),m=R),y!==h){const S=y*16;n.vertexAttribPointer(0,2,n.FLOAT,!1,16,S),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,S+8),h=y}yt.view&&n.uniform4f(yt.view,s[b+8],s[b+9],s[b+10],s[b+11]),yt.sel1&&n.uniform4f(yt.sel1,s[b+12],s[b+13],s[b+14],s[b+15]),yt.sel2&&n.uniform4f(yt.sel2,s[b+16],s[b+17],s[b+18],s[b+19]),yt.tint&&n.uniform4f(yt.tint,s[b+20],s[b+21],s[b+22],s[b+7]),yt.params&&n.uniform4f(yt.params,s[b+6],E>0?1:0,0,0);const M=E>0?Ja(E):null,F=A>0?Ja(A):null;yt.flip&&n.uniform2f(yt.flip,E>ve&&E<Et&&!(M&&M.topDown)?1:0,A>ve&&A<Et&&!(F&&F.topDown)?1:0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M&&M.tex?M.tex:Ae),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,F&&F.tex?F.tex:Ae),n.drawElements(n.TRIANGLES,w,n.UNSIGNED_INT,x*4)}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Ae),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Ae),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),St(null)}return n.colorMask(!0,!0,!0,!0),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA),n.enable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,null),p.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Ae)),st=null,mt++,p.gamutP3=void 0,p.topDown=!1,kt(p),Eo(ve+e),pn(ve+e),it=!1,1})||0;const u1=[4,8,12,16,4];function d1(e){const t=new DataView(e.buffer,e.byteOffset,e.byteLength),r=e.byteLength;let i=0;return{get pos(){return i},len:r,i32(){if(i+4>r)return null;const a=t.getInt32(i,!0);return i+=4,a},f32(){if(i+4>r)return null;const a=t.getFloat32(i,!0);return i+=4,a},bool(){const a=this.i32();return a===0||a===1?a===1:null},str(){const a=this.i32();if(a===null||a<0||a>r-i)return null;const o=a===0?"":H0(e.subarray(i,i+a));return i+=a,o}}}function Hp(e){if(!e||!(e.byteLength>0))return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),r=d1(t),i=r.str(),a=r.str(),o=r.str(),l=r.str(),f=r.str();if(i===null||a===null||o===null||l===null||f===null)return null;const s=r.i32();if(s===null||s<0||s>vn)return null;const u=[];let d=0;for(let O=0;O<s;O++){const Y=r.i32(),se=r.str();if(Y===null||Y<0||Y>=vn||d&1<<Y||se===null)return null;d|=1<<Y,u.push({slot:Y,name:se})}const p=r.i32();if(p===null||p<0||p>vn)return null;const _=[];let m=0;for(let O=0;O<p;O++){const Y=r.i32(),se=r.i32(),de=r.str();if(Y===null||Y<0||Y>=vn||se===null||se<0||se>=vn||m&1<<Y||de===null)return null;m|=1<<Y,_.push({texSlot:Y,sampSlot:se,name:de})}const h=r.i32(),g=r.i32();if(h===null||h<0||g===null||g<0||g>vn)return null;const b=[];let x=0;for(let O=0;O<g;O++){const Y=r.i32(),se=r.i32(),de=r.i32();if(Y===null||Y<0||Y>=vn||x&1<<Y||se===null||se<0||se>4||de===null||de<0)return null;x|=1<<Y,b.push({location:Y,format:se,offset:de})}const w=r.i32(),y=r.bool(),E=r.i32(),A=r.i32(),R=r.i32(),M=r.i32(),F=r.bool(),S=r.bool(),k=r.i32(),P=r.bool(),H=r.i32(),N=r.i32(),I=r.i32(),G=r.i32(),W=r.i32(),z=r.i32();if(w===null||w!==0&&w!==3&&w!==7||y===null||E!==1&&E!==4||A===null||A<0||A>2||R===null||R<0||R>2||M===null||M<0||M>1||F===null||S===null||k===null||k<0||k>8||P===null||H===null||N===null||I===null||G===null||W===null||z===null||H<0||H>9||N<0||N>9||I<0||I>4||G<0||G>9||W<0||W>9||z<0||z>4)return null;let K=!1,X=0,V=0,ie=[{stride:h,stepMode:0,attrs:b.slice()}],pe="",re="",ue="",ge="",xe="",Z="";if(r.pos<r.len){const O=r.bool(),Y=r.f32(),se=r.f32(),de=r.i32();if(O===null||Y===null||!Number.isFinite(Y)||se===null||!Number.isFinite(se)||de===null||de<1||de>Zg)return null;K=O,X=Y,V=se,ie=[];for(let Se=0;Se<de;Se++){const He=r.i32(),Ue=r.i32();if(He===null||He<0||Ue!==0&&Ue!==1)return null;ie.push({stride:He,stepMode:Ue,attrs:[]})}for(let Se=0;Se<g;Se++){const He=r.i32();if(He===null||He<0||He>=de)return null;ie[He].attrs.push(b[Se])}}for(let O=0;O<ie.length;O++){const Y=ie[O];for(let se=0;se<Y.attrs.length;se++){const de=Y.attrs[se],Se=u1[de.format];if(de.offset+Se>Y.stride)return null}}return r.pos<r.len&&(pe=r.str(),re=r.str(),ue=r.str(),pe===null||re===null||ue===null)||r.pos<r.len&&(ge=r.str(),xe=r.str(),Z=r.str(),ge===null||xe===null||Z===null)||r.pos!==r.len?null:{glslVs:i,glslFs:a,mslSrc:o,mslVs:l,mslFs:f,hlslSrc:pe,hlslVs:re,hlslFs:ue,wgslSrc:ge,wgslVs:xe,wgslFs:Z,uniformBlocks:u,textureBindings:_,streams:ie,attrs:b,colorFormat:w,hasDepth:y,sampleCount:E,topology:A,cullMode:R,frontFace:M,depthTest:F,depthWrite:S,depthCompare:k,blendEnabled:P,srcRgb:H,dstRgb:N,opRgb:I,srcAlpha:G,dstAlpha:W,opAlpha:z,polygonOffsetEnabled:K,polygonOffsetFactor:X,polygonOffsetUnits:V}}function p1(e,t){if(!t||t.byteLength<4||t.byteLength>Lp)return null;const r=e?e.length|0:0;if(r<0||r>kw)return null;const i=t instanceof Uint8Array?t:new Uint8Array(t.buffer||t,t.byteOffset||0,t.byteLength),a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=i.byteLength;if(a.getInt32(0,!0)!==r)return null;if(r===0)return o===4?[]:null;const f=new Set;for(let d=0;d<r;d++){const p=e[d]|0;if(p<=0||f.has(p))return null;f.add(p)}let s=4;const u=[];for(let d=0;d<r;d++){if(s+4>o)return null;const p=a.getInt32(s,!0);if(s+=4,p<=0||p>o-s)return null;const _=Hp(i.subarray(s,s+p));if(!_)return null;u.push(_),s+=p}return s===o?u:null}function m1(e,t,r,i,a,o,l){if(!e||!(e.byteLength>0)||t<=0||r<=0||i<=0||o!==1&&o!==4)return null;const f=e instanceof Uint8Array?e:new Uint8Array(e.buffer||e,e.byteOffset||0,e.byteLength),s=d1(f),u=s.i32();if(u!==0&&u!==1)return null;const d=[s.f32(),s.f32(),s.f32(),s.f32()];for(let R=0;R<4;R++)if(d[R]===null||!Number.isFinite(d[R]))return null;const p=s.i32(),_=s.f32();if(p!==0&&p!==1||_===null||!Number.isFinite(_)||_<0||_>1||o===4&&u!==1||a&&p!==1)return null;const m=s.i32(),h=s.i32(),g=s.i32(),b=s.i32();if(m===null||h===null||g===null||b===null||m<0||h<0||g<=0||b<=0||m>t-g||h>r-b)return null;const x=s.i32();if(x===null||x<0||x>Sw||x*60>s.len-s.pos)return null;const w=ve+i,y=Et+i,E=(l&Dp)!==0,A=[];for(let R=0;R<x;R++){const M=s.i32(),F=s.i32();if(M===null||M<=0||F===null||F<1||F>Zg)return null;const S=[];for(let Z=0;Z<F;Z++){const O=s.i32();if(O===null||O<=0)return null;S.push(O)}const k=s.i32(),P=s.i32(),H=s.i32(),N=s.i32(),I=s.i32();if(k===null||k<0||P!==0&&P!==1||H===null||H<0||N===null||N<0||I===null||I<0||I>Fw)return null;const G=s.i32();if(G===null||G<0||G>vn)return null;const W=[];let z=0;for(let Z=0;Z<G;Z++){const O=s.i32(),Y=s.i32();if(O===null||O<0||O>=vn||z&1<<O||Y===null||Y<=0)return null;z|=1<<O,W.push({slot:O,bufId:Y})}const K=s.i32();if(K===null||K<0||K>vn)return null;const X=[];let V=0;const ie=new Map;for(let Z=0;Z<K;Z++){const O=s.i32(),Y=s.i32(),se=s.i32(),de=s.i32();if(O===null||O<0||O>=vn||Y===null||Y<0||Y>=vn||V&1<<O||se===null||se<=0||de===null||de<=0||ie.has(Y)&&ie.get(Y)!==de||se===w||se===y||se===Et||se===Qa||se>=Qa+Du+1||se>Et&&se<Qa&&!E)return null;V|=1<<O,ie.set(Y,de),X.push({tslot:O,sslot:Y,tid:se,sid:de})}const pe=s.i32(),re=s.i32(),ue=s.i32(),ge=s.i32(),xe=s.i32();if(pe!==0&&pe!==1||re===null||ue===null||ge===null||xe===null||pe===1&&(ge<0||xe<0))return null;A.push({pipeId:M,vbIds:S,ibId:k,ibU32:P===1,count:H,first:N,instCount:I,uniforms:W,textures:X,hasSc:pe===1,sx:re,sy:ue,sw:ge,sh:xe})}return s.pos!==s.len?null:{hasCc:u===1,cc:d,hasCd:p===1,cd:_,vx:m,vy:h,vw:g,vh:b,draws:A}}function Vp(e){switch(e|0){case 0:return{bpp:4,wgpu:"rgba8unorm",kind:"u8"};case 1:return{bpp:4,wgpu:"rgba8unorm-srgb",kind:"srgb"};case 2:return{bpp:4,wgpu:"rg16float",kind:"f16x2"};case 3:return{bpp:8,wgpu:"rgba16float",kind:"f16x4"};case 6:return{bpp:16,wgpu:"rgba32float",kind:"f32x4"};default:return null}}function h1(e,t,r,i,a,o,l){if(!Number.isInteger(e)||e<=0||e>Du||!Number.isInteger(t)||!Number.isInteger(r)||t<=0||r<=0||l>0&&(t>l||r>l))return null;const f=Vp(i);if(!f)return null;const s=!!a;if(i===6&&s||!o||!(o.byteLength>0))return null;const u=t*r*f.bpp;if(!Number.isSafeInteger(u)||u!==o.byteLength)return null;const d=o instanceof Uint8Array?o:new Uint8Array(o.buffer||o,o.byteOffset||0,o.byteLength);return{info:f,wantMips:s,u8:d}}const Yp=new Float32Array(1),_1=new Uint32Array(Yp.buffer);function Nu(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function qw(e){return e<=0?0:e>=1?1:e<=.0031308?e*12.92:1.055*Math.pow(e,1/2.4)-.055}function jp(e){const t=e*255+.5;return t<=0?0:t>=255?255:t|0}function Iu(e){const t=(e&32768)<<16;let r=e>>10&31,i=e&1023,a;if(r===0)if(i===0)a=t;else{for(r=113;(i&1024)===0;)i<<=1,r--;i&=1023,a=t|r<<23|i<<13}else r===31?a=t|2139095040|i<<13:a=t|r+112<<23|i<<13;return _1[0]=a>>>0,Yp[0]}function Kw(e){Yp[0]=e;const t=_1[0],r=t>>>16&32768,i=(t>>>23&255)-127+15,a=t&8388607;if(i<=0){if(i<-10)return r;const f=a|8388608,s=14-i;let u=f>>>s;const d=f&(1<<s)-1,p=1<<s-1;return(d>p||d===p&&u&1)&&u++,r|u}if(i>=31)return i===143&&a!==0?r|32256:r|31744;let o=r|i<<10|a>>>13;const l=a&8191;return(l>4096||l===4096&&o&1)&&o++,o}function Hw(e,t,r,i,a,o){const l=Vp(e);if(!l||e===6)return null;const f=l.bpp,s=new Uint8Array(a*o*f),u=e===2||e===3?new DataView(t.buffer,t.byteOffset,t.byteLength):null,d=e===2||e===3?new DataView(s.buffer,s.byteOffset,s.byteLength):null;for(let p=0;p<o;p++){const _=Math.min(p*2,i-1),m=Math.min(_+1,i-1);for(let h=0;h<a;h++){const g=Math.min(h*2,r-1),b=Math.min(g+1,r-1),x=(_*r+g)*f,w=(_*r+b)*f,y=(m*r+g)*f,E=(m*r+b)*f,A=(p*a+h)*f;if(e===0)for(let R=0;R<4;R++)s[A+R]=jp((t[x+R]+t[w+R]+t[y+R]+t[E+R])*(.25/255));else if(e===1){for(let R=0;R<3;R++){const M=(Nu(t[x+R]/255)+Nu(t[w+R]/255)+Nu(t[y+R]/255)+Nu(t[E+R]/255))*.25;s[A+R]=jp(qw(M))}s[A+3]=jp((t[x+3]+t[w+3]+t[y+3]+t[E+3])*(.25/255))}else{const R=e===2?2:4;for(let M=0;M<R;M++){const F=(Iu(u.getUint16(x+M*2,!0))+Iu(u.getUint16(w+M*2,!0))+Iu(u.getUint16(y+M*2,!0))+Iu(u.getUint16(E+M*2,!0)))*.25;d.setUint16(A+M*2,Kw(F),!0)}}}}return s}function g1(e,t,r,i,a){const o=[{w:t,h:r,data:i}];if(!a||t<=1&&r<=1)return o;let l=t,f=r,s=i;for(;l>1||f>1;){const u=l>1?l>>1:1,d=f>1?f>>1:1,p=Hw(e,s,l,f,u,d);if(!p)return null;o.push({w:u,h:d,data:p}),s=p,l=u,f=d}return o}let sa=null,Ts=0,$p=0,Bu=0,nc=0,x1=0,ic=null,tl=null,rl=null,Ti=null;const Ri=new Map,nl=new Map,Hn=new Map,eo=[],il=new Map;function b1(){return v.env("INVAR_GPU3D_DEBUG")==="1"}const Vw=60,to=new Set;function Rs(){eo.length=0,Ri.clear(),nl.clear(),Hn.clear(),il.clear(),sa=null,Ts=0,$p=0,Bu=0,nc=0,x1=0,ic=null,tl=null,rl=null,Ti=null}function kt(e){if(!e||!e.gpu3dGl)return;const t=e.gpu3dGl;e.gpu3dGl=null,n&&n===sa&&!(n.isContextLost&&n.isContextLost())&&(t.passFb&&n.deleteFramebuffer(t.passFb),t.depthFb&&n.deleteFramebuffer(t.depthFb),t.resolvedDepthFb&&n.deleteFramebuffer(t.resolvedDepthFb),t.msaaColorRb&&n.deleteRenderbuffer(t.msaaColorRb),t.msaaDepthRb&&n.deleteRenderbuffer(t.msaaDepthRb),t.depthTex&&n.deleteTexture(t.depthTex),t.resolvedDepthTex&&n.deleteTexture(t.resolvedDepthTex))}function fa(e){if(to.delete(e),!e||!e.flip)return;const t=e.flip;e.flip=null,n&&!(n.isContextLost&&n.isContextLost())&&(t.fb&&n.deleteFramebuffer(t.fb),t.tex&&n.deleteTexture(t.tex))}function Yw(){const e=n&&n===sa&&!(n.isContextLost&&n.isContextLost());for(const t of Oe.values())kt(t),fa(t);if(e){for(const t of Ri.values())t.buf&&n.deleteBuffer(t.buf);for(const t of nl.values())t.samp&&n.deleteSampler(t.samp);for(const t of Hn.values())ro(t),t.was&&ro(t.was);for(const t of il.values())t.tex&&n.deleteTexture(t.tex);Ti&&n.deleteVertexArray(Ti)}Rs()}function Vn(){return!n||n.isContextLost&&n.isContextLost()?(Rs(),!1):(sa!==n&&(Rs(),sa=n,Ts=n.getParameter(n.MAX_SAMPLES)|0,$p=n.getParameter(n.MAX_TEXTURE_SIZE)|0,Bu=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS)|0,nc=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)|0,x1=n.getParameter(n.MAX_VERTEX_ATTRIBS)|0,Kn===null&&(Kn=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))),rl=n.DEPTH_COMPONENT32F),!0)}function v1(){if(!Vn())return!1;if(ic!==null)return ic;if(!Kn||Ts<4)return ic=!1,!1;let e=!1;const t=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),r=n.getParameter(n.RENDERBUFFER_BINDING);let i=null,a=null;try{Tt(n);const o=n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES);for(o&&o.length>0&&o[0]>=4&&(i=n.createRenderbuffer(),a=n.createFramebuffer(),n.bindRenderbuffer(n.RENDERBUFFER,i),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,n.RGBA16F,2,2),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,i),e=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{a&&n.deleteFramebuffer(a),i&&n.deleteRenderbuffer(i),n.bindRenderbuffer(n.RENDERBUFFER,r),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,t)}return ic=e,e}function w1(){if(!Vn())return!1;if(tl!==null)return tl;if(Ts<4)return tl=!1,!1;let e=!1;const t=n.getParameter(n.READ_FRAMEBUFFER_BINDING),r=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),i=n.getParameter(n.RENDERBUFFER_BINDING),a=n.getParameter(n.ACTIVE_TEXTURE);n.activeTexture(n.TEXTURE0);const o=n.getParameter(n.TEXTURE_BINDING_2D);let l=null,f=null,s=null,u=null;try{for(Tt(n),l=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,l),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,rl,2,2),f=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,f),n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,l),s=n.createTexture(),n.bindTexture(n.TEXTURE_2D,s),n.texStorage2D(n.TEXTURE_2D,1,rl,2,2),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),u=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s,0),n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.blitFramebuffer(0,0,2,2,0,0,2,2,n.DEPTH_BUFFER_BIT,n.NEAREST),e=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{e=!1}finally{f&&n.deleteFramebuffer(f),u&&n.deleteFramebuffer(u),l&&n.deleteRenderbuffer(l),s&&n.deleteTexture(s),n.bindTexture(n.TEXTURE_2D,o),n.activeTexture(a),n.bindRenderbuffer(n.RENDERBUFFER,i),n.bindFramebuffer(n.READ_FRAMEBUFFER,t),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,r)}return tl=e,e}function Qp(){if(!Vn())return 0;let e=Vg|Dp;return Ts>=4&&(e|=Sp),Kn&&(e|=Fp),v1()&&(e|=kp),w1()&&(e|=Yg),e}function jw(e){return e===1||e===2?n.ELEMENT_ARRAY_BUFFER:e===3?n.UNIFORM_BUFFER:n.ARRAY_BUFFER}function E1(e){return e===1?2:e===2?4:0}function y1(e){return e instanceof Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e)}function al(e,t,r,i){let a=-1;const o=r+i;if(t===2)for(let l=r;l<o;l++){const f=l*2,s=e[f]|e[f+1]<<8;s!==65535&&s>a&&(a=s)}else for(let l=r;l<o;l++){const f=l*4,s=(e[f]|e[f+1]<<8|e[f+2]<<16|e[f+3]<<24)>>>0;s!==4294967295&&s>a&&(a=s)}return a}function $w(e,t,r,i){const a=e.sliceMaxCache;if(!a)return al(e.shadow,t,r,i);const o=r+":"+i,l=a.get(o);if(l!==void 0)return l.max;const f=al(e.shadow,t,r,i);return a.size>=256&&a.clear(),a.set(o,{first:r,end:r+i,max:f}),f}function Qw(e,t,r){if(!Vn()||e<=0||t<0||t>3||!r||r.byteLength<=0||r.byteLength>Lp)return 0;const i=E1(t),a=jw(t),o=i?y1(r).slice():null,l=o||r,f=n.getParameter(a===n.ARRAY_BUFFER?n.ARRAY_BUFFER_BINDING:a===n.ELEMENT_ARRAY_BUFFER?n.ELEMENT_ARRAY_BUFFER_BINDING:n.UNIFORM_BUFFER_BINDING),s=n.createBuffer();if(!s)return 0;let u=!0;try{Tt(n),n.bindBuffer(a,s),n.bufferData(a,l,n.DYNAMIC_DRAW),n.getError()!==n.NO_ERROR&&(u=!1)}catch{u=!1}finally{n.bindBuffer(a,f)}if(!u)return n.deleteBuffer(s),0;const d=Ri.get(e);return d&&d.buf&&n.deleteBuffer(d.buf),Ri.set(e,{buf:s,usage:t,target:a,byteLen:l.byteLength,shadow:o,maxIndex:i?al(o,i,0,Math.floor(o.byteLength/i)):0,sliceMaxCache:i?new Map:null}),1}function Jw(e,t,r){if(!Vn()||e<=0||t<0||!r||r.byteLength<=0)return 0;const i=Ri.get(e);if(!i||!i.buf||t>i.byteLen||r.byteLength>i.byteLen-t)return 0;const a=E1(i.usage),o=a?y1(r).slice():null,l=o||r,f=b1();try{if(f&&Tt(n),i.target===n.ELEMENT_ARRAY_BUFFER&&n.bindVertexArray(null),n.bindBuffer(i.target,i.buf),n.bufferSubData(i.target,t,l),f){const s=n.getError();if(s!==n.NO_ERROR){for(v.log("invar webgl2 gpu3d GL error at bufferUpdate: 0x"+s.toString(16));n.getError()!==n.NO_ERROR;);return 0}}if(a){const s=Math.floor(i.byteLen/a);if(t===0&&o.byteLength===i.byteLen)i.shadow.set(o,0),i.maxIndex=al(i.shadow,a,0,s),i.sliceMaxCache&&i.sliceMaxCache.clear();else{const u=Math.floor(t/a),d=Math.min(s,Math.ceil((t+o.byteLength)/a));if(d>u){const p=i.maxIndex,_=al(i.shadow,a,u,d-u);i.shadow.set(o,t);const m=al(i.shadow,a,u,d-u);if(m>=p?i.maxIndex=m:_===p&&(i.maxIndex=al(i.shadow,a,0,s)),i.sliceMaxCache&&i.sliceMaxCache.size>0)for(const[h,g]of i.sliceMaxCache)g.first<d&&u<g.end&&i.sliceMaxCache.delete(h)}else i.shadow.set(o,t)}}return 1}catch{return 0}finally{n.bindBuffer(i.target,null)}}function Zw(e){const t=Ri.get(e);t&&(Ri.delete(e),n&&n===sa&&!(n.isContextLost&&n.isContextLost())&&t.buf&&n.deleteBuffer(t.buf))}function T1(e){return e===1?n.REPEAT:e===2?n.MIRRORED_REPEAT:n.CLAMP_TO_EDGE}function R1(e,t){return t?e===0||e===3||e===5?n.NEAREST:n.LINEAR:e===0?n.NEAREST:e===1?n.LINEAR:e===2?n.LINEAR_MIPMAP_LINEAR:e===3?n.NEAREST_MIPMAP_NEAREST:e===4?n.LINEAR_MIPMAP_NEAREST:n.NEAREST_MIPMAP_LINEAR}function A1(e){return e===1?n.NEVER:e===2?n.LESS:e===3?n.EQUAL:e===4?n.LEQUAL:e===5?n.GREATER:e===6?n.NOTEQUAL:e===7?n.GEQUAL:n.ALWAYS}function Ou(e){return e===0?n.ZERO:e===1?n.ONE:e===2?n.SRC_COLOR:e===3?n.ONE_MINUS_SRC_COLOR:e===4?n.SRC_ALPHA:e===5?n.ONE_MINUS_SRC_ALPHA:e===6?n.DST_COLOR:e===7?n.ONE_MINUS_DST_COLOR:e===8?n.DST_ALPHA:n.ONE_MINUS_DST_ALPHA}function M1(e){return e===1?n.FUNC_SUBTRACT:e===2?n.FUNC_REVERSE_SUBTRACT:e===3?n.MIN:e===4?n.MAX:n.FUNC_ADD}function eE(e,t,r,i,a,o){if(!Vn()||e<=0||t<0||t>2||r<0||r>2||i<0||i>5||a<0||a>5||o<0||o>8)return 0;const l=n.createSampler();if(!l)return 0;n.samplerParameteri(l,n.TEXTURE_WRAP_S,T1(t)),n.samplerParameteri(l,n.TEXTURE_WRAP_T,T1(r)),n.samplerParameteri(l,n.TEXTURE_MAG_FILTER,R1(i,!0)),n.samplerParameteri(l,n.TEXTURE_MIN_FILTER,R1(a,!1)),o!==0?(n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.samplerParameteri(l,n.TEXTURE_COMPARE_FUNC,A1(o))):n.samplerParameteri(l,n.TEXTURE_COMPARE_MODE,n.NONE);const f=nl.get(e);f&&f.samp&&n.deleteSampler(f.samp);const s=(i===0||i===3||i===5)&&(a===0||a===3);return nl.set(e,{samp:l,compare:o!==0,minFilter:a,nearest:s}),1}function tE(e){const t=nl.get(e);t&&(nl.delete(e),n&&n===sa&&!(n.isContextLost&&n.isContextLost())&&t.samp&&n.deleteSampler(t.samp))}function rE(){return Qp()!==0?"webgl2":""}function nE(e,t){if(e===2||e===3){if((t.byteOffset&1)===0)return new Uint16Array(t.buffer,t.byteOffset,t.byteLength>>1);const r=t.slice();return new Uint16Array(r.buffer,0,r.byteLength>>1)}if(e===6){if((t.byteOffset&3)===0)return new Float32Array(t.buffer,t.byteOffset,t.byteLength>>2);const r=t.slice();return new Float32Array(r.buffer,0,r.byteLength>>2)}return t}function iE(e,t,r,i,a,o){if(!Vn())return 0;const l=h1(e,t,r,i,a,o,gc(n));if(!l)return 0;const f=g1(i,t,r,l.u8,l.wantMips);if(!f)return 0;const s=i===0?n.RGBA8:i===1?n.SRGB8_ALPHA8:i===2?n.RG16F:i===3?n.RGBA16F:n.RGBA32F,u=i===2?n.RG:n.RGBA,d=i===2||i===3?n.HALF_FLOAT:i===6?n.FLOAT:n.UNSIGNED_BYTE,p=n.getParameter(n.ACTIVE_TEXTURE),_=n.getParameter(n.TEXTURE_BINDING_2D),m=n.getParameter(n.UNPACK_ALIGNMENT),h=n.getParameter(n.UNPACK_FLIP_Y_WEBGL),g=n.getParameter(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL),b=n.getParameter(n.UNPACK_COLORSPACE_CONVERSION_WEBGL),x=n.getParameter(n.UNPACK_ROW_LENGTH),w=n.getParameter(n.UNPACK_SKIP_ROWS),y=n.getParameter(n.UNPACK_SKIP_PIXELS),E=n.getParameter(n.PIXEL_UNPACK_BUFFER_BINDING);let A=null;try{if(Tt(n),A=n.createTexture(),!A)return 0;n.bindTexture(n.TEXTURE_2D,A),n.bindBuffer(n.PIXEL_UNPACK_BUFFER,null),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.texStorage2D(n.TEXTURE_2D,f.length,s,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_BASE_LEVEL,0),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,f.length-1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,i===6?n.NEAREST:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,i===6?n.NEAREST:f.length>1?n.LINEAR_MIPMAP_LINEAR:n.LINEAR);for(let M=0;M<f.length;M++){const F=f[M];n.texSubImage2D(n.TEXTURE_2D,M,0,0,F.w,F.h,u,d,nE(i,F.data))}if(n.getError()!==n.NO_ERROR){for(;n.getError()!==n.NO_ERROR;);return n.deleteTexture(A),0}}catch{for(A&&n.deleteTexture(A);n.getError()!==n.NO_ERROR;);return 0}finally{n.bindBuffer(n.PIXEL_UNPACK_BUFFER,E),n.pixelStorei(n.UNPACK_ALIGNMENT,m),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!!h),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!g),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,b),n.pixelStorei(n.UNPACK_ROW_LENGTH,x|0),n.pixelStorei(n.UNPACK_SKIP_ROWS,w|0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,y|0),n.activeTexture(p),n.bindTexture(n.TEXTURE_2D,_)}const R=il.get(e);return R&&R.tex&&n.deleteTexture(R.tex),il.set(e,{tex:A,w:t,h:r,fmt:i,levels:f.length}),1}function aE(e){const t=il.get(e);t&&(il.delete(e),n&&n===sa&&!(n.isContextLost&&n.isContextLost())&&t.tex&&n.deleteTexture(t.tex))}function oE(e,t){let r=0;const i=e.length;for(;r<i;){const s=e.charCodeAt(r);if(s===32||s===9||s===13||s===10)r++;else break}if(!e.startsWith("#version",r))return console.error("invar gpu3d "+t+": GLSL source must start with `#version 300 es`"),null;let a=r+8,o=-1,l=!1;for(;a<i;)if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===42){const s=e.indexOf("*/",a+2);if(s===-1)return console.error("invar gpu3d "+t+": unterminated block comment after #version"),null;const u=e.indexOf(`
`,a);u!==-1&&u<s&&(l=!0),a=s+2}else if(e.charCodeAt(a)===47&&a+1<i&&e.charCodeAt(a+1)===47)for(;a<i&&e.charCodeAt(a)!==10;)a++;else if(e.charCodeAt(a)===10){o=a+1;break}else if(l){const s=e.charCodeAt(a);if(s!==32&&s!==9&&s!==13){o=a;break}a++}else a++;if(o===-1)return console.error("invar gpu3d "+t+": no code after the #version line"),null;let f=1;for(let s=0;s<o;s++)e.charCodeAt(s)===10&&f++;return{at:o,line:f}}function S1(e,t,r,i){const a=oE(e,t);if(!a)return null;const o=a.at>0&&e.charCodeAt(a.at-1)===10?"":`
`;return e.slice(0,a.at)+o+r+"#line "+a.line+`
`+e.slice(a.at)+i}function lE(e){return S1(e,"vertex shader",`#define main pion_gpu_user_main
`,`
#undef main
void main() {
  pion_gpu_user_main();
  gl_Position.y = -gl_Position.y;
}
`)}function sE(e){return e.includes("gl_PointCoord")?S1(e,"fragment shader",`#define gl_PointCoord vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)
`,""):e}function fE(e){if(!e.glslVs||!e.glslFs||e.colorFormat===3&&!Kn||e.sampleCount===4&&Ts<4||e.colorFormat===3&&e.sampleCount===4&&!v1())return null;const t=lE(e.glslVs);if(!t)return null;const r=sE(e.glslFs);return r?{prog:null,desc:e,job:null,was:null,src:[t,r],shaders:null,fence:null,since:0,step:Gu}:null}function F1(e){e.shaders=[n.VERTEX_SHADER,n.FRAGMENT_SHADER].map((t,r)=>{const i=n.createShader(t);return n.shaderSource(i,e.src[r]),n.compileShader(i),i}),e.src=null,e.prog=n.createProgram();for(const t of e.shaders)n.attachShader(e.prog,t);n.linkProgram(e.prog)}function ro(e){if(e.shaders)for(const t of e.shaders)n.deleteShader(t);e.prog&&n.deleteProgram(e.prog),e.fence&&Un(e.fence,!0),e.shaders=e.prog=e.fence=null,e.step=em}function k1(e){const{prog:t,desc:r,shaders:i}=e;if(!n.getProgramParameter(t,n.LINK_STATUS)){const a=i.findIndex(o=>!n.getShaderParameter(o,n.COMPILE_STATUS));return a>=0?console.error("invar gpu3d GLSL "+(a?"FS":"VS")+" compile failed:",n.getShaderInfoLog(i[a])):console.error("invar gpu3d GLSL link failed:",n.getProgramInfoLog(t)),ro(e),!1}for(const a of i)n.deleteShader(a);e.shaders=null;for(let a=0;a<r.uniformBlocks.length;a++){const o=r.uniformBlocks[a];if(!o.name)continue;const l=n.getUniformBlockIndex(t,o.name);l!==n.INVALID_INDEX&&n.uniformBlockBinding(t,l,o.slot)}St(t);for(let a=0;a<r.textureBindings.length;a++){const o=r.textureBindings[a];if(!o.name)continue;const l=n.getUniformLocation(t,o.name);l&&n.uniform1i(l,o.texSlot)}return st=null,mt++,uE(e),!0}function cE(e){switch(e){case n.FLOAT_MAT2:case n.FLOAT_MAT2x3:case n.FLOAT_MAT2x4:return 2;case n.FLOAT_MAT3:case n.FLOAT_MAT3x2:case n.FLOAT_MAT3x4:return 3;case n.FLOAT_MAT4:case n.FLOAT_MAT4x2:case n.FLOAT_MAT4x3:return 4;default:return 1}}function uE(e){const t=e.desc,r=new Map,i=n.getProgramParameter(e.prog,n.ACTIVE_UNIFORM_BLOCKS)|0;for(let s=0;s<i;s++){const u=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_BINDING)|0,d=n.getActiveUniformBlockParameter(e.prog,s,n.UNIFORM_BLOCK_DATA_SIZE)|0,p=r.get(u);(p===void 0||d>p)&&r.set(u,d>0?d:0)}const a=new Set,o=n.getProgramParameter(e.prog,n.ACTIVE_ATTRIBUTES)|0;for(let s=0;s<o;s++){const u=n.getActiveAttrib(e.prog,s);if(!u||!u.name||u.name.startsWith("gl_"))continue;const d=n.getAttribLocation(e.prog,u.name);if(d<0)continue;const p=(u.size>0?u.size:1)*cE(u.type);for(let _=0;_<p;_++)a.add(d+_)}const l=[];for(let s=0;s<t.streams.length;s++){const u=t.streams[s];let d=0;for(let p=0;p<u.attrs.length;p++){const _=u.attrs[p];if(!a.has(_.location))continue;const m=_.offset+u1[_.format];m>d&&(d=m)}l.push({stride:u.stride,stepMode:u.stepMode,activeMaxEnd:d})}e.samplers=[],e.warms=!/\b([iu]sampler|sampler(?!2D\b|2DShadow\b))/.test(t.glslVs+t.glslFs);const f=t.textureBindings.length?n.getProgramParameter(e.prog,n.ACTIVE_UNIFORMS)|0:0;for(let s=0;s<f;s++){const{name:u,type:d}=n.getActiveUniform(e.prog,s),p=t.textureBindings.find(_=>_.name===u);p&&e.samplers.push({texSlot:p.texSlot,shadow:d===n.SAMPLER_2D_SHADOW})}e.uboMinSizes=r,e.streamChecks=l,e.drawSigs=new Set,e.loggedSigFails=new Set}const Gu=0,Jp=1,Zp=2,em=3,dE=4,pE=100;let Xu=null;const mE=()=>ft<0&&!globalThis.__mbrender&&jl();function D1(e,t){for(const o of e)if(tm(o|0)===0)return 0;const r=[];for(const o of t){const l=fE(o);if(!l)return 0;r.push(l)}const i=mE();if(!i){for(let o=0;o<r.length;o++)if(F1(r[o]),!k1(r[o])){for(let l=0;l<o;l++)ro(r[l]);return 0}}const a={ids:Array.from(e,o=>o|0),pipes:r};for(let o=0;o<r.length;o++)r[o].job=a,r[o].was=Hn.get(a.ids[o])||null,Hn.set(a.ids[o],r[o]);return i?(eo.push(a),Xu||P1()):L1(a,!1),1}function L1(e,t){e.pipes.forEach((r,i)=>{const{was:a}=r;if(r.job=r.was=null,!t){a&&ro(a);return}ro(r),Hn.get(e.ids[i])===r&&(a?Hn.set(e.ids[i],a):Hn.delete(e.ids[i]))})}function P1(){if(!eo.length||!Vn())return;const e=performance.now(),t=Zt();let r=!1,i=!1,a=!1;const o=()=>!r||performance.now()-e<dE,l=t?eo.slice():eo.slice(0,1),f=d=>e-d.since>Id,s=d=>l.some(p=>p.pipes.some(_=>_.step===d&&(d===Gu||!Bo(_.fence)&&!f(_))));let u=s(Zp)||!t&&(s(Gu)||s(Jp));for(const d of l){let p=0,_=!1;for(const m of d.pipes){if(m.step===Gu&&o()&&(t||!i))F1(m),t||(m.fence=Io()),m.since=e,m.step=Jp,r=i=!0;else if(m.step===Jp&&!u&&o()&&(!t||n.getProgramParameter(m.prog,Cl.COMPLETION_STATUS_KHR)||f(m))){if(m.fence&&Un(m.fence,!0),m.fence=null,r=!0,!k1(m)){_=!0;break}u=!0,m.warms&&hE(m),m.fence=Io(),m.since=e,m.step=Zp}else m.step===Zp&&(Bo(m.fence)||f(m))&&(Un(m.fence,!0),m.fence=null,m.step=em);m.step!==em&&p++}p&&!_||(eo.splice(eo.indexOf(d),1),L1(d,_),a=!0)}if(a&&v.requestFrame(),eo.length&&!Xu){const d=()=>{cancelAnimationFrame(p.raf),clearTimeout(p.timer),Xu=null,me(0,P1)},p=Xu={raf:requestAnimationFrame(d),timer:setTimeout(d,pE)}}}function hE(e){const t=e.desc,r=new Set(e.uboMinSizes.keys()),i=new Set([0]),a={fb:null,rbs:[],bufs:[],texs:[],samps:[]},o=(f,s)=>{const u=n.createBuffer();return a.bufs.push(u),n.bindBuffer(f,u),n.bufferData(f,s,n.STATIC_DRAW),u},l=(f,s)=>{const u=n.createRenderbuffer();a.rbs.push(u),n.bindRenderbuffer(n.RENDERBUFFER,u),t.sampleCount===4?n.renderbufferStorageMultisample(n.RENDERBUFFER,4,s,1,1):n.renderbufferStorage(n.RENDERBUFFER,s,1,1),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,f,n.RENDERBUFFER,u)};try{if(Ti||(Ti=n.createVertexArray()),n.bindVertexArray(null),a.fb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,a.fb),l(n.COLOR_ATTACHMENT0,t.colorFormat===3?n.RGBA16F:n.RGBA8),t.hasDepth&&l(n.DEPTH_ATTACHMENT,rl),n.viewport(0,0,1,1),n.disable(n.SCISSOR_TEST),St(e.prog),n.bindVertexArray(Ti),C1(t,t.hasDepth),N1(t,t.streams.map(f=>({buf:o(n.ARRAY_BUFFER,Math.max(4,f.stride*3))}))),r.size){const f=o(n.UNIFORM_BUFFER,Math.max(16,...e.uboMinSizes.values()));for(const s of r)n.bindBufferBase(n.UNIFORM_BUFFER,s,f)}for(const{texSlot:f,shadow:s}of e.samplers){if(i.add(f),n.activeTexture(n.TEXTURE0+f),n.bindSampler(f,null),!s){n.bindTexture(n.TEXTURE_2D,Ae);continue}const u=rm(1,1);a.texs.push(u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE)}n.drawArraysInstanced(U1(t),0,3,1)}catch(f){v.log("invar webgl2 gpu3d first draw ahead: "+f)}finally{I1(r,i),st=null,mt++,n.deleteFramebuffer(a.fb);for(const f of a.rbs)n.deleteRenderbuffer(f);for(const f of a.bufs)n.deleteBuffer(f);for(const f of a.texs)n.deleteTexture(f)}}function _E(e,t){if(!Vn()||e<=0)return 0;const r=Hp(t);return r?D1([e],[r]):0}function gE(e,t){if(!Vn())return 0;const r=p1(e,t);return r?r.length===0?1:D1(e,r):0}function tm(e){const t=Hn.get(e);return t?t.job?0:t.prog?1:-1:-1}function xE(e){const t=Hn.get(e);t&&(Hn.delete(e),n&&n===sa&&!(n.isContextLost&&n.isContextLost())&&(ro(t),t.was&&ro(t.was)),t.was=null)}function rm(e,t){const r=n.createTexture();return n.bindTexture(n.TEXTURE_2D,r),n.texStorage2D(n.TEXTURE_2D,1,rl,e,t),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),r}function bE(e,t,r,i,a,o,l){if(!o&&l===1)return kt(e),!0;const f=e.gpu3dGl;if(f&&f.w===t&&f.h===r&&f.isF16===i&&f.mips===a&&f.hasDepth===o&&f.sampleCount===l&&f.colorTex===e.tex)return!0;kt(e);const s={w:t,h:r,isF16:i,mips:a,hasDepth:o,sampleCount:l,colorTex:e.tex,passFb:null,depthTex:null,depthFb:null,msaaColorRb:null,msaaDepthRb:null,resolvedDepthTex:null,resolvedDepthFb:null};let u=!1;try{if(Tt(n),s.passFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb),l===4){if(s.msaaColorRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaColorRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,i?n.RGBA16F:n.RGBA8,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,s.msaaColorRb),o&&(s.msaaDepthRb=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,s.msaaDepthRb),n.renderbufferStorageMultisample(n.RENDERBUFFER,4,rl,t,r),n.framebufferRenderbuffer(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,s.msaaDepthRb),w1())){if(s.resolvedDepthTex=rm(t,r),s.resolvedDepthFb=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.resolvedDepthFb),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.resolvedDepthTex,0),n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)return e.gpu3dGl=s,kt(e),!1;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.passFb)}}else n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e.tex,0),o&&(s.depthTex=rm(t,r),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,s.depthTex,0));for(u=n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.getError()===n.NO_ERROR;n.getError()!==n.NO_ERROR;);}catch{u=!1}return u?(e.gpu3dGl=s,!0):(e.gpu3dGl=s,kt(e),!1)}function zu(e,t,r){if(!e||!e.tex||!e.fb||!!e.topDown===r)return!0;const i=e.w|0,a=e.h|0;if(i<=0||a<=0)return!1;const o=e.mipmaps?Go(i,a):1,l=!!e.isF16,f=e.tex,s=e.fb,u=e.flip;if(u&&u.tex&&u.fb&&u.w===i&&u.h===a&&!!u.isF16===l&&!!u.mipmaps==!!e.mipmaps&&(u.mips||1)===o){n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,u.fb),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,u.tex),n.generateMipmap(n.TEXTURE_2D),n.bindTexture(n.TEXTURE_2D,Ae)),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),kt(e),e.tex=u.tex,e.fb=u.fb,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:Va},to.add(e);const E=ve+t;return Ut?wo(E):pn(E),it=!1,!0}fa(e);const d=n.getParameter(n.READ_FRAMEBUFFER_BINDING),p=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),_=n.getParameter(n.ACTIVE_TEXTURE),m=n.isEnabled(n.SCISSOR_TEST),h=n.getParameter(n.COLOR_WRITEMASK);n.activeTexture(n.TEXTURE0);const g=n.getParameter(n.TEXTURE_BINDING_2D);let b=null,x=null,w=!1;try{for(Tt(n),b=n.createTexture(),n.bindTexture(n.TEXTURE_2D,b),n.texStorage2D(n.TEXTURE_2D,o,l?n.RGBA16F:n.RGBA8,i,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e.mipmaps?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),x=n.createFramebuffer(),n.bindFramebuffer(n.READ_FRAMEBUFFER,s),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,x),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,b,0),b&&x&&n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&(n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.blitFramebuffer(0,0,i,a,0,a,i,0,n.COLOR_BUFFER_BIT,n.NEAREST),e.mipmaps&&(n.bindTexture(n.TEXTURE_2D,b),n.generateMipmap(n.TEXTURE_2D)),w=n.getError()===n.NO_ERROR);n.getError()!==n.NO_ERROR;);}catch{for(w=!1;n.getError()!==n.NO_ERROR;);}finally{n.colorMask(h[0],h[1],h[2],h[3]),m?n.enable(n.SCISSOR_TEST):n.disable(n.SCISSOR_TEST),n.bindTexture(n.TEXTURE_2D,w&&g===f?null:g),n.activeTexture(_),n.bindFramebuffer(n.READ_FRAMEBUFFER,d),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,p)}if(!w)return x&&n.deleteFramebuffer(x),b&&n.deleteTexture(b),!1;kt(e),e.tex=b,e.fb=x,e.mips=o,e.topDown=r,e.flip={tex:f,fb:s,w:i,h:a,isF16:l,mipmaps:!!e.mipmaps,mips:o,lastFrame:Va},to.add(e);const y=ve+t;return Ut?wo(y):pn(y),it=!1,!0}const U1=e=>e.topology===1?n.LINES:e.topology===2?n.POINTS:n.TRIANGLES;function C1(e,t){e.cullMode===0?n.disable(n.CULL_FACE):(n.enable(n.CULL_FACE),n.cullFace(e.cullMode===1?n.FRONT:n.BACK)),n.frontFace(e.frontFace===1?n.CCW:n.CW),t&&(e.depthTest||e.depthWrite)?(n.enable(n.DEPTH_TEST),n.depthFunc(!e.depthTest||e.depthCompare===0?n.ALWAYS:A1(e.depthCompare))):n.disable(n.DEPTH_TEST),n.depthMask(t&&e.depthWrite),e.polygonOffsetEnabled?(n.enable(n.POLYGON_OFFSET_FILL),n.polygonOffset(e.polygonOffsetFactor,e.polygonOffsetUnits)):n.disable(n.POLYGON_OFFSET_FILL),e.blendEnabled?(n.enable(n.BLEND),n.blendEquationSeparate(M1(e.opRgb),M1(e.opAlpha)),n.blendFuncSeparate(Ou(e.srcRgb),Ou(e.dstRgb),Ou(e.srcAlpha),Ou(e.dstAlpha))):n.disable(n.BLEND)}function N1(e,t){for(let r=0;r<16;r++)n.disableVertexAttribArray(r);for(let r=0;r<e.streams.length;r++){const i=e.streams[r];n.bindBuffer(n.ARRAY_BUFFER,t[r].buf);const a=i.stepMode===1?1:0;for(let o=0;o<i.attrs.length;o++){const l=i.attrs[o];n.enableVertexAttribArray(l.location),l.format===4?n.vertexAttribIPointer(l.location,1,n.UNSIGNED_INT,i.stride,l.offset):n.vertexAttribPointer(l.location,l.format+1,n.FLOAT,!1,i.stride,l.offset),n.vertexAttribDivisor(l.location,a)}}}function I1(e,t){n.disable(n.SCISSOR_TEST),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.depthFunc(n.LESS),n.disable(n.POLYGON_OFFSET_FILL),n.polygonOffset(0,0),n.disable(n.CULL_FACE),n.cullFace(n.BACK),n.frontFace(n.CCW),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.clearDepth(1),n.enable(n.BLEND),n.blendEquationSeparate(n.FUNC_ADD,n.FUNC_ADD),n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);for(const r of e)n.bindBufferBase(n.UNIFORM_BUFFER,r,null);n.bindBuffer(n.UNIFORM_BUFFER,null);for(const r of t)n.activeTexture(n.TEXTURE0+r),n.bindSampler(r,null),n.bindTexture(n.TEXTURE_2D,Ae);n.activeTexture(n.TEXTURE0),n.bindVertexArray(null),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,null),n.bindRenderbuffer(n.RENDERBUFFER,null),n.bindFramebuffer(n.FRAMEBUFFER,null),St(null)}function vE(e,t,r,i,a){if(e<=0||e>=Et-ve)return 0;const o=()=>{const F=Oe.get(e);F&&kt(F)},l=()=>(o(),0);if(!Vn())return l();const f=$p;if(f<=0||t<=0||r<=0||t>f||r>f)return l();const s=(i&jg)!==0,u=(i&$g)!==0,d=(i&Qg)!==0?4:1,p=(i&Jg)!==0,_=Qp();if(d===4&&!(_&Sp)||s&&!(_&Fp)||s&&d===4&&!(_&kp))return l();const m=m1(a,t,r,e,u,d,_);if(!m)return l();const h=p?Go(t,r):1;la(e);let g=rc(e,t,r);const b=!g||!g.tex||!g.fb||g.w!==t||g.h!==r||!!g.isF16!==s||!!g.mipmaps!==p||(g.mips||1)!==h,x=[];let w=!1;for(let F=0;F<m.draws.length;F++){const S=m.draws[F],k=Hn.get(S.pipeId),P=tm(S.pipeId);if(P<0)return l();P===0&&(w=!0);const H=k.desc;if(H.colorFormat===3!==s||H.hasDepth!==u||H.sampleCount!==d||S.vbIds.length<H.streams.length)return l();const N=[];for(let Z=0;Z<S.vbIds.length;Z++){const O=Ri.get(S.vbIds[Z]);if(!O||!O.buf||O.usage!==0)return l();N.push(O)}let I=null;if(S.ibId>0){if(I=Ri.get(S.ibId),!I||!I.buf||I.usage!==(S.ibU32?2:1))return l();if(S.count>0&&S.instCount>0){const Z=S.ibU32?4:2,O=S.first*Z,Y=S.count*Z;if(O<0||Y<0||O>I.byteLen||Y>I.byteLen-O)return l()}}const G=new Map;for(let Z=0;Z<S.uniforms.length;Z++){const O=Ri.get(S.uniforms[Z].bufId);if(!O||!O.buf||O.usage!==3)return l();G.set(S.uniforms[Z].slot,O)}const W=[],z=new Map;for(let Z=0;Z<H.uniformBlocks.length;Z++){const O=H.uniformBlocks[Z].slot;if(Bu>0&&O>=Bu)return l();const Y=G.get(O);if(!Y)return l();z.set(O,Y.byteLen),W.push({slot:O,buf:Y.buf})}if(S.count>0&&S.instCount>0&&k.uboMinSizes)for(const[Z,O]of k.uboMinSizes){const Y=z.get(Z);if(Y===void 0)return v.log("invar webgl2 gpu3d missing active UBO binding at slot "+Z),l();if(Y<O)return v.log("invar webgl2 gpu3d UBO size too small at slot "+Z+": "+Y+" < "+O),l()}if(S.count>0&&S.instCount>0&&k.streamChecks){let Z=1/0;for(let O=0;O<k.streamChecks.length;O++){const Y=k.streamChecks[O];if(Y.activeMaxEnd===0)continue;const se=N[O].byteLen;if(Y.stepMode===1){const de=(S.instCount-1)*Y.stride+Y.activeMaxEnd;if(se<de)return v.log("invar webgl2 gpu3d instance stream too small at stream "+O+": "+se+" < "+de),l()}else if(I){const de=se<Y.activeMaxEnd?0:1+Math.floor((se-Y.activeMaxEnd)/Y.stride);de<Z&&(Z=de)}else{const de=(S.first+S.count-1)*Y.stride+Y.activeMaxEnd;if(se<de)return v.log("invar webgl2 gpu3d vertex stream too small at stream "+O+": "+se+" < "+de),l()}}if(I&&I.maxIndex>=Z){const O=S.ibU32?4:2,Y=$w(I,O,S.first,S.count);if(Y>=Z)return v.log("invar webgl2 gpu3d index out of bounds: "+Y+" >= "+Z),l()}}const K=new Map,X=new Map,V=new Map,ie=new Map,pe=new Map,re=new Map;for(let Z=0;Z<S.textures.length;Z++){const O=S.textures[Z],Y=nl.get(O.sid);if(!Y||!Y.samp||re.has(O.sslot)&&re.get(O.sslot)!==O.sid)return l();let se=null,de=-1,Se=0,He=null;if(O.tid>=Qa){if(O.tid===Qa||O.tid>=Qa+Du+1)return l();const Ue=il.get(O.tid-Qa);if(!Ue||!Ue.tex)return l();se=Ue.tex,de=Ue.fmt,Se=Ue.fmt===0?0:Ue.fmt===1?1:Ue.fmt===2?2:Ue.fmt===3?3:4}else if(O.tid>=Et){const Ue=O.tid-Et,Ve=la(Ue),ut=Ve&&Ve.gpu3dGl;if(!Ve||!ut||!ut.hasDepth||ut.colorTex!==Ve.tex||ut.w!==Ve.w||ut.h!==Ve.h||ut.isF16!==!!Ve.isF16||ut.mips!==(Ve.mips||1))return Ve&&kt(Ve),l();if(ut.sampleCount===4){if(!tl||!ut.resolvedDepthTex)return l();se=ut.resolvedDepthTex}else{if(!ut.depthTex)return l();se=ut.depthTex}Se=5}else{const Ue=zp(O.tid);if(!Ue||!Ue.tex)return l();se=Ue.tex,O.tid>ve&&O.tid<Et&&(He={id:O.tid-ve,layer:Ue},Se=Ue.isF16?3:0)}if(g&&(se===g.tex||g.gpu3dGl&&(se===g.gpu3dGl.depthTex||se===g.gpu3dGl.resolvedDepthTex)))return l();K.set(O.tslot,se),X.set(O.tslot,de),V.set(O.tslot,Se),ie.set(O.tslot,He),re.set(O.sslot,O.sid),pe.set(O.sslot,Y)}const ue=[];let ge=(s?1:0)+(u?2:0)+(d===4?4:0)+(I?S.ibU32?16:8:0);const xe=H.textureBindings.length<=11;xe||(ge=""+ge);for(let Z=0;Z<H.textureBindings.length;Z++){const O=H.textureBindings[Z];if(nc>0&&(O.texSlot>=nc||O.sampSlot>=nc))return l();const Y=K.get(O.texSlot),se=pe.get(O.sampSlot);if(!Y||!se||!se.samp||X.get(O.texSlot)===6&&(se.compare||!se.nearest))return l();const de=ie.get(O.texSlot),Se=V.get(O.texSlot)*2+(se.compare?1:0);xe?ge=ge*16+Se:ge+=":"+Se,ue.push({tslot:O.texSlot,tex:Y,samp:se.samp,srcLayerInfo:de})}x.push({dr:S,pipe:k,vbs:N,ib:I,ubs:W,texs:ue,sigKey:ge})}if(w)return Lu;const y=b1(),E=new Set,A=new Set,R=F=>{if(!y)return!0;const S=n.getError();if(S===n.NO_ERROR)return!0;for(v.log("invar webgl2 gpu3d GL error at "+F+": 0x"+S.toString(16));n.getError()!==n.NO_ERROR;);return!1};let M=!1;try{y&&Tt(n);const F=new Set;for(let H=0;H<x.length;H++){const N=x[H].texs;for(let I=0;I<N.length;I++){const G=N[I];if(!G.srcLayerInfo)continue;const{id:W,layer:z}=G.srcLayerInfo;if(!z.topDown&&!F.has(W)&&(F.add(W),E.add(0),!zu(z,W,!0)))return o(),0;G.tex=z.tex}}if(b){E.add(0),n.activeTexture(n.TEXTURE0),Tt(n);let H=null,N=null;try{if(H=n.createTexture(),n.bindTexture(n.TEXTURE_2D,H),n.texStorage2D(n.TEXTURE_2D,h,s?n.RGBA16F:n.RGBA8,t,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,p?n.LINEAR_MIPMAP_LINEAR:n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),N=n.createFramebuffer(),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,N),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0),!H||!N||n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE||n.getError()!==n.NO_ERROR){for(N&&n.deleteFramebuffer(N),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}}catch{for(N&&n.deleteFramebuffer(N),H&&n.deleteTexture(H);n.getError()!==n.NO_ERROR;);return o(),0}g&&(kt(g),fa(g),g.fb&&n.deleteFramebuffer(g.fb),g.tex&&n.deleteTexture(g.tex),Ut?wo(ve+e):pn(ve+e)),g={tex:H,fb:N,w:t,h:r,isF16:s,mipmaps:p,mips:h,f16Oom:!1,topDown:!1},Oe.set(e,g)}else if(!m.hasCc&&!g.topDown&&(E.add(0),!zu(g,e,!0)))return o(),0;if((u||d===4)&&E.add(0),!bE(g,t,r,s,h,u,d)||(Ti||(Ti=n.createVertexArray()),!Ti))return o(),0;const S=g.gpu3dGl?g.gpu3dGl.passFb:g.fb;n.bindFramebuffer(n.DRAW_FRAMEBUFFER,S),n.viewport(m.vx,m.vy,m.vw,m.vh),n.disable(n.SCISSOR_TEST),n.colorMask(!0,!0,!0,!0),n.depthMask(!0);let k=0;if(m.hasCc?(n.clearColor(m.cc[0],m.cc[1],m.cc[2],m.cc[3]),k|=n.COLOR_BUFFER_BIT):b&&(n.clearColor(0,0,0,0),k|=n.COLOR_BUFFER_BIT),u&&m.hasCd&&(n.clearDepth(m.cd),k|=n.DEPTH_BUFFER_BIT),k&&n.clear(k),!R("clear"))return o(),0;E.has(0)&&(n.activeTexture(n.TEXTURE0),n.bindSampler(0,null),n.bindTexture(n.TEXTURE_2D,Ae)),n.bindVertexArray(Ti);let P=!0;for(let H=0;H<x.length;H++){const{dr:N,pipe:I,vbs:G,ib:W,ubs:z,texs:K,sigKey:X}=x[H];if(N.count===0||N.instCount===0)continue;const V=!I.drawSigs||!I.drawSigs.has(X),ie=I.desc;St(I.prog),C1(ie,u),N.hasSc?(n.enable(n.SCISSOR_TEST),n.scissor(N.sx,N.sy,N.sw,N.sh)):n.disable(n.SCISSOR_TEST),V&&Tt(n),N1(ie,G);for(let re=0;re<z.length;re++)A.add(z[re].slot),n.bindBufferBase(n.UNIFORM_BUFFER,z[re].slot,z[re].buf);for(let re=0;re<K.length;re++)E.add(K[re].tslot),n.activeTexture(n.TEXTURE0+K[re].tslot),n.bindTexture(n.TEXTURE_2D,K[re].tex),n.bindSampler(K[re].tslot,K[re].samp);const pe=U1(ie);if(W){n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,W.buf);const re=N.ibU32?n.UNSIGNED_INT:n.UNSIGNED_SHORT,ue=N.ibU32?4:2;n.drawElementsInstanced(pe,N.count,re,N.first*ue,N.instCount)}else n.drawArraysInstanced(pe,N.first,N.count,N.instCount);if(V){const re=n.getError();if(re===n.NO_ERROR)I.drawSigs&&I.drawSigs.add(X);else{for(;n.getError()!==n.NO_ERROR;);re!==n.OUT_OF_MEMORY&&re!==n.CONTEXT_LOST_WEBGL&&I.loggedSigFails&&!I.loggedSigFails.has(X)&&(I.loggedSigFails.size>=64&&I.loggedSigFails.clear(),I.loggedSigFails.add(X),v.log("invar webgl2 gpu3d GL error at first draw (sig "+X+"): 0x"+re.toString(16))),P=!1;break}}else if(!R("draw")){P=!1;break}for(let re=0;re<z.length;re++)n.bindBufferBase(n.UNIFORM_BUFFER,z[re].slot,null);for(let re=0;re<K.length;re++)n.activeTexture(n.TEXTURE0+K[re].tslot),n.bindSampler(K[re].tslot,null),n.bindTexture(n.TEXTURE_2D,Ae)}if(!P||d===4&&g.gpu3dGl&&(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,S),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.fb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.COLOR_BUFFER_BIT,n.NEAREST),!R("blit-color")||u&&tl&&g.gpu3dGl.resolvedDepthFb&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,g.gpu3dGl.resolvedDepthFb),n.blitFramebuffer(0,0,t,r,0,0,t,r,n.DEPTH_BUFFER_BIT,n.NEAREST),!R("blit-depth")))||p&&(E.add(0),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,g.tex),n.generateMipmap(n.TEXTURE_2D),!R("mipmap")))return o(),0;M=!0}catch(F){v.log("invar webgl2 gpu3d pass error: "+F),o(),M=!1}finally{n.isContextLost&&n.isContextLost()||I1(A,E),st=null,mt++}return M?(g.topDown=!0,g.gamutP3=void 0,Ut?wo(ve+e):pn(ve+e),it=!1,1):0}function nr(){const e=Ee&&!Ee.lost?Ee.backend:null;return e&&typeof e.gpu3dCaps=="function"?e:null}v.gpu3dCaps=()=>me(0,()=>{if(ee==="webgpu"){const e=nr();return e?e.gpu3dCaps()|0:0}return ee==="pending"?0:Qp()|0})||0,v.gpu3dBackendName=()=>me(0,()=>{if(ee==="webgpu"){const e=nr();return e&&e.gpu3dBackendName?e.gpu3dBackendName():""}return ee==="pending"?"":rE()})||"",v.gpu3dTextureCreate=(e,t,r,i,a,o)=>me(0,()=>{if(ee==="webgpu"){const l=nr();return l&&l.gpu3dTextureCreate&&l.gpu3dTextureCreate(e|0,t|0,r|0,i|0,!!a,o)?1:0}return ee==="pending"?0:iE(e|0,t|0,r|0,i|0,!!a,o)?1:0})||0,v.gpu3dTextureDestroy=e=>{me(0,()=>{const t=nr();t&&t.gpu3dTextureDestroy&&t.gpu3dTextureDestroy(e|0),O1(3,e|0),aE(e|0)})},v.gpu3dBufferCreate=(e,t,r)=>me(0,()=>{if(ee==="webgpu"){const i=nr();return i&&i.gpu3dBufferCreate(e|0,t|0,r)?1:0}return ee==="pending"?0:Qw(e|0,t|0,r)?1:0})||0,v.gpu3dBufferUpdate=(e,t,r)=>me(0,()=>{if(ee==="webgpu"){const i=nr();return i&&i.gpu3dBufferUpdate(e|0,t|0,r)?1:0}return ee==="pending"?0:Jw(e|0,t|0,r)?1:0})||0,v.gpu3dBufferDestroy=e=>{me(0,()=>{const t=nr();t&&t.gpu3dBufferDestroy(e|0),O1(0,e|0),Zw(e|0)})},v.gpu3dSamplerCreate=(e,t,r,i,a,o)=>me(0,()=>{if(ee==="webgpu"){const l=nr();return l&&l.gpu3dSamplerCreate(e|0,t|0,r|0,i|0,a|0,o|0)?1:0}return ee==="pending"?0:eE(e|0,t|0,r|0,i|0,a|0,o|0)?1:0})||0,v.gpu3dSamplerDestroy=e=>{me(0,()=>{const t=nr();t&&t.gpu3dSamplerDestroy(e|0),tE(e|0)})},v.gpu3dPipelineCreate=(e,t)=>me(0,()=>{if(ee==="webgpu"){const r=nr();return r&&r.gpu3dPipelineCreate(e|0,t)?1:0}return ee==="pending"?0:_E(e|0,t)?1:0})||0,v.gpu3dPipelinesCreate=(e,t)=>me(0,()=>{if(ee==="webgpu"){const r=nr();return r&&r.gpu3dPipelinesCreate(e,t)?1:0}return ee==="pending"?0:gE(e,t)?1:0})||0,v.gpu3dBatchGroupSet=e=>{me(0,()=>{const t=e|0,r=nr();ee==="webgpu"?r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(t):t<=0&&r&&r.gpu3dBatchGroupSet&&r.gpu3dBatchGroupSet(0)})},v.gpu3dPipelineDestroy=e=>{me(0,()=>{const t=nr();t&&t.gpu3dPipelineDestroy(e|0),xE(e|0)})},v.gpu3dPipelineStatus=e=>me(0,()=>{if(ee==="webgpu"){const t=nr();return t?t.gpu3dPipelineStatus(e|0):-1}return ee==="pending"?-1:tm(e|0)})??-1;let B1=0;v.gpu3dLastError=()=>B1,v.gpu3dPassRun=(e,t,r,i,a)=>{const o=me(0,()=>{if(ee==="webgpu"){const l=nr();return l?l.gpu3dPassRun(e|0,t|0,r|0,i|0,a):0}return ee==="pending"?0:vE(e|0,t|0,r|0,i|0,a)});return B1=o===Lu?4:o?0:2,o&&o!==Lu?1:0};let ac=[];function wE(e,t){ac.push([e,t]),queueMicrotask(()=>{!j&&we&&we(lv,0,0)})}function O1(e,t){ac=ac.filter(r=>r[0]!==e||r[1]!==t)}function G1(e){queueMicrotask(()=>{!j&&we&&we(av,e,0)})}v.gpu3dTakeFailures=(e,t)=>{const r=ac.splice(0,t);for(let i=0;i<r.length;i++)e.set(r[i],i*2);return r.length},v.gpu3dReset=()=>{ac=[],me(0,()=>{const e=nr();e&&e.gpu3dReset(),Yw()})};const Wr=512,Wu=16,X1=new Float64Array(Wr);let z1=0;for(let e=0;e<Wr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(Wr-1)));X1[e]=t,z1+=t*t}const EE=.5*Math.sqrt(Wr*z1),qu=new Float64Array(Wr),Ku=new Float64Array(Wr),W1=new Float32Array(Wr),nm=new Float64Array(Wu),q1=new Int32Array(Wu),K1=new Int32Array(Wu);let Yn=0,As=0,Hu=8,im=0,am=0,hr=0,Vu=null,jn=null,Yu=null,oc=0,om=0,lm=0,ol=null;const H1=16e3,Ms=16e3,V1=new Int16Array(Ms);let Ss=0,ju=0,ll=0,Fs=0,lc=0,sm=!1,fm=0,cm=0,Y1=0,j1=1,$1=0,Q1=0,J1=0,Z1=0,ex=1,tx=0,rx=0,nx=0,ix=0,$u=0,um=0,Qu=0,dm=0,Ju=0,pm=0,Zu=0,mm=0,sc=null,fc=null,e0=null,cc=null;function yE(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let i=85,a=Math.min(6400,r*.45);i>a*.5&&(i=a*.5);const o=(Wr>>1)-1,l=a/i,f=r/Wr;let s=0;for(let u=0;u<t;u++){const d=t-1-u;let p=u===0?1:s+1;p>o-d&&(p=o-d),p<1&&(p=1);const _=i*Math.pow(l,(u+1)/t);let m=Math.floor(_/f+.5);m<p&&(m=p),m>o-d&&(m=o-d),q1[u]=p,K1[u]=m,s=m}}function TE(e,t){const r=Wr;for(let i=1,a=0;i<r;i++){let o=r>>1;for(;a&o;o>>=1)a^=o;if(a^=o,i<a){const l=e[i];e[i]=e[a],e[a]=l;const f=t[i];t[i]=t[a],t[a]=f}}for(let i=2;i<=r;i<<=1){const a=-2*Math.PI/i,o=Math.cos(a),l=Math.sin(a),f=i>>1;for(let s=0;s<r;s+=i){let u=1,d=0;for(let p=0;p<f;p++){const _=s+p,m=_+f,h=e[m]*u-t[m]*d,g=e[m]*d+t[m]*u;e[m]=e[_]-h,t[m]=t[_]-g,e[_]+=h,t[_]+=g;const b=u*o-d*l;d=u*l+d*o,u=b}}}}function hm(){im=0,am=0,nm.fill(0),om=0,lm=0,Ss=0,ju=0,ll=0,Fs=0,lc=0,sm=!1,fm=0,cm=0,$u=0,um=0,Qu=0,dm=0,Ju=0,pm=0,Zu=0,mm=0}function ax(e,t,r){const i=2*Math.PI*t/e,a=Math.cos(i),l=Math.sin(i)/(2*r),f=1+l;return[(1-a)*.5/f,(1-a)/f,(1-a)*.5/f,-2*a/f,(1-l)/f]}function ox(e,t){const r=t>=8e3&&t<=192e3?t:48e3,i=r>H1;if(i&&Y1!==r){const o=Math.min(6500,r*.45);[j1,$1,Q1,J1,Z1]=ax(r,o,.541196100146197),[ex,tx,rx,nx,ix]=ax(r,o,1.3065629648763766),Y1=r}const a=H1/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const f=l-fm+.995*cm;fm=l,cm=f;let s=f;if(i){const u=j1*s+$1*$u+Q1*um-J1*Qu-Z1*dm;um=$u,$u=s,dm=Qu,Qu=u;const d=ex*u+tx*Ju+rx*pm-nx*Zu-ix*mm;pm=Ju,Ju=u,mm=Zu,Zu=d,s=d}for(sm||(lc=s,sm=!0,Fs=0),Fs+=a;Fs>=1;){Fs-=1;let u=a>0?1-Fs/a:1;u<0?u=0:u>1&&(u=1);let d=lc+(s-lc)*u;d>1?d=1:d<-1&&(d=-1);let p=Math.floor(d*32767+.5);p>32767?p=32767:p<-32768&&(p=-32768),ll>=Ms&&(Ss=(Ss+1)%Ms,ll=Ms-1),V1[ju]=p,ju=(ju+1)%Ms,ll++}lc=s}}function _m(){if(fc){try{fc.port.onmessage=null,fc.disconnect()}catch{}fc=null}if(e0){try{URL.revokeObjectURL(e0)}catch{}e0=null}if(sc){try{sc.onaudioprocess=null,sc.disconnect()}catch{}sc=null}if(cc){try{cc.disconnect()}catch{}cc=null}if(ol&&(ol(),ol=null),oc&&(cancelAnimationFrame(oc),oc=0),Vu){for(const e of Vu.getTracks())try{e.stop()}catch{}Vu=null}if(Yu=null,jn){const e=jn;jn=null;try{e.close().catch(()=>{})}catch{}}}function lx(){we&&we(nv,Yn,As),v.requestFrame()}function sl(e){Yn=e,e!==2&&hm(),As++,lx()}function sx(e){if(j||e!==hr||Yn!==2||!Yu)return;Yu.getFloatTimeDomainData(W1);let t=0,r=0;for(let i=0;i<Wr;i++){let a=W1[i];Number.isFinite(a)?a>4?a=4:a<-4&&(a=-4):a=0;const o=a-om+.995*lm;om=a,lm=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),qu[i]=o*X1[i],Ku[i]=0}im=Math.min(1,Math.max(0,Math.sqrt(t/Wr))),am=Math.min(1,Math.max(0,r)),TE(qu,Ku);for(let i=0;i<Hu;i++){const a=q1[i],o=K1[i];let l=0;for(let f=a;f<=o;f++)l+=qu[f]*qu[f]+Ku[f]*Ku[f];nm[i]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/EE:0))}As++,lx(),oc=requestAnimationFrame(()=>sx(e))}v.micStart=e=>{if(j)return 0;const t=Math.max(1,Math.min(Wu,e|0));hr++;const r=hr;_m(),Hu=t,hm(),Yn=1,As++;const i=typeof navigator<"u"?navigator.mediaDevices:null;return!i||typeof i.getUserMedia!="function"?(queueMicrotask(()=>{!j&&r===hr&&sl(4)}),0):(i.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(j||r!==hr)throw o;if(o&&o.name==="OverconstrainedError")return i.getUserMedia({audio:!0});throw o}).then(o=>{if(j||r!==hr){for(const m of o.getTracks())try{m.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const m of o.getTracks())try{m.stop()}catch{}sl(4);return}const f=new l,s=f.createMediaStreamSource(o),u=f.createAnalyser();u.fftSize=Wr,u.smoothingTimeConstant=0,s.connect(u);const d=()=>{if(typeof f.createScriptProcessor!="function")return!1;try{const m=f.createScriptProcessor(2048,1,1),h=f.createGain();return h.gain.value=0,m.onaudioprocess=g=>{if(r!==hr||Yn!==2)return;const b=g.inputBuffer;b&&b.numberOfChannels>0&&ox(b.getChannelData(0),f.sampleRate||48e3)},s.connect(m),m.connect(h),h.connect(f.destination),sc=m,cc=h,!0}catch(m){return console.warn("invar: mic ScriptProcessor PCM capture failed",m),!1}};if(!!(f.audioWorklet&&typeof f.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const m='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',h=URL.createObjectURL(new Blob([m],{type:"application/javascript"}));e0=h,f.audioWorklet.addModule(h).then(()=>{if(r!==hr||!jn)return;const g=new AudioWorkletNode(f,"invar-mic-pcm"),b=f.createGain();b.gain.value=0,g.port.onmessage=x=>{r!==hr||Yn!==2||x.data&&x.data.length&&ox(x.data,f.sampleRate||48e3)},s.connect(g),g.connect(b),b.connect(f.destination),fc=g,cc=b}).catch(()=>{r!==hr||!jn||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");Vu=o,jn=f,Yu=u,yE(f.sampleRate||48e3,Hu);for(const m of o.getAudioTracks())m.addEventListener("ended",()=>{r===hr&&(Yn===1||Yn===2)&&(_m(),sl(5))},{once:!0});const _=()=>{j||r!==hr||Yn===2||!jn||jn.state!=="running"||(ol&&(ol(),ol=null),sl(2),oc=requestAnimationFrame(()=>sx(r)))};if(f.state==="running")_();else{const m=()=>{r!==hr||!jn||typeof jn.resume=="function"&&jn.resume().then(()=>_()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const h=()=>m();window.addEventListener("pointerdown",h,{passive:!0}),window.addEventListener("keydown",h,{passive:!0}),ol=()=>{window.removeEventListener("pointerdown",h),window.removeEventListener("keydown",h)}}m()}}).catch(o=>{if(j||r!==hr)return;const l=o&&o.name?o.name:"";sl(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},v.micStop=()=>{hr++,_m(),Yn=0,hm(),As++},v.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(Hu,Math.max(0,(t|0)-4));e[0]=Yn,e[1]=As,e[2]=im,e[3]=am;for(let i=0;i<r;i++)e[4+i]=nm[i];return 4+r},v.micReadPcm=(e,t)=>{if(!e||t<2||ll<=0)return 0;const r=(t|0)>>1,i=Math.min(ll,r);for(let a=0;a<i;a++){const o=V1[Ss]&65535;Ss=(Ss+1)%Ms,e[a*2]=o&255,e[a*2+1]=o>>8&255}return ll-=i,i*2};const gm=Math.PI/180;let fl=0,ca=0,no=0,xm=0,bm=0,vm=0,t0=null,r0=-1,uc=0;function wm(){xm=0,bm=0,vm=0}function fx(){if(uc){try{clearTimeout(uc)}catch{}uc=0}}function n0(){if(fx(),t0&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",t0)}catch{}t0=null,r0=-1}function cx(){we&&we(iv,ca,no),v.requestFrame()}function i0(e){ca=e,e!==2&&wm(),no++,cx()}function ux(e){const t=r=>{if(e!==fl)return;fx();const i=r&&r.beta!=null?Number(r.beta):Number.NaN,a=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(i)&&!Number.isFinite(a)&&!Number.isFinite(o)){n0(),i0(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(r0>=0&&l-r0<15)return;r0=l,xm=Number.isFinite(i)?i*gm:0,bm=Number.isFinite(a)?a*gm:0;let f=Number.isFinite(o)?o:0;f=(f%360+360)%360,f>180&&(f-=360),vm=f*gm,ca=2,no++,cx()};t0=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(uc=setTimeout(()=>{uc=0,!(e!==fl||ca!==1)&&(n0(),i0(4))},1e3))}v.tiltStart=()=>{fl++;const e=fl;n0(),wm();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return ca=4,no++,0;if(ca=1,no++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(i=>{e===fl&&(i==="granted"?ux(e):i0(3))}).catch(()=>{e===fl&&i0(3)})}catch{return ca=3,no++,0}return 1}return ux(e),1},v.tiltStop=()=>{fl++,n0(),ca=0,wm(),no++},v.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=ca,e[1]=no,e[2]=xm,e[3]=bm,e[4]=vm,5);const RE=512;let io=0,wn=0,ua=0,a0=0,ao=null,o0="[]",l0=0;const oo=new Map;let qr=[],Em=!1;function AE(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function dc(){Em||(Em=!0,Promise.resolve().then(()=>{Em=!1,we&&we(sv,wn,ua),v.requestFrame()}))}function dx(){const e=[],t=ao&&ao.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function ym(){return JSON.stringify(dx().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function px(){oo.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(oo.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),oo.clear(),ao)try{ao.onstatechange=null}catch{}ao=null,o0="[]",qr=[],a0=0}function ME(e,t,r){if(t!==io||wn!==1||!oo.has(e))return;const i=r&&r.data;if(!i||i.length<1||i.length>3)return;const a=AE(i[0]);if(a===0||a!==i.length)return;for(let f=1;f<a;f++)if(i[f]>=128)return;if(qr.length>=RE*3){a0++,dc();return}const o=a*16777216+i[0]*65536+(a>1?i[1]:0)*256+(a>2?i[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:v.now();qr.push(e,o,l),dc()}v.midiStart=()=>{if(wn===1)return 1;io++;const e=io;px();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return wn=2,ua++,0;let i;try{i=t.requestMIDIAccess({sysex:!1})}catch{return wn=3,ua++,0}return wn=1,ua++,Promise.resolve(i).then(a=>{if(e===io){ao=a;try{a.onstatechange=()=>{if(e!==io||wn!==1)return;const o=ym();o!==o0&&(o0=o,ua++,dc())}}catch{}o0=ym(),ua++,dc()}},a=>{e===io&&(wn=a&&a.name==="NotSupportedError"?2:3,ua++,dc())}),1},v.midiStop=()=>{io++,px(),wn=0,ua++},v.midiInputs=()=>wn===1&&ao?ym():"[]",v.midiOpen=e=>{if(wn!==1||!ao)return 0;const t=dx().find(o=>String(o.id)===String(e));if(!t)return 0;l0=l0>=2147483646?1:l0+1;const r=l0,i=io,a=o=>ME(r,i,o);try{t.addEventListener("midimessage",a);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return oo.set(r,{port:t,listener:a}),r},v.midiClose=e=>{const t=oo.get(e);if(!t)return;oo.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(oo.forEach(a=>{a.port===t.port&&(r=!0)}),!r)try{const a=t.port.close&&t.port.close();a&&a.catch&&a.catch(()=>{})}catch{}const i=[];for(let a=0;a<qr.length;a+=3)qr[a]!==e&&i.push(qr[a],qr[a+1],qr[a+2]);qr=i},v.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),i=Math.min(r,qr.length/3);e[0]=wn,e[1]=ua,e[2]=a0,e[3]=i,a0=0;for(let a=0;a<i*3;a++)e[4+a]=qr[a];return qr=qr.slice(i*3),4+i*3};function s0(e){try{e()}catch(t){try{console.error(t)}catch{}}}function SE(){const e=cd;if(cd=null,e&&s0(e),xf.size>0){const t=Array.from(xf);xf.clear();for(const r of t)s0(r.fn)}da()}function f0(){return at.isLost()?!1:(z_(),gf=typeof performance<"u"&&performance.now?performance.now():0,So||(So=!0,J===0&&(Bl=!0,Ai=null,SE())),!0)}let Ai=null;function ks(e,t=-1,r=0){if(!(!Ai||J!==0||So))try{Ai(e,t,r)}catch{}}const FE={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},pc={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},kE={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};v.setBootStage=e=>{Ai=typeof e=="function"?e:null},v.bootTracker=({bp:e,bs:t,bt:r,cfg:i}={})=>{const a=typeof i?.loading=="string"?i.loading.trim():"",o=typeof i?.starting=="string"?i.starting.trim():"",l=a!==""&&a!==pc.runtime,f=o!==""&&o!==pc.start;let s=!1,u=!1,d=-1,p=-1,_=-1,m=0,h=t&&t.textContent||(l?a:pc.runtime),g,b;r&&h&&r.setAttribute("aria-valuetext",h);const x=(y,E=-1,A=0)=>{if(s||u&&y!=="ready")return;const R=FE[y];if(R===void 0||R<d)return;let M=kE[y],F="";if(y==="shaders"&&E>=0&&A>0){if(A!==m)m=A,_=-1;else if(R===d&&E<_)return;const P=Math.min(E,A);_=Math.max(_,P),M=.65+P/A*.29,F=f?o:`Compiling shaders \xB7 ${P}/${A}`}else y!=="ready"&&(F=R<=3?l?a:pc[y]:f?o:pc[y]);const S=y!=="ready"&&M!=null;let k=M==null?null:Math.max(0,Math.min(100,Math.round(M*100)));k!==null&&(y!=="ready"&&k>=100&&(k=99),k<p&&(k=p),p=k),d=R,e&&(k===null?g!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),g=null,b=null):(k!==g||S!==b)&&(e.className=S?"run":"",e.style.width=k+"%",r?.setAttribute("aria-valuenow",""+k),g=k,b=S)),F&&F!==h&&(t&&(t.textContent=F),r?.setAttribute("aria-valuetext",F),h=F),y==="ready"&&(s=!0,Ai===x&&(Ai=null))},w=()=>{u=!0,Ai===x&&(Ai=null)};return v.setBootStage(x),{step:x,stop:w}},v.isShaderWaiting=()=>!j&&(It!==0||ee==="pending"&&Oc()||ee==="webgpu"&&(!Bl||Nc>0||Ee?.glassAwaited?.())),v.setOnFirstPresented=e=>{Bl?typeof e=="function"&&s0(e):cd=typeof e=="function"?e:null},v.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Bl)return s0(e),()=>{};const t={fn:e};return xf.add(t),()=>{xf.delete(t)}};function c0(){return l_||j||ft>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function u0(){if(jc=!1,ko){const e=ko,t=Rf;ko=0,Rf=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(Ki){try{document.removeEventListener("visibilitychange",Ki)}catch{}Ki=null}}function Tm(){if(zl){const e=zl;zl=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function DE(){zl||typeof setTimeout!="function"||(zl=setTimeout(()=>{zl=0,Oa&&(Oa=!1,Qt=3,pi=null,u0())},X2))}function Rm(){l_=!0,Qt=3,pi=null,Oa=!1,Tm(),u0()}function cl(){Oa&&Rt.size===0&&Yr.size===0&&(Oa=!1,Tm(),da())}function LE(){Ki||typeof document>"u"||typeof document.addEventListener!="function"||(Ki=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",Ki)}catch{}Ki=null,da()}},document.addEventListener("visibilitychange",Ki))}function mx(e=!1){if(di||ci||!e&&J!==0||gt.size>0||It||Mt||ke&&!Zt())return!0;if(!Ut)return!1;for(let t=0;t<Ze;t++){const r=ae[t];if(!(t===J||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!Kd(r.extParallel)))return!0}return!1}function Mi(e=!1){jc&&!mx(e)&&(jc=!1,da())}function PE(e){return!!(mx(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function UE(){const e=new Float32Array(L*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=L;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=c,i=Ge,a=_r,o=ir,l=Si,f=mr.size>0?Array.from(mr.entries()):null,s=Wn,u=_s,d=aa.size>0?Array.from(aa):null;try{c=e,_r=new Float32Array(L*2),Wn=new Int32Array(2),Fm(e,2),Sg([[0,0,10,100],[0,20,100,80]]),wp([[0,0,8,8],[20,0,8,8]],1,null,null),jf({n:1,box:new Float64Array(4),boxed:!1}),Fu(1,16,16,1)}finally{if(c=r,Ge=i,_r=a,ir=o,Si=l,mr.clear(),f)for(let p=0;p<f.length;p++)mr.set(f[p][0],f[p][1]);if(Wn=s,_s=u,aa.clear(),d)for(let p=0;p<d.length;p++)aa.add(d[p])}}function da(){if(!(!Bl||ko||Ki||Qt>=3)){if(c0()){Rm();return}typeof requestIdleCallback=="function"?(Rf=!0,ko=requestIdleCallback(hx)):typeof setTimeout=="function"&&(Rf=!1,ko=setTimeout(hx,16))}}function hx(e){if(ko=0,Rf=!1,c0()){Rm();return}if(typeof document<"u"&&document.hidden){LE();return}if(PE(e)){typeof requestIdleCallback=="function"?da():jc=!0;return}if(Qt===0){if(Qt=1,ee==="webgl2"&&n&&!n.isContextLost()&&Re&&!nt&&Q&&Q.width>0&&Q.height>0&&$d())try{yg()}finally{n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindTexture(n.TEXTURE_2D,null)}da();return}if(Qt===1){Qt=2,UE(),pi?da():Qt=3;return}if(Qt===2){const t=pi;if(!t){Qt=3;return}const r=yd>=7;if(r){if(Rt.size>0||Yr.size>0){Oa=!0,DE();return}if(br.size===0){Qt=3,pi=null;return}}let i=0;r&&($c=!0);try{i=t(yd++)}catch{i=0}finally{r&&($c=!1,ee==="webgl2"&&n&&!n.isContextLost()&&n.bindTexture(n.TEXTURE_2D,null))}i&&!c0()?da():(Qt=3,pi=null)}}v.setIdlePrewarm=e=>{Oa=!1,Tm(),u0(),yd=0,pi=typeof e=="function"?e:null,pi&&!c0()&&Qt>=3?Qt=2:!pi&&Qt===2&&(Qt=3),pi&&Bl&&da()};function Am(e=!1){return e&&!un?!1:Tx(ja,()=>CE(e))}function CE(e){const t=ja,r=as,i=os,a=ls;J===0&&We===void 0&&t>0&&yn===null&&(We=Uv());let o=J===0&&We,l=!1;if(o){if(n.isContextLost())return cr(o),!1;if(!Uf()||typeof requestAnimationFrame!="function")cr(o),o.fence?.draw&&(Un(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if($l())return cr(o),Mt=ct=!0,!1;if(o.fence){const S=o.fence.sync;if(Bo(o.fence))S&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<Lf)return Oo();o.overdue=!0,Un(o.fence,!1)}o.fence.draw&&cr(o),o.fence.failed?(l=!0,o=We=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}if(bs.size&&J===0){if(e&&performance.now()-i1<r1&&f1(t,S=>bs.has(S)))return Oo();e||bs.clear()}const f=Wt.size>0&&me(0,Bw)&&f1(t,S=>!!Oe.get(S)?.job);dr=1,ts=cp(),ns=(e||is)&&rs===ha,is=!1,rs=ha,(!o||!Mt||an!==zr||zi!==he)&&(cn++,sp(t,cn));const s=qd(t,he,!!o);if(o&&n.isContextLost())return cr(o),!1;if(o?.turn&&!s.includes(o.turn.pend)&&cr(o),f)return cu(s),Oo();const u=J===0&&!So&&Ai!==null;if(t>0&&s.length>0&&!l&&Uf()&&!(n.isContextLost&&n.isContextLost())&&(J===0?typeof requestAnimationFrame=="function":!!(ae[J]&&!ae[J].closed&&typeof ae[J].win.requestAnimationFrame=="function"))){cu(s);const k=typeof performance<"u"&&performance.now?performance.now():0;let P=0,H;for(let N=0;N<s.length;N++){const I=s[N],G=o&&o.overdue&&!I.done&&I.fence?.sync;Yd(I)?(P++,G&&!I.fence.failed&&(o.overdue=!1)):H=I}if(o){if(s.some(N=>N.fence?.failed))cr(o),o=We=null;else{if(H)return cr(o),o.fence=H.fence,o.started=k,u&&ks("shaders",-1,s.length),Oo();if(Nv(s,o))return Oo()}if(n.isContextLost())return!1;if(o=We,o&&s.links)return Oo()}else if(P<s.length){u&&ks("shaders",Zt()?P:-1,s.length),(!or||P>Mo)&&(or=k||Number.MIN_VALUE,Mo=P),J===0&&$l()&&(Xi=!0);const N=Zt()?Id:Lf;if(!(or>0&&k>or&&k-or>=N))return Oo()}else u&&Zt()&&ks("shaders",P,s.length);!o&&J===0&&We===null&&!l&&or>0&&!Xi&&!$l()&&P===s.length&&q_()&&!s.some(N=>N.fence?.failed)&&k>or&&k-or>=Tv&&(We=K_())}kf(),or=0,Mo=0,Xi=!1,s.links&&fu(s,!1),jd(s),u&&ks("draw"),Fu(t,Q.width/he,Q.height/he,he),gs=!0;let d=Lr;Lr=!1;const p=!er||ct||Xn||Mt;Mt=!1,p&&(d=!1);const _=d&&!it&&!Ru();d&&!_&&(!it||!Re||Re.w!==Q.width||Re.h!==Q.height||Ru())&&(d=!1,ct=!0);const m=!p&&!ct&&ia,h=zt.length,g=m?[]:null;if(m){for(let S=0;S<wt;S++){const k=Ke[S];k.active&&k.settleLeft>0&&zt.push([k.cx-k.hx-4,k.cy-k.hy-4,k.hx*2+8,k.hy*2+8])}for(const S of ce.slots)S.who!==0&&S.settleLeft>0&&zt.push([S.cx-S.hx-2,S.cy-S.hy-2,S.hx*2+4,S.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,ct=!0);const b=p||ct,x=!!(Re&&Re.w===Q.width&&Re.h===Q.height&&!n.isContextLost()&&yn===null&&!bi&&ft<0),w=!!(b&&o&&o.used&&!n.isContextLost()),y=w||b&&x||_;if((!b||y)&&lw(w),!Re||b&&!y)return er=!1,ct=!1,zt=[],it=!1,$e=null,d0(t),$a=!1,p0(t,r,i,a,!1,1,Q.width,Q.height,he,!0),gs=!1,Xn=pr,dp(!0,cn),vu(),f0();let E=Eg(!b&&it,g,h),A=null,R=!1;E&&(d||Re.ride)&&(A=Tg(Re.ride,d,E),E=A&&A.parts),Re.ride=null,Zo.clear(),$f.clear(),hs.clear(),Or=Q.width,Gr=Q.height,Dn=he,E&&wp(E,t,t>0?Wn:null,[Or,Gr,he,r,i,a],hs,g);let M=!1;A&&(R=d&&!(o&&o.used)&&Mg(A,E),R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)):yg(),M=(R||!!nt)&&uw(Re.fb,R?null:nt.fb,E,A),R=R&&M),$e=R?null:M?nt.fb:Re.fb;const F=M||!A;if(d0(t),$a=!1,!E||!F)p0(t,r,i,a,!1,1,Q.width,Q.height,he,!0),Xn=pr;else if(E.length){let S=!1;for(const k of E){for(let P=0;P<4;P++)le[P]=k[P];p0(t,r,i,a,!0,1,Q.width,Q.height,he,!0),S=S||pr}Xn=S}if(R)Re.ride=A;else if(M){const S=Re;Re=nt,nt=S}return gs=!1,Zo.clear(),$f.clear(),hs.clear(),dp(!E||!F,cn),vu(),it=!Xn,$e=null,R?(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.FRAMEBUFFER,null),f0()):(n.disable(n.SCISSOR_TEST),n.bindFramebuffer(n.READ_FRAMEBUFFER,Re.fb),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.blitFramebuffer(0,0,Re.w,Re.h,0,0,Re.w,Re.h,n.COLOR_BUFFER_BIT,n.NEAREST),n.bindFramebuffer(n.FRAMEBUFFER,null),f0())}function NE(e,t,r,i,a){if(is=wx(),zE())return is=!1,cp(),vu(),Zd(),"quiet";const o=t*L;if(c.length<o+L&&(c=new Float32Array(o*2+L)),typeof e.subarray=="function")c.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)c[l]=e[l];return t1(c,t),c.fill(0,o,o+L),c[o]=-16,c[o+1]=-16,c[o+2]=lr+32,c[o+3]=Gt+32,c[o+8]=r,c[o+9]=i,c[o+10]=a,c[o+11]=1,c[o+16]=-1e9,c[o+17]=-1e9,c[o+18]=1e9,c[o+19]=1e9,zr++,qt=-1,ja=t,as=r,os=i,ls=a,un=!0,Am(!1)?(Zd(),"presented"):"deferred"}function Mm(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const i=r.getContext("2d");if(!i)return;const a=i.createImageData(t.w,t.h);a.data.set(t.px),i.putImageData(a,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function IE(e){if(e){if(at.kind==="webgpu"&&typeof at.readCanvasRgbaAsync=="function"){const t=Bt,r=J;at.readCanvasRgbaAsync().then(i=>{!i||Bt!==t||j||r!==0&&(!ae[r]||ae[r].closed)||Mm(e,i)}).catch(()=>{});return}Mm(e,at.readCanvasRgba())}}function BE(){if(yn===null)return;const e=yn;yn=null,IE(e)}const Ds=new Map;let _r=new Float32Array(0),ir=0,Si=0;const _x=8,Ur=new Float32Array(20*_x);function Sm(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function gx(e,t,r){const i=e[t+16],a=e[t+17],o=e[t+18],l=e[t+19];if(o<i||l<a)return!0;const f=e[t],s=e[t+1],u=e[t+2],d=e[t+3],p=f+u,_=s+d;let m=Math.max(Math.min(f,p)-r,i-2),h=Math.max(Math.min(s,_)-r,a-2),g=Math.min(Math.max(f,p)+r,Math.max(i,o)+2),b=Math.min(Math.max(s,_)+r,Math.max(a,l)+2);if(g<m||b<h)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const x=e[t+60],w=e[t+61],y=e[t+62],E=e[t+63];if(m=Math.max(m,x-2),h=Math.max(h,w-2),g=Math.min(g,Math.max(x,y)+2),b=Math.min(b,Math.max(w,E)+2),g<m||b<h)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const x=e[t+40],w=e[t+41],y=e[t+42],E=e[t+43];if(m=Math.max(m,x-2),h=Math.max(h,w-2),g=Math.min(g,Math.max(x,y)+2),b=Math.min(b,Math.max(w,E)+2),g<m||b<h)return!0}return!1}function OE(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,i=e.n;let a=1/0,o=1/0,l=-1/0,f=-1/0,s=1;for(let u=0;u<i;u++){const d=u*L,p=Sm(t,d);if(p<0||!Number.isFinite(p)){e.allCullable=0,e.allUnclipped=0;return}const _=t[d],m=t[d+1],h=t[d+2],g=t[d+3],b=t[d+16],x=t[d+17],w=t[d+18],y=t[d+19];if(!Number.isFinite(_)||!Number.isFinite(m)||!Number.isFinite(h)||!Number.isFinite(g)||!Number.isFinite(b)||!Number.isFinite(x)||!Number.isFinite(w)||!Number.isFinite(y)){e.allCullable=0,e.allUnclipped=0;return}const E=_+h,A=m+g,R=Math.min(_,E)-p,M=Math.max(_,E)+p,F=Math.min(m,A)-p,S=Math.max(m,A)+p;if(R<a&&(a=R),M>l&&(l=M),F<o&&(o=F),S>f&&(f=S),s){const k=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),P=r[u]&15,H=P===15?b<=R&&w>=M&&x<=F&&y>=S:P===0&&b<=-1e5&&w>=1e5&&x<=-1e5&&y>=1e5;(!k||!H)&&(s=0)}}e.minX=a,e.minY=o,e.maxX=l,e.maxY=f,e.allCullable=1,e.allUnclipped=s&&a>=-1e5&&l<=1e5&&o>=-1e5&&f<=1e5?1:0}function GE(e){const t=e.a,r=e.n,i=new Uint32Array(t.buffer,t.byteOffset,r*L);for(let a=0;a<r;a++){const o=a*L;if(Math.round(t[o+5])===8)return 0;const l=Sm(t,o);if(l>=0&&gx(t,o,l))return 0;for(let f=o,s=o+L;f<s;f++){const u=i[f];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}v.groupSet=(e,t,r,i)=>{if(e<=0)return;if(!(i>0)||t.length<i*L||r.length<i){Ds.delete(e);return}const a=new Float32Array(i*L),o=new Int32Array(i);a.set(t.length===a.length?t:t.subarray(0,a.length));for(let f=0;f<i;f++)o[f]=r[f];let l=!1;for(let f=0;f<i;f++)if(a[f*L+5]===13){l=!0;break}Ds.set(e,{owner:J,a,masks:o,n:i,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function xx(e,t,r,i,a,o){e[t+16]<r&&(e[t+16]=r),e[t+17]<i&&(e[t+17]=i),e[t+18]>a&&(e[t+18]=a),e[t+19]>o&&(e[t+19]=o)}function bx(e,t,r,i,a,o,l,f,s,u,d){const p=Si?-1:Sm(e,t);if(p>=0&&d){const h=e[t],g=e[t+1],b=e[t+2],x=e[t+3];if(f<o||s<l||Math.max(h,h+b)+i+p<o-2||Math.min(h,h+b)+i-p>f+2||Math.max(g,g+x)+a+p<l-2||Math.min(g,g+x)+a-p>s+2)return}const _=ir*L,m=_r;m.set(e.subarray(t,t+L),_),u&&(m[_]+=i,m[_+1]+=a,r!==0&&(r&15&&(r&1&&(m[_+16]+=i),r&2&&(m[_+17]+=a),r&4&&(m[_+18]+=i),r&8&&(m[_+19]+=a)),r&240&&(r&16&&(m[_+40]+=i),r&32&&(m[_+41]+=a),r&64&&(m[_+42]+=i),r&128&&(m[_+43]+=a)),r&245760&&(r&16384&&(m[_+60]+=i),r&32768&&(m[_+61]+=a),r&65536&&(m[_+62]+=i),r&131072&&(m[_+63]+=a))),p<0&&m[_+5]===17?(m[_+32]+=i,m[_+33]+=a,m[_+34]+=i,m[_+35]+=a,m[_+36]+=i,m[_+37]+=a,m[_+38]+=i,m[_+39]+=a):r&7936&&(r&256&&(m[_+33]+=i,m[_+34]+=a),r&512&&(m[_+52]+=a),r&1024&&(m[_+54]+=a),r&2048&&(m[_+56]+=i),r&4096&&(m[_+58]+=i)),d&&xx(m,_,o,l,f,s)),!(p>=0&&gx(m,_,p))&&(ir++,Si?Si--:Math.round(m[_+5])===8&&(Si=Math.max(0,Math.trunc(Math.fround(m[_+12]+.5)))))}function vx(e,t,r,i){const a=Math.min(r,Math.max(1,e[t+14]|0)),o=i<_x&&Ds.get(e[t+12]|0),l=e[t+13]|0;let f=0;if(o&&o.owner===J&&(o.heads||l>=0&&l<=o.n-a)){const u=e[t],d=e[t+1],p=e[t+16],_=e[t+17],m=e[t+18],h=e[t+19],g=!!(p||_||m||h);if(!o.heads&&!Si){if((!i&&e[t+11]>=1||g)&&(o.allCullable<0&&OE(o),o.allCullable)){if(!i&&e[t+11]>=1)return a;if(g){if(m<p||h<_||o.maxX<=1e8&&o.minX>=-1e8&&o.maxY<=1e8&&o.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(o.maxX+u<p-2.0001||o.minX+u>m+2.0001||o.maxY+d<_-2.0001||o.minY+d>h+2.0001))return a;if(o.allUnclipped&&o.minX+u>=p&&o.maxX+u<=m&&o.minY+d>=_&&o.maxY+d<=h&&o.minX+u>=-1e5&&o.maxX+u<=1e5&&o.minY+d>=-1e5&&o.maxY+d<=1e5){const w=ir*L,y=_r,E=o.masks;y.set(l===0&&a===o.n?o.a:o.a.subarray(l*L,(l+a)*L),w);for(let A=0;A<a;A++){const R=w+A*L,M=E[l+A];y[R]+=u,y[R+1]+=d,M!==0&&(M&15&&(y[R+16]+=u,y[R+17]+=d,y[R+18]+=u,y[R+19]+=d),M&240&&(M&16&&(y[R+40]+=u),M&32&&(y[R+41]+=d),M&64&&(y[R+42]+=u),M&128&&(y[R+43]+=d)),M&245760&&(M&16384&&(y[R+60]+=u),M&32768&&(y[R+61]+=d),M&65536&&(y[R+62]+=u),M&131072&&(y[R+63]+=d)),M&7936&&(M&256&&(y[R+33]+=u,y[R+34]+=d),M&512&&(y[R+52]+=d),M&1024&&(y[R+54]+=d),M&2048&&(y[R+56]+=u),M&4096&&(y[R+58]+=u))),y[R+16]<p&&(y[R+16]=p),y[R+17]<_&&(y[R+17]=_),y[R+18]>m&&(y[R+18]=m),y[R+19]>h&&(y[R+19]=h)}return ir+=a,a}}}if(!g&&u===0&&d===0&&(o.copy<0&&(o.copy=GE(o)),o.copy))return _r.set(l===0&&a===o.n?o.a:o.a.subarray(l*L,(l+a)*L),ir*L),ir+=a,a}const b=o.a,x=o.masks;for(let w=o.heads?0:l;w<o.n&&f<a;w++){const y=w*L;if(b[y+5]!==13){bx(b,y,x[w],u,d,p,_,m,h,!0,g),f++;continue}const E=i*20;Ur.set(b.subarray(y,y+20),E),Ur[E]+=u,Ur[E+1]+=d,Ur[E+15]+=e[t+15],g&&(Ur[E+16]||Ur[E+17]||Ur[E+18]||Ur[E+19]?xx(Ur,E,p,_,m,h):(Ur[E+16]=p,Ur[E+17]=_,Ur[E+18]=m,Ur[E+19]=h)),f+=vx(Ur,E,a-f,i+1)}}const s=Math.min(a-f,Si);return s&&(_r.fill(0,ir*L,(ir+s)*L),ir+=s,Si-=s),a}function XE(e,t){const r=_r,i=1-t;let a=0;for(let o=e;o<ir;o++){const l=o*L,f=r[l+5];if(f===14){a++;continue}f===15&&(a=Math.max(0,a-1)),!a&&(r[l+11]*=i,f===0||f===16?r[l+15]*=i:(f===1&&r[l+4]>.5||f===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=i))}}function Fm(e,t){let r=0;for(;r<t&&e[r*L+5]!==13;)r++;if(r>=t)return!1;_r.length<t*L&&(_r=new Float32Array(2*t*L)),ir=Si=0;for(let i=0;i<t;){const a=i*L;if(e[a+5]!==13)bx(e,a,0,0,0,0,0,0,0,!1,!1),i++;else{const o=ir;i+=vx(e,a,t-i,0),e[a+11]&&XE(o,e[a+11])}}return!0}v.present=(e,t,r,i,a)=>{!(er&&at.canPresentQuiet?.())&&Fm(e,t)&&(e=_r,t=ir);const o=at.present(e,t,r,i,a);return o==="deferred"&&J===0&&(pd=!0),yn!==null&&o==="presented"&&BE(),o};function wx(){return er&&!ct&&!Lr&&zt.length===0&&!Xn&&!!Re&&it&&Re.w===Q.width&&Re.h===Q.height}function Ex(){return wx()&&!ia&&!m0()&&ft<0&&!bi&&yn===null}function zE(){return Ex()?(er=!1,!0):!1}let qt=-1;function d0(e){if(qt===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>$i&&(console.warn("invar: instances past "+$i*64+" not drawn: "+t),r=$i),!Fn||r>Pl){let l=Pl||16;for(;l<r;)l*=2;l>$i&&(l=r),Fn&&n.deleteTexture(Fn),Fn=tg(Kh,l),Pl=l}n.activeTexture(n.TEXTURE6),n.bindTexture(n.TEXTURE_2D,Fn);const i=Math.min(t,r*64),a=i>>6,o=i&63;a>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Kh,a,n.RGBA,n.FLOAT,c,0),o>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,a,o*16,1,n.RGBA,n.FLOAT,c,a*64*L),n.activeTexture(n.TEXTURE0),qt=e}function yx(e,t){let r=0,i=0,a=0;for(let o=e;o<t;){if(Math.round(c[o*L+5])===8){o+=1+xp(o,t);continue}const l=c[o*L+20]|0;let f=o+1;if(l<0){for(;f<t&&(c[f*L+20]|0)===l;)f++;if(l!==a){a=l;const s=Ge&&!_s&&hs.get(o),u=s&&s.end===f?s.m:Qo(o,f,t);u&&(!Ge||!Rp(u,0))&&(u.w>r&&(r=u.w),u.h>i&&(i=u.h))}}o=f}(r>Yi||i>ji)&&(hg(r,i),vi())}function p0(e,t,r,i,a,o=1,l=Q.width,f=Q.height,s=he,u=!1){const d=_u;_u=!!u&&o<.999;try{mr.clear();const p=e*L;ku=v.env("INVAR_STRIPS")!=="0",Jf=v.env("INVAR_FAST_RECT")!=="0",pr=!1,Ge=a;const _=$e,m=Ge,h=le[0],g=le[1],b=le[2],x=le[3];Or=l,Gr=f,Dn=s,n.bindFramebuffer(n.FRAMEBUFFER,$e),n.viewport(0,0,l,f),a?(n.enable(n.SCISSOR_TEST),n.scissor(le[0],le[1],le[2],le[3])):n.disable(n.SCISSOR_TEST);let w=0;if(e&&o===1&&Jf&&l<=4096&&f<=4096&&Number.isInteger(s)&&s>=1&&s<=4&&c[0]===0&&c[1]===0&&c[2]*s===l&&c[3]*s===f&&c[11]===1&&(c[8]===0||c[8]===1)&&(c[9]===0||c[9]===1)&&(c[10]===0||c[10]===1)&&Mp(0,l/s,f/s,c[8],c[9],c[10]))for(n.clearColor(c[8],c[9],c[10],1),w=1;w<e&&Zf(w);){const X=w*L;if(c[X+8]!==c[8]||c[X+9]!==c[9]||c[X+10]!==c[10]||c[X+11]!==1)break;w++}else n.clearColor(t,r,i,o);if(n.clear(n.COLOR_BUFFER_BIT),e===0){a&&(n.disable(n.SCISSOR_TEST),Ge=!1);return}const y=qd(e,s),E=No(16,ka,y),A=No(1,od,y);dt=null,Ct.fill(0),_t.fill(0),Of.fill(0),Gf=0,mi=0,dn=0,fp(),n.bindVertexArray(Bi),qt!==e&&d0(e),vi();let R=e;for(;R>0&&Math.round(c[(R-1)*L+5])===12;)R--;gs||Fu(e,l/s,f/s,s);const M=e>0?Wn:null,F=new Map;Mu.clear();let S=0,k=!1,P=!1,H=-1;if(!w&&o>=1&&s>0){const X=l/s,V=f/s;for(;w<R&&Mp(w,X,V,t,r,i);)w++}const N=[];let I=0;const G=Jl,W=2/(s>0?s:1),z=a?[le[0]/s-W,(f-(le[1]+le[3]))/s-W,(le[0]+le[2])/s+W,(f-le[1])/s+W]:null;let K=null;for(;w<e;){const X=c[w*L+20]|0,V=Math.round(c[w*L+5]);if(V===12){w++;continue}if(bp(V)&&(S=0),V===14){if(N.length>=hu){I++,w++;continue}const C=w*L,$=Math.abs(c[C+7]),oe=$<=0&&c[C+6]>.5;if(oe&&w+1<e&&Math.round(c[C+L+5])===15){n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Ae),w+=2;continue}const[_e,Te,T,D]=Au(c,C,$,s,l,f),ne=T-_e,U=D-Te,te=f-(Te+U);if(ne<=0||U<=0||!oe&&$<=0){N.push({px0:_e,py0:Te,pb0:te,w:ne,h:U,sigma:oe?-1:$,active:!1}),w++;continue}if(a&&N.length===0&&(T+2<=le[0]||_e>=le[0]+le[2]+2||te+U+2<=le[1]||te>=le[1]+le[3]+2)){const Er=J_(w,e,!0);if(Er>=0){!oe&&(!De||ne>Bn||U>On)&&(n.activeTexture(n.TEXTURE2),If(ne,U),vi()),w=Er+1;continue}}const fe=N.length,ze={px0:_e,py0:Te,pb0:te,w:ne,h:U,sigma:oe?-1:$,active:!0};if(!fe&&!oe&&$>0&&Number.isFinite($)&&ne>0&&U>0){const Er=J_(w,e);if(ze.bits=Z_(w,Er),ze.bits&&Gv(ze,l,f,s)){ze.cachedLevel=ur.k,N.push(ze),w=Er;continue}}const An=fe===0&&!oe&&_e===0&&te===0&&Ov(w,e);let Qr=fe===0&&!oe&&_e===0&&te>0&&!!ze.bits&&!Ha&&!qa&&!Ka&&!Xo&&!zo&&c[C+5]===14;if(Qr){const Er=w+1+ze.bits.length/L;Qr=c[Er*L+5]===15;for(let Jr=w+1;Qr&&Jr<Er;Jr++){const Dt=Jr*L;Qr=c[Dt+5]===0&&c[Dt+6]===0&&c[Dt+21]===0&&c[Dt+22]===0&&!(M&&M[Jr])&&c[Dt+53]===0&&c[Dt+55]===0&&c[Dt+57]===0&&c[Dt+59]===0}}const ni=An||Qr;if(ni?If(ne,U):Xv(fe,l,f),fe===0&&w+1<e&&c[C+5]===14&&c[C+L+5]===15&&c[C+7]>0&&Number.isFinite($)&&Q_(C)&&Q_(C+L)){If(ne,U),vi(),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Ae),w+=2;continue}!P&&H>=0&&(yx(H,e),P=!0),ze.direct=ni,N.push(ze),ni&&(ur=null),$e=ni?De[0].fb:Dr[fe],Ge=!0,le[0]=_e,le[1]=te,le[2]=ne,le[3]=U,n.bindFramebuffer(n.FRAMEBUFFER,$e),n.disable(n.SCISSOR_TEST),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),vi(),w++;continue}if(V===15){if(I>0){I--,w++;continue}if(N.length===0){w++;continue}const C=N.pop();if(!C.active){w++;continue}const $=N.length,oe=C.sigma<0;let _e=C.cachedLevel??0;if(!oe&&C.cachedLevel===void 0){ur=null,C.direct||If(C.w,C.h);const T=Yl(C.sigma*s,3,!1);_e=T.k;const D=T.sg,ne=[C.w,0,0,0],U=[C.h,0,0,0];for(let fe=1;fe<=3;fe++)ne[fe]=ne[fe-1]+1>>1,U[fe]=U[fe-1]+1>>1;n.disable(n.BLEND),n.disable(n.SCISSOR_TEST),C.direct||(n.bindFramebuffer(n.FRAMEBUFFER,De[0].fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.bindFramebuffer(n.READ_FRAMEBUFFER,Dr[$]),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,De[0].fb),n.blitFramebuffer(C.px0,C.pb0,C.px0+C.w,C.pb0+C.h,0,0,C.w,C.h,n.COLOR_BUFFER_BIT,n.NEAREST));let te=!0;for(let fe=1;fe<=_e&&te;fe++)te=Ye(De[fe-1],ne[fe-1],U[fe-1],De[fe],ne[fe],U[fe],1,0,0,0,!0);if(te&&D>.3){const fe=ag(_e);te=Ye(De[_e],ne[_e],U[_e],fe,ne[_e],U[_e],2,D,1,0,!0)&&Ye(fe,ne[_e],U[_e],De[_e],ne[_e],U[_e],2,D,0,1,!0)}te?C.bits&&De[_e]?.t&&!Hf()&&(ur={...C,tw:l,th:f,sc:s,blPyW:Bn,blPyH:On,k:_e,gamutP3:Qe?1:0,bits:C.bits.slice()}):_e=0}let Te=N.length-1;for(;Te>=0&&!N[Te].active;)Te--;if(Te>=0){const T=N[Te];$e=Dr[Te],Ge=!0,le[0]=T.px0,le[1]=T.pb0,le[2]=T.w,le[3]=T.h}else $e=_,Ge=m,le[0]=h,le[1]=g,le[2]=b,le[3]=x;if(vi(),et.set(c.subarray(w*L,(w+1)*L)),et[0]=C.px0/s,et[1]=C.py0/s,et[2]=C.w/s,et[3]=C.h/s,et[4]=0,et[5]=4,et[6]=0,et[7]=0,et[8]=1,et[9]=1,et[10]=1,oe)et[12]=C.px0/l,et[13]=(C.pb0+C.h)/f,et[14]=C.w/l,et[15]=-C.h/f;else{const T=1<<_e,D=De[_e].w,ne=De[_e].h;et[12]=0,et[13]=C.h/(T*ne),et[14]=C.w/(T*D),et[15]=-C.h/(T*ne)}et[20]=et[21]=et[22]=et[23]=0,et.fill(0,32,40),Ql(4),Eh(Qe?1:0),ep(1),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,oe?ln[$]:De[_e].t),ig(et),n.drawArraysInstanced(n.TRIANGLES,0,6,1),n.bindTexture(n.TEXTURE_2D,Fn||Ae),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Ae),w++;continue}if(V===8){let C=Math.round(c[w*L+12]);C<0&&(C=0),w+1+C>e&&(C=e-w-1);const $=w*L;if(C<=0||c[$+11]<=.001||c[$+2]<=0||c[$+3]<=0){w+=1+C;continue}$a=!0;const oe=si(),_e=Math.max(c[$+7],0),Te=Math.max(c[$+14],0),T=_e*3+Te+4;let D=c[$],ne=c[$+1],U=c[$]+c[$+2],te=c[$+1]+c[$+3],fe=1e9,ze=1e9,An=-1e9,Qr=-1e9,ni=!1,Er=!1;for(let tt=w+1;tt<w+1+C;tt++){const Fe=tt*L,Fl=Math.round(c[Fe+5]);if(Fl===12||c[Fe+2]<=0||c[Fe+3]<=0)continue;Fl!==17&&c[Fe+32]!==0&&(ni=!0);const Sa=Fl===0&&c[Fe+23]<-.5&&c[Fe+21]===0&&c[Fe+22]===0,Ro=Fl===2?Math.abs(c[Fe+7])*3+(c[Fe+20]<=-2.5?14:2):Sa?c[Fe+23]<=-2.5?14:9:1,kl=c[Fe]-Ro,Ao=c[Fe+1]-Ro,lt=c[Fe]+c[Fe+2]+Ro,rd=c[Fe+1]+c[Fe+3]+Ro;kl<D&&(D=kl),Ao<ne&&(ne=Ao),lt>U&&(U=lt),rd>te&&(te=rd),kl<fe&&(fe=kl),Ao<ze&&(ze=Ao),lt>An&&(An=lt),rd>Qr&&(Qr=rd),Er=!0}if(!Er){w+=1+C;continue}let Jr=c[$]-T,Dt=c[$+1]-T,ii=c[$]+c[$+2]+T,Dc=c[$+1]+c[$+3]+T;if(!ni&&c[$+32]===0){const tt=_e*3+2;if(Jr=Math.max(Jr,fe-tt),Dt=Math.max(Dt,ze-tt),ii=Math.min(ii,An+tt),Dc=Math.min(Dc,Qr+tt),ii<=Jr||Dc<=Dt){w+=1+C;continue}}else Jr=D-T,Dt=ne-T,ii=U+T,Dc=te+T;const Bh=Math.floor(Jr*oe)/oe,Oh=Math.floor(Dt*oe)/oe,Aa=Math.min(Math.max(1,Math.ceil((ii-Bh)*oe)),Math.max(Ln(),2048)),ai=Math.min(Math.max(1,Math.ceil((Dc-Oh)*oe)),Math.max(Pn(),2048));if(z&&!N.length&&!Jo(K||(K=jf(ms(e))),w,z)){for(let tt=w+1;tt<=w+C;tt++){const Fe=c[tt*L+20]|0;Fe>0&&Fe<=gr&&!ot.get(Fe)?.tex&&(pr=!0)}(!bt||Aa>Nn||ai>In)&&(n.activeTexture(n.TEXTURE2),_g(Aa,ai),vi()),w+=1+C;continue}_g(Aa,ai);const aR=dt;n.bindFramebuffer(n.FRAMEBUFFER,bt[0].fb),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Ae),n.viewport(0,0,Aa,ai),n.enable(n.SCISSOR_TEST),n.scissor(0,0,Aa,ai),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.SCISSOR_TEST),n.enable(n.BLEND),Xo=Bh,zo=Oh,qa=Aa/oe,Ka=ai/oe,Ha=ai,mt++;let Ma=w+1,w2=w+1+C;for(;Ma<w2;){const tt=c[Ma*L+20]|0,Fe=Math.round(c[Ma*L+5]);if(Fe===5||Fe===6||Fe===8||Fe===9||Fe===12||Fe===14||Fe===15||tt<0){Ma++;continue}const Fl=Uo(Fe);let Sa=Ma+1;for(;Sa<w2&&(c[Sa*L+20]|0)===tt;){const lt=Math.round(c[Sa*L+5]);if(lt===5||lt===6||lt===8||lt===9||lt===12||lt===14||lt===15||(Fl?lt!==Fe:Uo(lt)))break;Sa++}let Ro=Ae,kl=1,Ao=null;if(tt>gr){const lt=Ja(tt);if(!lt||!lt.tex){Ma=Sa;continue}Ro=lt.tex,Ao=lt}else if(tt>0){const lt=ot.get(tt);lt&&lt.tex?(Ro=lt.tex,kl=lt.mips||1,Ao=lt):pr=!0}n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Ro),Ql(Fl?Fe:Zr),Eh(Gb(tt,Ao)),ep(kl),Ei(Ma,Sa-Ma),Ma=Sa}const Ml=[Aa,Aa+1>>1,(Aa+1>>1)+1>>1],Sl=[ai,ai+1>>1,(ai+1>>1)+1>>1],E2=_e*oe;let{k:Lt,sg:Gh}=Yl(E2,2,!0);if(E2>.25){n.disable(n.BLEND),Wf();let tt=!0;for(let Fe=1;Fe<=Lt&&tt;Fe++)tt=Ye(bt[Fe-1],Ml[Fe-1],Sl[Fe-1],bt[Fe],Ml[Fe],Sl[Fe],1,0,0,0);tt&&Gh>.3&&(tt=Ye(bt[Lt],Ml[Lt],Sl[Lt],bt[3],Ml[Lt],Sl[Lt],2,Gh,1,0)&&Ye(bt[3],Ml[Lt],Sl[Lt],bt[Lt],Ml[Lt],Sl[Lt],2,Gh,0,1)),tt||(Lt=0)}else Lt=0;Xo=0,zo=0,qa=0,Ka=0,Ha=0,dt=bt[Lt].t;const Z0=bt[Lt].w,ed=bt[Lt].h,td=1<<Lt;Ct[0]=oe/td/Z0,Ct[1]=-oe/td/ed,Ct[2]=-(Bh*oe)/td/Z0,Ct[3]=(ai+Oh*oe)/td/ed,_t[0]=.5/Z0,_t[1]=.5/ed,_t[2]=(Ml[Lt]-.5)/Z0,_t[3]=(Sl[Lt]-.5)/ed,vi(),Ql(8),Ei(w,1),dt=aR,n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,dt||Ae),w+=1+C;continue}const ie=V===9,pe=X>=0&&V!==6&&Uo(V),re=X===0&&V===0&&Zf(w)&&N_(),ue=X===0&&!re,ge=ue?Wd(V,w*L):V;let xe=ge;ue&&(ge===16||ge===1)&&Pf(w*L,s)&&(xe=ge===16?E:A);const Z=M&&X>=0?M[w]:0;let O=w+1;for(;O<e&&(c[O*L+20]|0)===X;){const C=Math.round(c[O*L+5]);if(C===8||C===14||C===15||C===9!==ie||(X<0||pe?C!==V:!ie&&Uo(C))||X===0&&V===0&&Zf(O)!==re||ue&&(V===0||V===11)&&Wd(V,O*L)!==ge||X>=0&&(M?M[O]:0)!==Z)break;xe!==ge&&!Pf(O*L,s)&&(xe=ge),O++}if(X<0){const C=X!==S;$a=!0,H<0&&(H=w);const $=C&&a&&!N.length&&hs.get(w);if($&&$.end===O&&!aa.has(X)&&Rp($.m,2)){S=X,k=!1,w=O;continue}if(P||(P=!0,yx(H,e)),X!==S&&(k=ww(w,O,e,R,t,r,i,G,M),S=X,k&&N.length===0&&Su>=0&&aa.has(X)&&(Mu.add(Su),F.set(X,{bt:dt,map:Float32Array.from(Ct),uvc:Float32Array.from(_t)}))),k){N.length===0&&pg(w,O,Of,cn,C);const oe=V===6&&c[w*L+23]>0,_e=(Te,T,D)=>{if(D&&kr&&kr.u.u_through){const ne=mi,U=kr.u.u_through;for(let te=0;te<T;te++){const fe=Te+te;mi=2,n.uniform1f(U,2),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Ei(fe,1),mi=ne,n.uniform1f(U,ne),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),Ei(fe,1)}return}Ei(Te,T)};if(V===6&&!oe){let Te=w;for(;Te<O;){const T=ou(Te*L);let D=Te+1;for(;D<O&&ou(D*L)===T;)D++;Ql(No(T,Dl[T],y)),_e(Te,D-Te,mi>.5),Te=D}}else{const Te=V===6?6:Uo(V)?V:Zr;Ql(Te),_e(w,oe?1:O-w,(V===6||V===5&&c[w*L+22]<-.5)&&mi>.5)}}w=O;continue}const Y=O;if(re){for(;w<O&&c[w*L+11]===0;)w++;if(w===O)continue;for(;c[(O-1)*L+11]===0;)O--}if(Ge&&z&&N.length===0&&!ie&&V!==17&&(X===0||X>gr||ot.get(X)?.tex)){const C=K||(K=jf(ms(e)));let $=!1;for(let oe=w;oe<O;oe++)if(Jo(C,oe,z)){$=!0;break}if(!$){w=Y;continue}}let se=!1,de=null,Se=null,He=null;if(Z<0){const C=F.get(Z);C&&(de=dt,Se=Float32Array.from(Ct),He=Float32Array.from(_t),dt=C.bt,Ct.set(C.map),_t.set(C.uvc),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,dt||Ae),mt++,se=!0)}const Ue=()=>{se&&(dt=de,Ct.set(Se),_t.set(He),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,dt||Ae),mt++)};re?(st=Ni,St(Ni),n.uniform2f(df,l/s,f/s),n.uniform1f(pf,s),n.uniform1f(mf,f-pu()),n.uniform1i(hf,Y_())):(ue&&pe&&(xe=No(xe,Dl[xe],y)),Ql(pe?xe:Zr));const Ve=ie?null:Ja(X),ut=J===0||X>ul&&X<=ve,be=!Ve||!Ve.tex?null:ut?Ve.tex:$T(ae[J],X,Ve);if(!ie&&X>gr&&!be){X>ve&&(pr=!0),Ue(),w=Y;continue}if(!ie&&X>0&&X<=gr&&!be&&(pr=!0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,be||Ae),!re){let C;if(!ie&&!ut&&X>0&&X<=ul){const $=ae[J]&&ae[J].texs?ae[J].texs.get(X):null;$&&$.gamutP3!==void 0&&(C=$.gamutP3)}Eh(ie?Qe?1:0:Gb(X,Ve,C)),ep(be&&X>0&&X<=gr&&Ve&&Ve.mips?Ve.mips:1)}ie?(n.enable(n.BLEND),n.blendFunc(n.ZERO,n.ONE_MINUS_SRC_ALPHA),Ei(w,O-w),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA)):X===0?Mw(w,O,e):Ei(w,O-w),Ue(),w=Y}Mu.clear(),N.length>0&&($e=_,Ge=m,le[0]=h,le[1]=g,le[2]=b,le[3]=x,n.bindFramebuffer(n.FRAMEBUFFER,$e)),(a||N.length>0)&&n.disable(n.SCISSOR_TEST),Ge=!1}finally{_u=d}}const Me=new Map,ul=8388608,dl=e=>e.kind===1||e.kind===6;function Ls(e){e.inPicture&&!j&&me(e.wid,()=>{qt=an=-1,ct=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Sc(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function mc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!j&&!e.doc.hidden&&me(e.wid,()=>up(e.wid)))}function m0(){for(const e of Me.values())if(e.wid===J&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function WE(e){const t=e.el,r=t.videoWidth,i=t.videoHeight;if(t.readyState<2||!r||!i||t.error||e.doc.hidden||e.videoDenied)return!1;const a=ht();if((a?e.wgpuView:e.tex&&e.context===n&&e.glGen===nn)&&!e.videoDirty)return e.videoValid;try{if(a){if(!s2(e,t))return!1}else{if(!n||n.isContextLost()||r>$i||i>$i||(n.activeTexture(n.TEXTURE1),(!e.tex||e.context!==n||e.glGen!==nn)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=n,e.glGen=nn,e.tex=Lh(),!e.tex)))return!1;n.bindTexture(n.TEXTURE_2D,e.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.gamutP3=n.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return ha++,!0}function Tx(e,t){if(!Me.size)return t();Or=Q.width,Gr=Q.height,Dn=he;const r=ms(e),i=[],a=c;for(const o of Me.values())dl(o)&&o.wid===J&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],f=l*L,s=Me.get(a[f+20]-ul);if(!s||!dl(s)||s.wid!==J||s.clip.style.display==="none")continue;const u=Math.max(0,a[f],a[f+16]),d=Math.max(0,a[f+1],a[f+17]),p=Math.min(Or/he,a[f]+a[f+2],a[f+18]),_=Math.min(Gr/he,a[f+1]+a[f+3],a[f+19]);if(!(p<=u||_<=d))for(const[m,h]of r.tidAt){if(h[0]<=l||r.kind[h[0]]!==5&&r.kind[h[0]]!==6)continue;const g=Pg(r,m,e,he,null);if(!g||p<=g[0]||u>=g[2]||_<=g[1]||d>=g[3])continue;const b=s.videoRect,x=!!s.inPicture;s.sampled=!0,s.videoRect=[u,d,p-u,_-d],s.inPicture=s.videoValid=WE(s),x!==s.inPicture&&(qt=an=-1,s.inPicture||ha++),er&&!ct&&(x!==s.inPicture||s.inPicture&&s.videoDirty)&&(zt.push(s.videoRect),b&&Lr&&zt.push(b)),s.videoDirty=s.doc.hidden,s.inPicture&&i.push(l);break}}for(const o of Me.values())if(!(o.wid!==J||!o.videoRect||o.sampled)){if(o.inPicture&&(qt=an=-1,ha++),o.inPicture&&er&&!ct){const[l,f,s,u]=o.videoRect;zt.push(o.videoRect),Lr&&zt.push([l+Yo/he,f+jo/he,s,u])}o.videoRect=null,o.inPicture=!1}if(!i.length)return t();for(const o of i)r.kind[o]=a[o*L+5]=4;try{return t()}finally{for(const o of i)a[o*L+5]=9,r.f32===a&&(r.kind[o]=9)}}function Rx(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const i=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,j||!Me.has(e)){t.frameGoing=!1;return}const f=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;f!==t.frameStamp&&(t.frameStamp=f,mc(t),HE(e,t)),Kt(e),!j&&!r.paused&&!r.ended&&Me.has(e)?a():t.frameGoing=!1},a=()=>{if(j){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,f)=>i(o,f)):t.frameRaf=requestAnimationFrame(()=>i(o))};r.addEventListener("playing",()=>{!j&&!t.frameGoing&&(t.frameGoing=!0,a())})}function Ax(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const qE=-5,hc=-6;function Mx(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function KE(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?qE:hc}const Ps=(e,t,r)=>!j&&Me.get(e)===t&&t.camGen===r;function h0(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,Mx(t),Ax(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,Ls(e)}function Sx(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&me(e.wid||0,()=>v.viewPlace(e.id,...e.placed))}function _c(e,t,r){h0(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,ma(e,t,-1),Kt(e)}function HE(e,t){const r=t.lumaAsk,i=t.el;if(!r||!t.stream||!Ps(e,t,r.gen)||!(i.readyState>=2))return;const a=i.videoWidth|0,o=i.videoHeight|0;if(a<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==f&&(u.width=f),u.height!==s&&(u.height=s);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(i,0,0,f,s);const p=d.getImageData(0,0,f,s).data,_=new Uint8Array(f*s);for(let m=0,h=0;m<_.length;m++,h+=4)_[m]=77*p[h]+150*p[h+1]+29*p[h+2]>>8;t.luma={data:_,w:f,h:s}}catch{return}t.lumaAsk=null,v.requestFrame()}function Fx(e,t){const r=++t.camGen;h0(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,Sx(t),Kt(e);const i=fi.navigator||(typeof navigator<"u"?navigator:null),a=i?i.mediaDevices:null;if(fi.isSecureContext===!1||!a||typeof a.getUserMedia!="function"){_c(e,t,hc);return}const o=l=>{try{return Promise.resolve(a.getUserMedia(l))}catch(f){return Promise.reject(f)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(Ps(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!Ps(e,t,r)){Mx(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{Ps(e,t,r)&&t.stream===l&&_c(e,t,hc)})}catch{}let f;try{f=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{f=void 0}t.mirrored=f==="user"?!0:f==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,Sx(t),t.el.srcObject=l;const s=()=>{Ps(e,t,r)&&t.stream===l&&_c(e,t,hc)};let u;try{u=t.el.play?.()}catch{s();return}u&&typeof u.catch=="function"&&u.catch(s),Kt(e)},l=>{Ps(e,t,r)&&_c(e,t,KE(l))})}let kx=0,VE=0,Fi=null;function km(){if(!Fi){Fi=Ne.createElement("div"),Fi.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Ne.body.insertBefore(Fi,Ne.body.firstChild);const e=Q||Ne.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return Fi}const YE=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),jE='<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>',Dm=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Dx=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of Me.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Dm(t),v.requestFrame())};window.addEventListener("message",Dx);const _0=e=>`${v.siteName||"mbui"}-preview-${e}`,$E=e=>e.startsWith(_0("")),Lm=(e,t)=>{e.said.push(JSON.stringify(t)),v.requestFrame()},g0=(e,t)=>{e.bridged!==!1&&Lm(e,{said:JSON.stringify(t)})},QE=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},JE=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),ZE=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Lm(e,{gone:t.id})):t.type==="socket"?g0(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?g0(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?g0(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&g0(e,{p:"sendBinary",sid:t.sid,b64:QE(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Lm(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},pl=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},x0=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:_0("nav"),action:t,path:r},e.origin)},Lx=e=>{if(!(typeof e.data?.type!="string"||!$E(e.data.type)))for(const t of Me.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(_0("").length);if(r==="ready"&&!t.port){const{port1:i,port2:a}=new MessageChannel;t.port=i,i.onmessage=o=>ZE(t,o.data),e.source.postMessage({type:_0("port"),streams:!0},t.origin,[a])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},v.requestFrame())}};window.addEventListener("message",Lx);let pa=null,$n=[];const ey=e=>e.kind===3&&e.seen&&e.touch!=="through",Pm=()=>{if(!Q||!Js)return;const e=[...Me.values()].filter(r=>(r.wid||0)===J&&ey(r));Q.style.pointerEvents=e.length?"none":"",e.length&&!pa&&(pa=Ne.createElement("div"),pa.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Ne.body.insertBefore(pa,km()),Js(pa));const t=e.flatMap(r=>r.covers);for(;$n.length>t.length;)$n.pop().remove();t.forEach(([r,i,a,o],l)=>{$n[l]||($n[l]=Ne.createElement("div"),$n[l].style.cssText="position:fixed;z-index:2;touch-action:none",Ne.body.appendChild($n[l]),Js($n[l])),Object.assign($n[l].style,{left:r+"px",top:i+"px",width:a-r+"px",height:o-i+"px"})})},b0=e=>{(e===0||vo(e))&&me(e,Pm)};v.viewSiteNext=e=>{const t=Me.get(e);return t&&t.said&&t.said.length?t.said.shift():""},v.viewSiteBody=(e,t)=>{const r=Me.get(e),i=r&&r.bodies&&r.bodies.get(t);return i&&r.bodies.delete(t),i||new Uint8Array(0)},v.viewSiteHead=(e,t,r,i)=>{const a=Me.get(e);!a||a.kind!==3||pl(a,{id:t,head:{status:r,headers:JSON.parse(i)}})},v.viewSiteChunk=(e,t,r)=>{const i=Me.get(e);if(!i||i.kind!==3)return;const a=new Uint8Array(r);pl(i,{id:t,chunk:a},[a.buffer])},v.viewSiteEnd=(e,t,r)=>{const i=Me.get(e);!i||i.kind!==3||pl(i,r?{id:t,error:r}:{id:t,end:!0})},v.viewSiteState=e=>{const t=Me.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},v.viewSiteLoad=(e,t)=>{const r=Me.get(e);r&&r.kind===3&&x0(r,"go",t)},v.viewTell=(e,t,r)=>{const i=Me.get(e);if(i&&t===5){i.clip.style.zIndex=String(++kx);return}if(i&&i.kind===3){if(t===2)i.touch=r.split(" ")[0],i.el.style.pointerEvents=i.touch==="through"?"none":"auto",b0(i.wid||0);else if(t===4){const a=r?r.split(" ").map(Number):[];i.covers=[];for(let o=0;o+3<a.length;o+=4)i.covers.push(a.slice(o,o+4));b0(i.wid||0)}else if(t===7){const[a,o,l,f,s]=JSON.parse(r);if(o==="open")pl(i,{type:"socket-open",sid:a,protocol:l});else if(o==="text")pl(i,{type:"socket-message",sid:a,text:l});else if(o==="binary"){const u=JE(l);pl(i,{type:"socket-message",sid:a,binary:u},[u.buffer])}else o==="close"&&pl(i,{type:"socket-close",sid:a,code:l,reason:f,failed:s})}return}!i||i.kind!==2||t===1&&(i.scripts.push(r),Dm(i))};const ma=(e,t,r)=>{t.ready||!Me.has(e)||(t.ready=!0,qe(x_,e,r))};v.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==4&&e!==6&&e!==7&&!(e===3&&v.siteFrame))return 0;if(e===7){const s=t.indexOf(`
`),u=s<0?"":t.slice(0,s);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}if(d===null||typeof d!="object"||Array.isArray(d)||!Object.keys(d).every(p=>p==="media_needs_tap")||"media_needs_tap"in d&&typeof d.media_needs_tap!="boolean")return 0;t=t.slice(s+1),e=2}if(e===6&&t!=="front"&&t!=="back")return 0;let r=null;if(e===4){const s=Number(t);if(!Number.isInteger(s)||s<=0||(r=pt.get(s),!r||r.closed||r.layerView))return 0}let i=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),u=t.slice(s+1);let d=null;try{d=/[\u0000-\u001f\u007f]/.test(u)?null:JSON.parse(u)}catch{d=null}const p=d!==null&&typeof d=="object"&&!Array.isArray(d)&&Object.keys(d).every(_=>_==="media_ask"||_==="bridged")&&(!("media_ask"in d)||typeof d.media_ask=="boolean")&&(!("bridged"in d)||typeof d.bridged=="boolean");if(p&&d.bridged===!1&&(i=!1),t=t.slice(0,s),!p||/[\r\u0000]/.test(t))return 0}const a=++VE,o=s=>(Ne||document).createElement(s),l=o("div");l.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===4||e===6?"#000":"#fff");const f={kind:e,clip:l,wid:J,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(YE(f),e===1){const s=o("video");s.playsInline=!0;for(const u of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(u,()=>mc(f));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{f.state=1,f.info[0]=s.duration*1e3,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Kt(a)}),s.addEventListener("loadeddata",()=>{f.info[6]=1,ma(a,f,1),Kt(a)}),s.addEventListener("error",()=>{f.state<0||(f.state=s.error?.code===4||s.error?.code===3?-4:-1,ma(a,f,-1),Kt(a))});for(const u of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(u,()=>Kt(a));s.addEventListener("seeked",()=>{if(f.pendingSeek!==null){const u=f.pendingSeek;f.pendingSeek=null;const d=Math.max(0,u.ms/1e3);u.near&&typeof s.fastSeek=="function"?s.fastSeek(d):s.currentTime=d}Kt(a)}),Rx(a,f,s),f.el=s,f.type=t,f.scrubbing=!1,f.pendingSeek=null,f.ask=u=>{const d={id:++f.nextRead,offset:u,length:4194304};f.reads.push(d),f.waiting.set(d.id,d),f.ready||qe(x_,a,0),v.requestFrame()},f.ask(0)}else if(e===4){const s=o("canvas");s.style.cssText="position:absolute;pointer-events:none",f.el=s,f.streamId=r.id,f.state=1,f.info[6]=1,f.ctx2d=null,f.pointerEl=null,f.pointerUrl=null,f.closed=!1,s.addEventListener("contextrestored",()=>{if(f.closed)return;f.ctx2d=null;const u=pt.get(f.streamId);u&&!u.closed&&u.layerView===f&&u.shown&&Xm(u,f)}),r.layerView=f,r.shown&&Xm(r,f)}else if(e===6){const s=o("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const p of["loadeddata","emptied","resize"])s.addEventListener(p,()=>mc(f));f.id=a,s.addEventListener("error",()=>{f.stream&&Me.get(a)===f&&_c(a,f,hc)});const u=()=>{!f.stream||!s.videoWidth||!s.videoHeight||(f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,Kt(a))};s.addEventListener("loadedmetadata",u),s.addEventListener("resize",u);const d=()=>{!f.stream||s.error||f.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(f.state=1,f.info[3]=s.videoWidth,f.info[4]=s.videoHeight,f.info[6]=1,ma(a,f,1),Kt(a))};s.addEventListener("loadeddata",d),s.addEventListener("playing",d),Rx(a,f,s),f.el=s,f.front=t==="front",f.mirrored=f.front,f.camGen=0,f.stream=null}else if(e===3){const s=o("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const u=new URL(v.siteFrame,location.href);f.origin=u.origin,f.bridged=i,f.nonce=crypto.randomUUID(),f.said=[],f.bodies=new Map,f.covers=[],f.scale=1,f.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},u.searchParams.set("n",f.nonce),u.searchParams.set("path",t),s.src=u.href,s.addEventListener("load",()=>{f.state=1,f.info[6]=1,ma(a,f,1),Kt(a)}),s.addEventListener("error",()=>{f.state=-1,ma(a,f,-1),Kt(a)}),f.el=s}else{const s=o("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{f.state=1,f.info[6]=1,ma(a,f,1),f.there=!0,Dm(f),Kt(a)}),s.addEventListener("error",()=>{f.state=-1,ma(a,f,-1),Kt(a)}),f.said=[],f.scripts=[],f.there=!1,s.srcdoc=jE+t,f.info[5]=new TextEncoder().encode(t).length,f.el=s}return l.appendChild(f.el),l.style.zIndex=String(++kx),f.layer=km(),f.doc=Ne,f.layer.appendChild(l),Me.set(a,f),e===4&&y0(r),e===6&&Fx(a,f),a},v.viewPlace=(e,t,r,i,a,o,l,f,s,u,d=0,p=0,_=0,m=0)=>{const h=Me.get(e);if(!h)return;const g=km();if(h.layer!==g){const R=h.wid||0;if(dl(h)&&Ls(h),h.wid=J,h.layer=g,h.doc!==Ne)if(h.doc=Ne,h.kind===3){h.port&&(h.port.close(),h.port=null);try{const M=new URL(h.el.src,location.href);M.searchParams.set("path",h.at&&h.at.path||"/"),h.el.src=M.href}catch{}}else h.kind===2&&(h.there=!1);g.appendChild(h.clip),R!==J&&b0(R)}dl(h)&&!u&&h.inPicture&&mc(h),Object.assign(h.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,f-o)+"px",height:Math.max(0,s-l)+"px",display:u?"block":"none"});const b=Math.max(0,Math.min(i,a)/2),x=1.5/(he||1),w=R=>{const M=Math.min(Math.abs(R),b);if(!(M>0))return 0;const F=R<0?0:Math.min(Math.max((b-M)/(.25*M),0),1),S=2+.8284271247461903*F,k=Math.min(M*(1+.25*F),b),P=(Math.SQRT2*k*(1-2**(-1/S))*.995-x)/(Math.SQRT2-1);return Math.max(0,Math.min(P,M*(1-1.5*Math.sqrt(x/M))))},y=[d,p,_,m].map(w),E=y.some(R=>R>0);h.kind===6&&h.mirrored&&y.splice(0,4,y[1],y[0],y[3],y[2]);const A=h.scale||1;if(Object.assign(h.el.style,{left:t-o+"px",top:r-l+"px",width:i/A+"px",height:a/A+"px",borderRadius:E?y.map(R=>R/A+"px").join(" "):"",overflow:E?"hidden":""}),(h.kind===3||h.kind===4||h.kind===6)&&(h.placed=[t,r,i,a,o,l,f,s,u,d,p,_,m]),h.kind===4&&y0(pt.get(h.streamId)),h.kind===3&&(h.el.style.transform=A===1?"":`scale(${A})`,h.seen=u&&f>o&&s>l?[o,l,f,s]:null,Pm()),u&&v.log&&v.env("INVAR_DRAW_LOG")==="1"){const R=he||1,M=h.el.getBoundingClientRect(),F=h.clip.getBoundingClientRect(),S=Q||(Ne||document).querySelector("canvas"),k=S?S.getBoundingClientRect():{left:0,top:0},P=I=>I.toFixed(4),H=(fi.getComputedStyle?fi:window).getComputedStyle(h.el),N=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(I=>parseFloat(H[I])||0);v.log(`VIEWAT ${e} ${P((M.left-k.left)*R)} ${P((M.top-k.top)*R)} ${P(M.width*R)} ${P(M.height*R)} ${P((F.left-k.left)*R)} ${P((F.top-k.top)*R)} ${P((F.right-k.left)*R)} ${P((F.bottom-k.top)*R)} ${P(Math.max(...N)*R)} ${N.map(I=>P(I*R)).join(" ")}`)}},v.viewClose=e=>{const t=Pu(Me,ul,e);if(t){if(v0(t),t.kind===1&&(Ax(t),Ls(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===4){t.closed=!0;const r=pt.get(t.streamId);r&&r.layerView===t&&(r.layerView=null),t.pointerEl&&(t.pointerEl.remove(),t.pointerEl=null),t.pointerUrl=null,t.ctx2d=null}t.kind===6&&(t.camGen++,h0(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),b0(t.wid||0)}},v.viewControl=(e,t,r)=>{const i=Me.get(e);if(i&&i.kind===3){t===5?x0(i,"back"):t===6?x0(i,"forward"):t===7?x0(i,"reload"):t===8&&r>0&&r!==i.scale&&(i.scale=r,i.placed&&v.viewPlace(e,...i.placed));return}if(i&&i.kind===6){if(t===30){const o=r>0;o!==i.front&&(i.front=o,Fx(e,i));return}if(t===31){i.luma=null,i.lumaAsk=i.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:i.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!i||i.kind!==1)return;const a=(o,l)=>{const f=Math.max(0,o/1e3);l&&typeof i.el.fastSeek=="function"?i.el.fastSeek(f):i.el.currentTime=f};if(t===1)i.pendingSeek=null,i.el.play().catch(()=>{});else if(t===2)i.pendingSeek=null,i.el.pause();else if(t===9){if(i.scrubbing=r>0,!i.scrubbing&&i.pendingSeek!==null&&!i.el.seeking){const o=i.pendingSeek;i.pendingSeek=null,a(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;i.scrubbing&&i.el.seeking?i.pendingSeek={ms:r,near:o}:(i.pendingSeek=null,a(r,o))}else t===4?i.el.playbackRate=r:t===10?i.el.volume=Math.max(0,Math.min(1,r)):t===21?(v0(i),Px(e,i,Cx(i))):t===22?ty(e,i,r):t===23&&v0(i)};function Px(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const i=t.grabGen,a=t.still?1:-1;queueMicrotask(()=>{!j&&we&&Me.get(e)===t&&t.grabGen===i&&we(Q2,e,a)})}function v0(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function ty(e,t,r){v0(t);const i=t.grabGen,a=l=>{!j&&Me.get(e)===t&&t.grabGen===i&&Px(e,t,l)},o=()=>a(null);try{const l=Ux(t,r);if(!l){o();return}l.toBlob(f=>{f?f.arrayBuffer().then(s=>a(new Uint8Array(s))).catch(o):o()},"image/jpeg",.9)}catch{o()}}v.viewText=(e,t)=>{const r=Me.get(e);if(!r||t!==2||r.grab===void 0)return"";const i=r.grab;return r.grab=void 0,i},v.viewStill=e=>{const t=Me.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return Cx(t)},v.viewLuma=e=>{const t=Me.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Ux(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,i=(r.tagName||"").toUpperCase();if(i!=="VIDEO"&&i!=="CANVAS"||i==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const a=i==="VIDEO"?r.videoWidth|0:r.width|0,o=i==="VIDEO"?r.videoHeight|0:r.height|0;if(a<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(a,o)):1,f=Math.max(1,Math.round(a*l)),s=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=f,u.height=s;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(f,0),d.scale(-1,1)),d.drawImage(r,0,0,f,s),u):null}function Cx(e){try{const t=Ux(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),i=r.indexOf(",");if(i<0)return new Uint8Array(0);const a=atob(r.slice(i+1)),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o}catch{return new Uint8Array(0)}}v.viewInfo=(e,t)=>{const r=Me.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const i=r.el.buffered,a=r.el.currentTime;r.info[8]=0;for(let o=0;o<i.length;o++)i.start(o)<=a+.001&&(r.info[8]=Math.max(r.info[8],i.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let i=0;i<10;i++)t[i]=r.info[i]||0;return r.state};const Um=new Float64Array(10);function Kt(e){const t=Me.get(e);if(!t)return;const r=v.viewInfo(e,Um);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((i,a)=>i===Um[a])||(t.stoodState=r,t.stoodSaid=Array.from(Um),qe(tv,e,0))}v.viewReadNext=(e,t)=>{const r=Me.get(e),i=r&&r.reads.shift();return i?(t[0]=i.offset,t[1]=i.length,i.id):0},v.viewReadAnswer=(e,t,r,i,a)=>{const o=Me.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!a||i===-2)&&o.waiting.delete(t),i===-2){o.state=-1,ma(e,o,-1),Kt(e);return}const f=new Uint8Array(r);if(o.parts.push(f),o.have+=f.length,l.got=(l.got||0)+f.length,o.info[5]=o.have,Kt(e),i>=0&&(o.total=i),!a){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const ot=new Map;let Cm=0;function ry(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),i=r.getUint32(8,!0),a=r.getUint32(12,!0);return i<=0||a<=0||i>16384||a>16384||i*a*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:i,h:a,pixels:new Uint8Array(t.buffer,t.byteOffset+16,i*a*4)}}function Nx(e,t,r,i,a,o,l,f){const s=t*r,u=s*2;for(let d=l;d<f;d++){const p=d*r,_=(d+1)*r,m=Math.floor(p/o),h=Math.floor((_-1)/o),g=d*a*4;for(let b=0;b<a;b++){const x=b*t,w=(b+1)*t,y=Math.floor(x/a),E=Math.floor((w-1)/a),A=y===E?t:(y+1)*a-x,R=y===E?0:w-E*a;let M=0,F=0,S=0,k=0;for(let W=m;W<=h;W++){const z=W*o>p?W*o:p,X=((W+1)*o<_?(W+1)*o:_)-z,V=W*t*4,ie=V+y*4;let pe=e[ie]*A,re=e[ie+1]*A,ue=e[ie+2]*A,ge=e[ie+3]*A;if(y+1<E){let xe=0,Z=0,O=0,Y=0;for(let se=y+1;se<E;se++){const de=V+se*4;xe+=e[de],Z+=e[de+1],O+=e[de+2],Y+=e[de+3]}pe+=xe*a,re+=Z*a,ue+=O*a,ge+=Y*a}if(E>y){const xe=V+E*4;pe+=e[xe]*R,re+=e[xe+1]*R,ue+=e[xe+2]*R,ge+=e[xe+3]*R}M+=pe*X,F+=re*X,S+=ue*X,k+=ge*X}let P=Math.floor((k*2+s)/u);P>255&&(P=255);let H=Math.floor((M*2+s)/u),N=Math.floor((F*2+s)/u),I=Math.floor((S*2+s)/u);H>P&&(H=P),N>P&&(N=P),I>P&&(I=P);const G=g+b*4;i[G]=H,i[G+1]=N,i[G+2]=I,i[G+3]=P}}}function fR(e,t,r,i,a){const o=new Uint8Array(i*a*4);if(i<=t&&a<=r)return Nx(e,t,r,o,i,a,0,a),o;const l=t/i,f=r/a;for(let s=0;s<a;s++){const u=(s+.5)*f-.5,d=u<0?0:u>=r?r-1:Math.floor(u),p=d+1<r?d+1:r-1,_=u<0||u>=r-1?0:u-d,m=1-_,h=d*t*4,g=p*t*4,b=s*i*4;for(let x=0;x<i;x++){const w=(x+.5)*l-.5,y=w<0?0:w>=t?t-1:Math.floor(w),E=y+1<t?y+1:t-1,A=w<0||w>=t-1?0:w-y,R=1-A,M=h+y*4,F=h+E*4,S=g+y*4,k=g+E*4,P=R*m,H=A*m,N=R*_,I=A*_;let G=Math.round(e[M+3]*P+e[F+3]*H+e[S+3]*N+e[k+3]*I);G<0?G=0:G>255&&(G=255);const W=b+x*4;for(let z=0;z<3;z++){let K=Math.round(e[M+z]*P+e[F+z]*H+e[S+z]*N+e[k+z]*I);K<0?K=0:K>G&&(K=G),o[W+z]=K}o[W+3]=G}}return o}async function Nm(e,t,r,i,a,o){const l=new Uint8Array(i*a*4),f=262144,s=Math.max(1,Math.ceil(r/a)),u=Math.max(1,t*s);if(u<=f){const h=Math.max(1,Math.min(a,Math.floor(f/u)));for(let g=0;g<a;g+=h){if(await new Promise(b=>setTimeout(b,0)),!o())return null;Nx(e,t,r,l,i,a,g,Math.min(a,g+h))}return l}const d=t*r,p=d*2,_=Math.max(1,Math.floor(f/Math.max(1,t))),m=new Float64Array(i*4);for(let h=0;h<a;h++){const g=h*r,b=(h+1)*r,x=Math.floor(g/a),w=Math.floor((b-1)/a);m.fill(0);for(let E=x;E<=w;E+=_){if(await new Promise(R=>setTimeout(R,0)),!o())return null;const A=Math.min(w,E+_-1);for(let R=E;R<=A;R++){const M=R*a>g?R*a:g,S=((R+1)*a<b?(R+1)*a:b)-M,k=R*t*4;for(let P=0;P<i;P++){const H=P*t,N=(P+1)*t,I=Math.floor(H/i),G=Math.floor((N-1)/i),W=I===G?t:(I+1)*i-H,z=I===G?0:N-G*i,K=k+I*4;let X=e[K]*W,V=e[K+1]*W,ie=e[K+2]*W,pe=e[K+3]*W;if(I+1<G){let ue=0,ge=0,xe=0,Z=0;for(let O=I+1;O<G;O++){const Y=k+O*4;ue+=e[Y],ge+=e[Y+1],xe+=e[Y+2],Z+=e[Y+3]}X+=ue*i,V+=ge*i,ie+=xe*i,pe+=Z*i}if(G>I){const ue=k+G*4;X+=e[ue]*z,V+=e[ue+1]*z,ie+=e[ue+2]*z,pe+=e[ue+3]*z}const re=P*4;m[re]+=X*S,m[re+1]+=V*S,m[re+2]+=ie*S,m[re+3]+=pe*S}}}const y=h*i*4;for(let E=0;E<i;E++){const A=E*4;let R=Math.floor((m[A+3]*2+d)/p);R>255&&(R=255);let M=Math.floor((m[A]*2+d)/p),F=Math.floor((m[A+1]*2+d)/p),S=Math.floor((m[A+2]*2+d)/p);M>R&&(M=R),F>R&&(F=R),S>R&&(S=R);const k=y+E*4;l[k]=M,l[k+1]=F,l[k+2]=S,l[k+3]=R}}return l}function gc(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Tt(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;let r=!1;for(let i=0;i<8;i++){const a=e.getError();if(typeof a!="number"||a===t)break;a===1285&&(r=!0)}return r}function xc(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const ny=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function iy(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return ny.some(r=>r.test(t))}async function ay(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),i=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(i){const o=parseFloat(i[3]),l=parseFloat(i[4]);if(o>0&&l>0)return[o,l]}const a=t>0?Math.min(t,300):300;return[a,a]}async function Ix(e,t){const r=await iy(e),i=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,a=URL.createObjectURL(i);try{const o=new Image;if(o.decoding="async",await new Promise((m,h)=>{o.onload=m,o.onerror=()=>h(new Error("image did not load")),o.src=a}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,f=o.naturalHeight||o.height||0;if(!(l>0&&f>0)){if(!r)throw new Error("image has no size");[l,f]=await ay(i,t)}const s=t>0?Math.min(1,t/Math.max(l,f)):1,u=Math.max(1,Math.round(l*s)),d=Math.max(1,Math.round(f*s)),p=document.createElement("canvas");return p.width=u,p.height=d,p.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(p),ow:Math.round(l),oh:Math.round(f),blob:i}}finally{URL.revokeObjectURL(a)}}async function w0(e,t,r){const i=ot.get(e),a=ArrayBuffer.isView(t);if(a){const o=ry(t);if(o!==null){const l=i.gen=(i.gen||0)+1,f=()=>ot.get(e)===i&&i.gen===l;if(await Promise.resolve(),!f())return;if(!o.ok){i.state=-1,qe(rt,e,-1),v.requestFrame();return}i.bytes=t,i.blob=null,i.maxPx=r,i.lostRecoverable=!1;try{if(ee==="pending"&&(await v.ready,!f()||j))return;if(ee==="none"){i.state=-1,qe(rt,e,-1),v.requestFrame();return}if(ee==="webgpu"){if(!ht()){i.state=0,i.lostRecoverable=!0;return}const g=Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||4096,b=r>0?Math.min(r,g):g;let x=o.w,w=o.h,y=o.pixels;if(Math.max(x,w)>b){const R=b/Math.max(x,w);if(x=Math.max(1,Math.min(b,Math.round(o.w*R))),w=Math.max(1,Math.min(b,Math.round(o.h*R))),y=await Nm(o.pixels,o.w,o.h,x,w,f),y===null||!f())return;if(!ht()){i.state=0,i.lostRecoverable=!0;return}}const E=y!==o.pixels;if(E){const R=Sh(i,y.byteLength);if(R==="fallback")return;if(R==="fail"){i.state=-1,qe(rt,e,-1),v.requestFrame();return}}const A=l2(x,w,y);if(A?Object.assign(i,{state:1,tex:null,wgpuTex:A.tex,wgpuView:A.view,w:x,h:w,ow:o.w,oh:o.h,mips:A.mips,gamutP3:0,cpuPixels:y,cpuPixelsOwned:E,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(E&&($t=Math.max(0,$t-y.byteLength)),i.state=-1),!f())return;qe(rt,e,i.state),v.requestFrame();return}let s=Rn();if(!s||s.isContextLost&&s.isContextLost()){i.state=-1,i.lostRecoverable=!0,qe(rt,e,-1),v.requestFrame();return}const u=gc(s),d=r>0?Math.min(r,u):u;let p=o.w,_=o.h,m=o.pixels;if(Math.max(p,_)>d){const g=d/Math.max(p,_);if(p=Math.max(1,Math.min(d,Math.round(o.w*g))),_=Math.max(1,Math.min(d,Math.round(o.h*g))),m=await Nm(o.pixels,o.w,o.h,p,_,f),m===null||!f())return;if(s=Rn(),!s||s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}}Tt(s);const h=s.createTexture();if(h){if(s.bindTexture(s.TEXTURE_2D,h),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,p,_,0,s.RGBA,s.UNSIGNED_BYTE,m),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),!!(s.isContextLost&&s.isContextLost())){s.deleteTexture(h),i.state=0,i.lostRecoverable=!0;return}xc(s)?(s.deleteTexture(h),i.state=-1):(Object.assign(i,{state:1,tex:h,w:p,h:_,ow:o.w,oh:o.h,mips:Go(p,_),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),wo(e))}else{if(s.isContextLost&&s.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}}catch{if(!f())return;const u=Rn();if(!u||u.isContextLost&&u.isContextLost()){i.state=0,i.lostRecoverable=!0;return}i.state=-1}if(!f())return;qe(rt,e,i.state),v.requestFrame();return}}try{const o=a?new Blob([t]):t;let l,f,s,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:f,oh:s,blob:u}=await Ix(o,r));else{let _=null;try{_=await createImageBitmap(o)}catch{_=null}if(_){l=_,f=l.width,s=l.height;const m=Math.max(f,s),h=m<=4096&&r>0&&m<=r*2?1:r>0?Math.min(1,r/m):1;if(h<1){const g=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(f*h)),resizeHeight:Math.max(1,Math.round(s*h)),resizeQuality:"high"});l.close(),l=g}}else({bmp:l,ow:f,oh:s,blob:u}=await Ix(o,r))}if(!ot.has(e)||ee==="pending"&&(await v.ready,!ot.has(e)||j))return l.close();if(ee==="none"){l.close(),i.state=-1,qe(rt,e,-1),v.requestFrame();return}if(ee==="webgpu"){if(!ht()){l.close(),i.state=0,i.lostRecoverable=!0;return}const _=l.width*l.height*4;i.blob=u,i.maxPx=r;const m=Sh(i,_);if(m==="fallback"){l.close();return}if(m==="fail"){l.close(),i.state=-1,qe(rt,e,-1),v.requestFrame();return}const h=OT(l),g=h?NT(l):null;l.close(),!h||!g?($t=Math.max(0,$t-_),h&&h.tex&&Sc(h.tex),i.state=-1):Object.assign(i,{state:1,tex:null,wgpuTex:h.tex,wgpuView:h.view,w:h.w,h:h.h,ow:f,oh:s,mips:h.mips,gamutP3:h.gamutP3?1:0,cpuPixels:g,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),qe(rt,e,i.state),v.requestFrame();return}const d=Rn(),p=d.createTexture();d.bindTexture(d.TEXTURE_2D,p),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(i,{state:1,tex:p,w:l.width,h:l.height,ow:f,oh:s,mips:Go(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),wo(e),l.close()}catch{if(!ot.has(e))return;i.state=-1}qe(rt,e,i.state),v.requestFrame()}v.imageLoad=(e,t)=>{const r=++Cm;return ot.set(r,{state:0}),fetch(e).then(i=>i.ok?i.blob():Promise.reject(i.status)).then(i=>w0(r,i,t)).catch(()=>{const i=ot.get(r);!i||i.state!==0||(i.state=-1,qe(rt,r,-1),v.requestFrame())}),r},v.imageLoadBytes=(e,t)=>{const r=++Cm;return ot.set(r,{state:0}),w0(r,e,t),r},v.imageInfo=(e,t)=>{const r=ot.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},v.imagePixels=(e,t)=>{const r=ot.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const f=r.w*r.h*4;if(r.cpuPixels.length<f)return 0;for(let s=0;s<f;s++)t[s]=r.cpuPixels[s];return 1}if(!r.tex)return 0;const i=Rn();if(!i)return 0;const a=i.getParameter(i.FRAMEBUFFER_BINDING),o=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,r.tex,0);let l=i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE;if(l){const f=new Uint8Array(r.w*r.h*4);i.readPixels(0,0,r.w,r.h,i.RGBA,i.UNSIGNED_BYTE,f);for(let s=0;s<f.length;s++)t[s]=f[s]}return i.bindFramebuffer(i.FRAMEBUFFER,a),i.deleteFramebuffer(o),l?1:0},v.imageFree=e=>{const t=Pu(ot,0,e);if(t&&(t.wgpuTex&&(Sc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&($t=Math.max(0,$t-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=Rn();r&&r.deleteTexture(t.tex)}Hl.delete(rt+":"+e)};const Im=4096,Us=new Map;let oy=0;v.pdfProvider=null;function Bx(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),f=ot.get(l.id);if(f&&f.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=Rn(),i=ht()?Ee.device.limits&&Ee.device.limits.maxTextureDimension2D||Im:r?gc(r):Im,a=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(a,i,Im));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const f=ot.get(t.id);if(!f||f.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}if(ee==="pending"){await v.ready;const m=ot.get(t.id);if(!m||m!==f||m.gen!==t.gen||e.closed||j)return}if(ee==="none"){f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}if(ee==="webgpu"){if(!ht()){f.state=0,f.lostRecoverable=!0;return}const m=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),h=Sh(f,m.byteLength);if(h==="fallback")return;if(h==="fail"){f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}const g=l2(l.w,l.h,m);if(!g){$t=Math.max(0,$t-m.byteLength),f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}const b=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),x=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:null,wgpuTex:g.tex,wgpuView:g.view,w:l.w,h:l.h,ow:b,oh:x,mips:g.mips,gamutP3:0,cpuPixels:m,cpuPixelsOwned:!0,lostRecoverable:!1}),qe(rt,t.id,1),v.requestFrame();return}const s=Rn();if(!s||s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}Tt(s);const u=s.createTexture();if(!u){if(s.isContextLost&&s.isContextLost()){f.state=0,f.lostRecoverable=!0;return}f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(s.bindTexture(s.TEXTURE_2D,u),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,l.w,l.h,0,s.RGBA,s.UNSIGNED_BYTE,d),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.generateMipmap(s.TEXTURE_2D),s.isContextLost&&s.isContextLost()){s.deleteTexture(u),f.state=0,f.lostRecoverable=!0;return}if(xc(s)){s.deleteTexture(u),f.state=-1,qe(rt,t.id,-1),v.requestFrame();return}const p=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),_=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(f,{state:1,tex:u,w:l.w,h:l.h,ow:p,oh:_,mips:Go(l.w,l.h),gamutP3:0,lostRecoverable:!1}),wo(t.id),qe(rt,t.id,1),v.requestFrame()},()=>{const l=ot.get(t.id);!l||l.gen!==t.gen||(l.state=-1,qe(rt,t.id,-1),v.requestFrame())}).finally(()=>{e.active=!1,Bx(e)})}function Bm(e,t){const r=Us.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,qe(rt,e,-1),v.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),Bx(r)}v.pdfOpen=e=>{const t=v.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++oy,i=typeof AbortController=="function"?new AbortController:null,a={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:i,queue:[],active:!1};return Us.set(r,a),Promise.resolve().then(()=>t.open(e,i?{signal:i.signal}:void 0)).then(o=>{if(a.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){a.state=-1,a.pages=-1,qe(tu,r,-1),v.requestFrame();return}a.handle=o.handle!==void 0?o.handle:r,a.pages=o.pages,a.sizes=o.sizes,a.state=1,qe(tu,r,1),v.requestFrame()},()=>{a.closed||(a.state=-1,a.pages=-1,qe(tu,r,-1),v.requestFrame())}),r},v.pdfPages=e=>{const t=Us.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},v.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const i=Us.get(e);!i||i.closed||i.state!==1||t<0||t>=i.pages||(r[0]=i.sizes[t*2]||0,r[1]=i.sizes[t*2+1]||0)},v.pdfPageLoad=(e,t,r)=>{const i=++Cm,a={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return ot.set(i,a),Bm(i,a),i},v.pdfClose=e=>{const t=Us.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const i of r){const a=ot.get(i.id);a&&a.gen===i.gen&&(a.state=-1,qe(rt,i.id,-1))}if(Us.delete(e),Hl.delete(tu+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const gr=4194304,ly=5e3,sy=2e3,fy=.95,cy=60,uy=.04,dy=500,py=200,my=10,hy=180,pt=new Map;let _y=0,ha=0;const gy=1500;let E0=!1;const Ox=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(E0=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,i=null;const a=()=>{r||(r=!0,i!==null&&(typeof clearTimeout=="function"&&clearTimeout(i),i=null),t())};typeof setTimeout=="function"&&(i=setTimeout(()=>{i=null,a()},gy));try{e.then(o=>{E0=!!(o&&o.supported),a()},()=>{a()})}catch{a()}})})();v.h264Here=()=>E0?1:0,v.streamLayers=()=>2;const En=e=>String(e),Gx=3;function Qn(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),e.layerView&&!e.layerView.closed&&we?e.streamedPending||(e.streamedPending=!0,queueMicrotask(()=>{e.streamedPending=!1,!j&&!e.closed&&we&&we(ev,e.id,0)})):v.requestFrame()}}function xy(e,t,r){const i=r-t/1e3;let a=r-e.lastArrivalMs>=py;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(i-o.offset)>dy&&(e.samples=[],e.lows=[],e.holdMs=0,a=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,f={time:r,offset:i,late:0};for(e.samples.push(f);e.lows.length&&e.lows[e.lows.length-1].offset>=i;)e.lows.pop();for(e.lows.push(f);e.samples[0].time<r-ly;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const s=e.lows[0].offset;f.late=i-s;const u=[];for(let p=e.samples.length-1;p>=0&&e.samples[p].time>=r-sy;p--)u.push(e.samples[p].late);u.sort((p,_)=>p-_);const d=Math.min(cy,u[Math.floor(fy*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*uy),e.lastArrivalMs=r,{base:s,immediate:a}}function Om(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function by(e,t){let r=0;for(;r<e.paced.length&&Om(e,e.paced[r],t);)r++;return r}function Xx(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function vy(e,t,r,i,a){return e<=2?"idle":e>my||a>hy?"overrun":e-t<=2?"idle":r<500||i<250?"backlog":"catchUp"}function zx(e,t,r=0){let i=by(e,t);const a=vy(i,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(a==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),a!=="backlog"){do{const o=e.paced.shift();o.frame.close(),i--;const l=Xx(o,t);Qn(e,l>0?`d ${En(o.ts)} ${l}`:`d ${En(o.ts)}`)}while(a==="overrun"&&i>2);i<=2&&(e.backlogSince=null),a==="catchUp"&&(e.lastCatchUp=t)}}function Wx(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const i=Xx(t,r);Qn(e,i>0?`f ${En(t.ts)} ${t.w} ${t.h} ${i}`:`f ${En(t.ts)} ${t.w} ${t.h}`)}function qx(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>wy(e)))}function wy(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();zx(e,t,1);let r=!1;e.paced.length&&Om(e,e.paced[0],t)&&(Wx(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&qx(e)}function Ey(e,t){const r=performance.now(),i=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),zx(e,r),i&&e.paced.length&&Om(e,e.paced[0],r)&&Wx(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&qx(e)}function yy(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Gm(e){const t=e.decodedSinceStart>0;if(bc(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=Gx){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}Qn(e,"b")}function Kx(e){if(bc(e),!e.config||e.closed||!E0||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:i=>{if(t!==e.gen||e.closed)return i.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const a=i.timestamp;for(;e.inside.length&&e.inside[0]<=a;)e.inside.shift();const o=e.arrivals.get(a);o&&e.arrivals.delete(a);for(const f of e.arrivals.keys())if(f<a)e.arrivals.delete(f);else break;const l=performance.now();Ey(e,{ts:a,frame:i,w:i.displayWidth,h:i.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-a/1e3,immediate:o?o.immediate:!1})},error:i=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",i),Gm(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(i){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",i),e.failStreak++,e.failStreak>=Gx&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function bc(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&Qn(e,"d "+En(t)),e.inside=[],yy(e),e.needKey=!0}v.streamOpen=()=>{const e=++_y;return pt.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,streamedPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,shownGen:0,uploadedGen:0,layerView:null,closed:!1,pointerUrl:null,pointerW:0,pointerH:0,pointerHx:0,pointerHy:0,pointerX:0,pointerY:0,pointerShown:!1,jpegs:Promise.resolve()}),e},v.streamH264=(e,t,r,i)=>{const a=pt.get(e);if(!a)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let f="";for(let d=0;d<o.length;d++)f+=l(o[d]);const s=o.length>=4&&o[0]===1?`${r}x${i}:${f}`:null,u=s!==a.configKey;a.configKey=s,a.config=s?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:i,optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?bc(a):Kx(a)},v.streamFrame=(e,t,r,i)=>{const a=pt.get(e);if(!a)return;if(a.decoder&&a.decoder.state==="closed"&&Gm(a),!a.decoder&&(!r||!a.config||a.configBad||!Kx(a))||a.needKey&&!r)return Qn(a,"d "+En(i));a.needKey=!1;const o=performance.now(),l=xy(a,i,o);a.arrivals.set(i,{arrived:o,base:l.base,immediate:l.immediate});try{a.inside.push(i),a.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:i,data:new Uint8Array(t)}))}catch{a.inside=a.inside.filter(s=>s!==i),a.arrivals.delete(i),Qn(a,"d "+En(i)),Gm(a);return}a.inside.length>=2&&Qn(a,"d "+En(a.inside.shift()))},v.streamFlush=(e,t)=>{const r=pt.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||bc(r))},v.streamJpeg=(e,t,r)=>{const i=pt.get(e);if(!i)return;const a=new Blob([new Uint8Array(t)],{type:"image/jpeg"});i.jpegs=i.jpegs.then(()=>createImageBitmap(a).then(o=>{if(i.closed)return o.close();i.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),Qn(i,`f ${En(r)} ${o.width} ${o.height}`)},()=>Qn(i,"d "+En(r))))},v.streamNext=e=>{const t=pt.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function Xm(e,t){if(!e||!e.shown||!t||t.closed||!t.el)return!1;const r=e.shown,i=(r.displayWidth||r.codedWidth||r.videoWidth||r.width||0)|0,a=(r.displayHeight||r.codedHeight||r.videoHeight||r.height||0)|0;if(!(i>0&&a>0))return!1;let o=!1;if(t.el.width!==i&&(t.el.width=i,o=!0),t.el.height!==a&&(t.el.height=a,o=!0),t.ctx2d)o&&(t.ctx2d.globalCompositeOperation="copy");else try{t.ctx2d=t.el.getContext("2d"),t.ctx2d&&(t.ctx2d.globalCompositeOperation="copy")}catch{t.ctx2d=null}if(!t.ctx2d)return!1;if(typeof t.ctx2d.isContextLost=="function"&&t.ctx2d.isContextLost())return t.ctx2d=null,!1;try{return t.ctx2d.drawImage(r,0,0,i,a),t.info[3]=i,t.info[4]=a,!0}catch{return!1}}function vc(e){return!!(e.layerView&&!e.layerView.closed&&e.layerView.clip&&e.layerView.clip.style.display!=="none")}function ml(e){if(!e.shown)return;if(ee==="webgpu"){ht()&&s2(e)&&(e.uploadedGen=e.shownGen);return}const t=Rn();!t||t.isContextLost()||(t.activeTexture(t.TEXTURE1),e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown),e.gamutP3=t.unpackColorSpace==="display-p3"?1:0,e.uploadedGen=e.shownGen)}function zm(e){if(!(!e||!e.pointerUrl)){if(typeof URL<"u"&&typeof URL.revokeObjectURL=="function")try{URL.revokeObjectURL(e.pointerUrl)}catch{}e.pointerUrl=null}}function y0(e){if(!e||e.closed)return;const t=e.layerView&&!e.layerView.closed?e.layerView:null;if(!t||!t.clip)return;if(!e.pointerUrl||!(e.pointerW>0&&e.pointerH>0)){t.pointerEl&&(t.pointerEl.style.display="none",t.pointerUrl&&(t.pointerEl.src="",t.pointerUrl=null));return}if(!t.pointerEl){const s=(t.doc||Ne||document).createElement("img");s.alt="",s.draggable=!1,s.style.cssText="position:absolute;pointer-events:none;user-select:none;max-width:none;max-height:none;z-index:1;display:none",t.clip.appendChild(s),t.pointerEl=s}if(t.pointerUrl!==e.pointerUrl&&(t.pointerEl.src=e.pointerUrl,t.pointerUrl=e.pointerUrl),!e.pointerShown||!t.placed||!t.placed[8]){t.pointerEl.style.display="none";return}const[r,i,a,o,l,f]=t.placed;Object.assign(t.pointerEl.style,{left:r-l+e.pointerX*a-e.pointerHx+"px",top:i-f+e.pointerY*o-e.pointerHy+"px",width:e.pointerW+"px",height:e.pointerH+"px",display:"block"})}v.streamPointer=(e,t,r,i,a,o)=>{const l=pt.get(e);if(!l||l.closed)return;zm(l);const f=t&&t.length?new Uint8Array(t):null;f&&Number.isFinite(r)&&Number.isFinite(i)&&r>0&&i>0&&typeof URL<"u"&&typeof URL.createObjectURL=="function"?(l.pointerUrl=URL.createObjectURL(new Blob([f],{type:"image/png"})),l.pointerW=r,l.pointerH=i,l.pointerHx=Number.isFinite(a)?a:0,l.pointerHy=Number.isFinite(o)?o:0):(l.pointerW=0,l.pointerH=0,l.pointerHx=0,l.pointerHy=0),y0(l)},v.streamPointerAt=(e,t,r,i)=>{const a=pt.get(e);if(!a||a.closed)return;const o=Number.isFinite(t)&&Number.isFinite(r);o&&(a.pointerX=t,a.pointerY=r),a.pointerShown=!!i&&o,y0(a)},v.streamPicture=(e,t,r)=>{const i=pt.get(e),a=()=>{if(r&&typeof r.close=="function")try{r.close()}catch{}};if(!i||i.closed||!r)return a(),!1;const o=(r.displayWidth??r.codedWidth??r.width??0)|0,l=(r.displayHeight??r.codedHeight??r.height??0)|0;return o>0&&l>0?(i.decoded.push({ts:t,frame:r,w:o,h:l}),Qn(i,`f ${En(t)} ${o} ${l}`),!0):(a(),!1)},v.streamShow=(e,t)=>{const r=pt.get(e);if(!r)return;const i=r.decoded.findIndex(l=>l.ts===t);if(i<0)return;const a=r.decoded[i];r.decoded=r.decoded.filter(l=>l.ts>t?!0:(l!==a&&l.frame&&typeof l.frame.close=="function"&&l.frame.close(),!1)),r.shown&&typeof r.shown.close=="function"&&r.shown.close(),r.shown=a.frame,r.shownGen=(r.shownGen||0)+1;const o=r.layerView&&!r.layerView.closed?r.layerView:null;o&&(Xm(r,o),o.clip&&o.clip.style.display!=="none")||(ha++,ml(r))},v.streamClose=e=>{const t=Pu(pt,gr,e);if(t){bc(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1,t.streamedPending=!1,t.layerView&&(t.layerView.pointerEl&&(t.layerView.pointerEl.remove(),t.layerView.pointerEl=null),t.layerView.pointerUrl=null,t.layerView.streamId=0,t.layerView=null),zm(t),t.pointerShown=!1;for(const r of t.decoded)r.frame&&typeof r.frame.close=="function"&&r.frame.close();if(t.decoded=[],t.shown&&typeof t.shown.close=="function"&&t.shown.close(),t.shown=null,t.uploadedGen=0,t.wgpuTex&&(Sc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=Rn();r&&r.deleteTexture(t.tex)}ha++}};const Ty=new Intl.Segmenter(void 0,{granularity:"grapheme"}),_a=document.createElement("canvas").getContext("2d"),Wm=16384,Ry=512,Hx=64,Kr=new Map,lo=new Map,Cs=new Map;let xr=0,ki=0;const qm=new Map,Vx=Array.from({length:128},(e,t)=>String.fromCharCode(t)),Di=[];let hl=0,Xe=null;const Yx=2048,Km=8*1024*1024,Ay=2048,My=32,Sy=5,Fy=3,jx=120,ky=.5,$x=120,Dy=150,br=new Map;let Ns=0;const Rt=new Set;let _l=0,gl=0,Qx=0,ga=null;const T0=document.createElement("canvas"),Ly=T0.getContext("2d",{willReadFrequently:!0});T0.width=T0.height=0;let R0="",A0="";const Hm=e=>{e!==R0&&(_a.font=e,R0=e)},Li=new Set,xl=e=>{const t=e>>8&31;return t?Li.has(t)?t:0:e&2?Li.has(3)?3:0:e&4?0:e&16&&Li.has(2)?2:Li.has(1)?1:0},Is=new Map,Py=e=>{const t=Is.get(e)||0;return t>0&&t!==e&&Li.has(t)?`"mbface${t}", `:""},so=(e,t,r)=>{const i=r&2?R2:r&4?T2:y2,a=xl(r),o=a&&r&32?jm(r):null,l=o&&Gy(a,o)?`"mbface${a}${o.suffix}", `:"",f=a&&r&64&&Xy(a)?`"mbface${a}n", `:"",s=a?Py(a):"";return`${r&1?"italic ":""}${t} ${e}px ${a?`${l}${f}"mbface${a}", ${s}${i}`:i}`},xa=new Map,Jn=new Map,Vm=new WeakMap,Ym=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let Uy=1;const fo=(e,t,r)=>{const i=new FontFace(e,t,r);return Vm.set(i,[Uy++,e,t,r,Ym(i)]),i},bl=[{suffix:"t",feats:'"tnum" 1',featsCsv:"tnum=1",kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',featsCsv:"tnum=1,pwid=1",kind:3,faces:new Map,cjk:new Map}],jm=e=>bl[e&64?1:0],$m=e=>{if(!(e&32))return!1;const t=xl(e);return t!==0&&jm(e).faces.get(t)===!0},Cy=(e,t,r)=>{const i=yc(e,t),a=eh(k0(e),r.featsCsv);return a?i.featureSettings=a:delete i.featureSettings,i},Qm=(e,t,r)=>{try{return fo(`mbface${e}${r.suffix}`,t.src,Cy(e,t.weight,r))}catch{return null}},Ny=e=>bl.filter((t,r)=>t.faces.has(e)||r===0&&e<wc),Jx=(e,t,r)=>Promise.all(r.map(i=>{const a=Qm(e,t,i);return a?a.load().then(()=>[i,a],()=>[i,null]):[i,null]})),Zx=(e,t,r,i,a)=>{for(const[o,l]of r)l&&Xs(e,t,o.kind,l,i,a)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},Iy=(e,t,r,i,a)=>{const o=Qm(e,t,r);return o?o.load().then(()=>Xs(e,t,r.kind,o,i,a),()=>!1):Promise.resolve(!1)},By=(e,t,r,i,a)=>{(Ht.get(e)||0)===r&&(i?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(i||a)&&(Gs(e),Hr(),v.requestFrame()))},Oy=(e,t,r)=>{const i=ba.get(e);return(i||[]).map(([a,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let f;try{f=fo(`mbface${e}${t.suffix}`,a,l)}catch{return Promise.resolve(!1)}return f.load().then(()=>(Ht.get(e)||0)!==r||ba.get(e)!==i?!1:(zs.get(e).push(f),document.fonts.add(f),!0),()=>!1)})},M0=(e,t,r)=>{const i=ba.get(e);if(!i)return Promise.resolve([]);const a=t.cjk.get(e);if(a&&a.gen===r&&a.files===i)return a.all;const o=Promise.all(Oy(e,t,r));return t.cjk.set(e,{gen:r,files:i,all:o}),o},Gy=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const i=Ht.get(e)||0,a=co.get(e)||0,o=[...xa.get(e)||[]];return Promise.all([Promise.all(o.map(l=>Iy(e,l,t,i,a))),M0(e,t,i)]).then(([l,f])=>{By(e,t,i,l.some(Boolean),f.some(Boolean))},()=>{}),!1},Xy=e=>{const t=Jn.get(e);if(t!==void 0)return t;Jn.set(e,!1);const r=Ht.get(e)||0,i=co.get(e)||0,a=ba.get(e),o=[...xa.get(e)||[]];let l=!1;const f=o.map(s=>{const u=yc(e,s.weight),d=eh(k0(e),"pwid=1");d?u.featureSettings=d:delete u.featureSettings;const p=fo(`mbface${e}n`,s.src,u);return p.load().then(()=>{Xs(e,s,1,p,r,i)&&(Gs(e),l=!0)},()=>{})});for(const[s,,u]of a||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const p=fo(`mbface${e}n`,s,d);f.push(p.load().then(()=>{(Ht.get(e)||0)===r&&ba.get(e)===a&&(zs.get(e).push(p),document.fonts.add(p),l=!0)},()=>{}))}return Promise.all(f).then(()=>{(Ht.get(e)||0)===r&&(l?(Jn.set(e,!0),Gs(e),Hr(),v.requestFrame()):Jn.get(e)===!1&&(Jn.set(e,!0),Hr(),v.requestFrame()))},()=>{}),!1},zy=(e,t,r)=>{xa.has(e)||xa.set(e,[]);const i={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return xa.get(e).push(i),i};let S0=!1,F0=!1;const wc=7,Hr=()=>{uo(),R0=A0="",Kr.clear(),lo.clear(),Cs.clear(),xr=0,ki++,Xe=null,hl++,F0=!1,S0=!0},Wy=e=>{let t=!1;const r=[];for(const[i,a]of Is)a!==e||i===e||(i<wc?t=!0:r.push(i));return{whole:t,tries:r}},Jm=e=>{const t=e>0&&e<32?Wy(e):{whole:!1,tries:[]};for(const r of t.tries)Os(r),Cs.delete(r);if(t.whole){Hr();return}if(e>=wc&&e<32){uo(),R0=A0="",Kr.clear(),lo.clear(),Cs.delete(e),xr=0,ki++,Xe=null;return}Hr()},qy=65536;function Ky(){di||!S0&&Di.length<=qy||((!S0||F0)&&Hr(),uo(),qm.clear(),Di.length=0,S0=!1)}const Ht=new Map,co=new Map,Zm=new Map,Ec=new Set,vl=new Map,Bs=(e,t,r)=>{for(let i=0;i<e.length;i++)if(e[i][0]===t){e[i][1]=r;return}e.push([t,r])},eb=(e,t)=>{if(t)for(const r of String(t).split(",")){const i=r.indexOf("=");if(i!==4||i+1>=r.length)continue;const a=Number(r.slice(i+1));Number.isInteger(a)&&Bs(e,r.slice(0,4),a)}},tb=e=>e.map(([t,r])=>`"${t}" ${r}`).join(", "),eh=(e,t)=>{const r=e.map(([i,a])=>[i,a]);return eb(r,t),tb(r)},Hy=e=>{const t=(Ht.get(e)||0)+1;return Ht.set(e,t),t},rb=e=>{const t=(co.get(e)||0)+1;return co.set(e,t),t},Os=e=>{if(e<wc)return 0;const t=(Zm.get(e)||0)+1;return Zm.set(e,t),t},Gs=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of xa.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of zs.get(e)||[])t(r)},Vy=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Xs=(e,t,r,i,a,o)=>{if((Ht.get(e)||0)!==a)return!1;const[l,f]=Vy[r],s=t[l];return s&&t[f]>=o?!1:(s&&document.fonts.delete(s),t[l]=i,t[f]=o,document.fonts.add(i),!0)},k0=e=>{const t=[];return vl.has(e)?eb(t,vl.get(e)):(e===1||e===2)&&(Bs(t,"cv11",1),Bs(t,"ss01",1)),Ec.has(e)&&(Bs(t,"calt",0),Bs(t,"liga",0),Bs(t,"clig",0)),t},yc=(e,t)=>{const r=tb(k0(e));return{weight:t?String(t):"1 1000",...r?{featureSettings:r}:{}}},th=(e,t,r)=>{const i=Ht.get(e)||0,a=co.get(e)||0;let o;try{o=fo(`mbface${e}`,t,yc(e,r))}catch(p){return(Ht.get(e)||0)===i&&Na("invar:face",{face:e,weight:r,ok:!1,error:p}),Promise.resolve(!1)}let l;const f=new Promise(p=>{l=p}),s=zy(e,t,r);s.settle=(p,_)=>{s.settled||(s.settled=!0,(Ht.get(e)||0)===i?(Na("invar:face",p?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:_}),l(!!p)):l(!1))};const u=Ny(e);for(const p of u)p.faces.has(e)||p.faces.set(e,!1);const d=Promise.all([Jx(e,s,u),...u.map(p=>M0(e,p,i))]);return o.load().then(()=>d).then(([p])=>{if((Ht.get(e)||0)!==i){s.settle(!1);return}if((co.get(e)||0)===a){if(!Xs(e,s,0,o,i,a)){s.settle(!1);return}Zx(e,s,p,i,a),Gs(e),Li.add(e),Os(e),Hr(),v.requestFrame(),s.settle(!0)}},p=>{if((Ht.get(e)||0)!==i){s.settle(!1);return}(co.get(e)||0)===a&&s.settle(!1,p)}),f},rh=e=>e>0&&e<32&&typeof FontFace=="function";v.faceAdd=(e,t,r)=>rh(e)?(th(e,`url(${JSON.stringify(t)})`,r),!0):!1,v.faceAddBytes=(e,t,r)=>rh(e)?(th(e,t,r),!0):!1,v.faceAddAsync=(e,t,r)=>rh(e)?th(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1);const nb=e=>{const t=xa.get(e);if(!t||!t.length||typeof FontFace!="function")return;const r=Ht.get(e)||0,i=rb(e),a=Jn.has(e),o=bl.filter(d=>d.faces.has(e)),l=[...t],f=[],s=[],u=()=>(Ht.get(e)||0)===r&&(co.get(e)||0)===i;for(const d of l){const p=!d.settled;let _;try{_=fo(`mbface${e}`,d.src,yc(e,d.weight))}catch(m){p&&d.settle&&u()&&d.settle(!1,m);continue}if(p){const m=Promise.all([Jx(e,d,o),...o.map(h=>M0(e,h,r))]);_.load().then(()=>m).then(([h])=>{u()&&Xs(e,d,0,_,r,i)&&(Zx(e,d,h,r,i),Li.add(e),Gs(e),Os(e),Hr(),v.requestFrame(),!d.settled&&d.settle&&d.settle(!0))},h=>{u()&&!d.settled&&d.settle&&d.settle(!1,h)})}else s.push(_.load().then(()=>{f.push({entry:d,kind:0,ff:_})},()=>{}))}if(a)for(const d of l){const p=yc(e,d.weight),_=eh(k0(e),"pwid=1");_?p.featureSettings=_:delete p.featureSettings;let m;try{m=fo(`mbface${e}n`,d.src,p)}catch{continue}s.push(m.load().then(()=>{f.push({entry:d,kind:1,ff:m})},()=>{}))}for(const d of o)for(const p of l){if(!p.settled)continue;const _=Qm(e,p,d);_&&s.push(_.load().then(()=>{f.push({entry:p,kind:d.kind,ff:_})},()=>{}))}s.length&&Promise.all(s).then(()=>{if(!u())return;let d=0;const p=new Set;for(const{entry:_,kind:m,ff:h}of f)Xs(e,_,m,h,r,i)&&(d++,p.add(m));if(d){Li.add(e),Gs(e),a&&Jn.get(e)===!1&&Jn.set(e,!0);for(const _ of o)p.has(_.kind)&&_.faces.get(e)!==!0&&_.faces.set(e,!0);Os(e),Hr(),v.requestFrame()}})};v.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;Ec.has(e)!==r&&(r?Ec.add(e):Ec.delete(e),nb(e))},v.faceSetFeatures=(e,t,r)=>{if(!(e>0&&e<32))return;const i=!!t,a=i?String(r||""):"";vl.has(e)===i&&(!i||vl.get(e)===a)||(i?vl.set(e,a):vl.delete(e),nb(e))},v.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(Is.get(e)||0)!==r&&(r?Is.set(e,r):Is.delete(e),Os(e),Jm(e),v.requestFrame())},v.setHostAutospace=()=>{},v.localFontInfo=()=>"";const Yy="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",jy=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],$y={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},Qy=(e,t)=>{const r=[];for(const i of e){for(const a of $y[t])r.push(`local(${JSON.stringify(`${i} ${a}`)})`),r.push(`local(${JSON.stringify(`${i.replace(/ /g,"")}-${a}`)})`);t===400&&r.push(`local(${JSON.stringify(i)})`)}return r.join(", ")},ba=new Map,zs=new Map,ib=e=>{ba.delete(e);for(const t of bl)t.cjk.delete(e);for(const t of zs.get(e)||[])document.fonts.delete(t);zs.delete(e)};v.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const i=Number.isFinite(t)?Math.round(t/100)*100:100,a=Array.isArray(r)&&r.length?r.map(String):jy;ib(e);const o=[];for(let d=100;d<=900;d+=100){const p=Math.min(900,Math.max(100,d+i));o.push([Qy(a,p),d,{weight:String(d),unicodeRange:Yy}])}ba.set(e,o);const l=[];zs.set(e,l);const f=Jn.has(e),s=bl.filter(d=>d.faces.has(e)),u=(d,[p,,_],m)=>{const h=fo(d,p,{..._,...m});return h.load().then(()=>ba.get(e)!==o?!1:(document.fonts.add(h),l.push(h),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...f?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...s.map(d=>M0(e,d,Ht.get(e)||0).then(p=>p.some(Boolean)))]).then(d=>{ba.get(e)!==o||!d.some(p=>p)||(Li.add(e),Hr(),v.requestFrame())}),!0},v.faceClear=e=>{Hy(e),rb(e),Os(e);const t=xa.get(e);if(Ec.delete(e),vl.delete(e),xa.delete(e),t)for(const a of t)!a.settled&&a.settle&&a.settle(!1);ib(e),Jn.delete(e);for(const a of bl)a.faces.delete(e);const r=Is.delete(e);if(!Li.delete(e)){r&&Jm(e);return}const i=[`mbface${e}`,`mbface${e}n`,...bl.map(a=>`mbface${e}${a.suffix}`)];for(const a of[...document.fonts])i.includes(a.family.replace(/"/g,""))&&document.fonts.delete(a);Jm(e)},v.fontMetrics=(e,t,r,i)=>{const a=so(e,t,r);let o=lo.get(a);if(o===void 0){Hm(a);const l=_a.measureText("H"),f=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(f)&&f>0?f:-1],lo.size>256&&lo.clear(),lo.set(a,o)}i[0]=o[0],i[1]=o[1],i[2]=o[2],i[3]=o[0],i[4]=o[1],i[5]=0};const Jy=new Float64Array(6);v.fontCapHeight=(e,t,r)=>{const i=so(e,t,r);let a=lo.get(i);return a===void 0&&(v.fontMetrics(e,t,r,Jy),a=lo.get(i),a===void 0)?-1:a[3]};const ab=(e,t,r)=>{const i=xl(r),a=i>=wc&&Zm.get(i)||0,o=a?e+""+t+""+r+""+a:e+""+t+""+r;let l=qm.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},qm.set(o,l)),l},Ws=(e,t,r,i,a)=>{let o=e.ascii[t];return o<0&&(o=Di.length,Di.push({c:Vx[t],size:r,weight:i,style:a}),e.ascii[t]=o),o},wl=(e,t,r,i,a)=>{let o=e.other.get(t);return o===void 0&&(o=Di.length,Di.push({c:t,size:r,weight:i,style:a}),e.other.set(t,o)),o},Zy=(e,t,r,i)=>{const a=ab(t,r,i);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return Ws(a,o,t,r,i)}return wl(a,e,t,r,i)};v.textKey=Zy;const ob=e=>{let t=Kr.get(e);if(t!==void 0)return Kr.size>64&&(Kr.delete(e),Kr.set(e,t)),t;if(Kr.size>=Ry){const r=Kr.keys().next().value,i=Kr.get(r);Kr.delete(r),xr-=i.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},Kr.set(e,t),t},qs=e=>{if(xr<Wm)return;for(const[r,i]of Kr)if(i!==e&&(Kr.delete(r),xr-=i.count,xr<Wm))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,xr-=t,xr<Wm)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,xr-=e.count,e.count=0)},El=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=_a.measureText(Vx[t]).width,qs(e),e.asciiAdv[t]=r,e.count++,xr++),r},Ks=(e,t)=>{if(t.length===1){const i=t.charCodeAt(0);if(i<128)return El(e,i)}let r=e.charAdv.get(t);return r===void 0&&(r=_a.measureText(t).width,qs(e),e.charAdv.set(t,r),e.count++,xr++),r},eT=(e,t,r,i)=>{const a=i?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=a.get(o);return l===void 0&&(l=_a.measureText(i?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,qs(e),a.set(o,l),e.count++,xr++),l},nh=(e,t,r)=>{const i=r?e.prefixAdvNoLig:e.prefixAdv;let a=i.get(t);return a===void 0&&(a=_a.measureText(t).width,qs(e),i.set(t,a),e.count++,xr++),a},D0=e=>e.length===1&&e>="0"&&e<="9",lb=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const i=El(e,r);i>t&&(t=i)}e.tabW=t}return e.tabW},sb=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},tT=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,fb=e=>e===32||e===9||e===10||e===12288,cb=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let Zn=256,L0=new Uint16Array(Zn),Vr=new Float64Array(Zn),ar=new Float64Array(Zn),P0=new Float64Array(Zn);const ih=e=>{if(!(e<=Zn)){for(;Zn<e;)Zn<<=1;L0=new Uint16Array(Zn),Vr=new Float64Array(Zn),ar=new Float64Array(Zn),P0=new Float64Array(Zn)}},ub=(e,t,r,i,a)=>{ih(r);for(let d=0;d<r;d++){const p=t.charCodeAt(d);L0[d]=p,Vr[d]=El(e,p)}const o=i?t.split("").join("\u200C"):t,l=_a.measureText(o).width;let f=Vr[0];ar[0]=0;for(let d=1;d<r;d++){const p=eT(e,L0[d-1],L0[d],i);f+=p-Vr[d-1],ar[d]=f-Vr[d]}const s=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-f)>s){ar[0]=0;for(let d=1;d<r-1;d++){const p=i?o.slice(0,d*2+1):t.slice(0,d+1);ar[d]=nh(e,p,i)-Vr[d]}ar[r-1]=l-Vr[r-1]}const u=a?new Float64Array(r):P0;for(let d=0;d<r;d++){const _=(d+1<r?ar[d+1]:l)-ar[d];u[d]=_>0?_:0}return u},rT=(e,t,r,i,a)=>{ih(r);for(let s=0;s<r;s++){const u=t.charCodeAt(s);Vr[s]=u<128?El(e,u):Ks(e,t[s])}const o=i?t.split("").join("\u200C"):t;ar[0]=0;let l=Vr[0];for(let s=1;s<r;s++){const u=i?o.slice(0,s*2+1):t.slice(0,s+1);l=nh(e,u,i),ar[s]=l-Vr[s]}const f=a?new Float64Array(r):P0;for(let s=0;s<r;s++){const d=(s+1<r?ar[s+1]:l)-ar[s];f[s]=d>0?d:0}return f};v.glyphInkBBox=(e,t,r,i,a)=>{if(!a||a.length<7)return-1;if(!e.length)return 0;const o=Math.floor(a.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),f=v.shape(e,t,r,i,l);if(f<0||f>o)return-1;for(let s=0;s<f;s++){const u=s*4,d=s*7,p=l[u],_=l[u+1];a[d]=p,a[d+1]=_,a[d+2]=l[u+2];const m=e.slice(p,p+_);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(m)){a.fill(0,d+3,d+7);continue}const h=_a.measureText(m);if(![h.actualBoundingBoxLeft,h.actualBoundingBoxRight,h.actualBoundingBoxAscent,h.actualBoundingBoxDescent].every(Number.isFinite))return-1;a[d+3]=-h.actualBoundingBoxLeft,a[d+4]=-h.actualBoundingBoxAscent,a[d+5]=h.actualBoundingBoxRight,a[d+6]=h.actualBoundingBoxDescent}return f},v.shape=(e,t,r,i,a)=>{const o=e.length;if(o===0)return 0;const l=so(t,r,i);Hm(l);const f=ob(l),s=ab(t,r,i),u=a.length/4,d=(i&8)!==0,p=(i&32)!==0&&!$m(i),_=p?lb(f):0;let m=!0;for(let y=0;y<o;y++)if(!tT(e.charCodeAt(y))){m=!1;break}if(m){const y=d?f.wordAdvNoLig:f.wordAdv;let E=0,A=0;for(;A<o&&E<u;){const R=e.charCodeAt(A);if(fb(R)){let W=0,z=-1;R!==10&&(W=R<128?El(f,R):Ks(f,e[A]),R!==32&&R!==9&&(z=wl(s,e[A],t,r,i)));const K=E*4;a[K]=A,a[K+1]=1,a[K+2]=W,a[K+3]=z,E++,A++;continue}const M=A;let F=R>=33&&R<=126,S=R>=13312&&R<=40959,k=A+1;for(;k<o;){const W=e.charCodeAt(k);if(fb(W))break;const z=W>=13312&&W<=40959;if(S&&z)break;(W<33||W>126)&&(F=!1),S=z,k++}const P=k-M;if(P===1){let W=R<128?El(f,R):Ks(f,e[M]);W<0&&(W=0),p&&R>=48&&R<=57&&(W=_);const z=R<128?Ws(s,R,t,r,i):wl(s,e[M],t,r,i),K=E*4;a[K]=M,a[K+1]=1,a[K+2]=W,a[K+3]=z,E++,A=k;continue}const H=e.slice(M,k),N=P<=Hx;let I=N?y.get(H):void 0;I===void 0&&(I=F?ub(f,H,P,d,N):rT(f,H,P,d,N),N&&(qs(f),y.set(H,I),f.count++,xr++));const G=Math.min(P,u-E);for(let W=0;W<G;W++){const z=e.charCodeAt(M+W);let K=I[W];p&&z>=48&&z<=57&&(K=_);const X=z<128?Ws(s,z,t,r,i):wl(s,e[M+W],t,r,i),V=E*4;a[V]=M+W,a[V+1]=1,a[V+2]=K,a[V+3]=X,E++}A=k}return E}const h=[...Ty.segment(e)],g=y=>/^\s+$/.test(y),b=d?f.wordAdvNoLig:f.wordAdv;let x=0,w=0;for(;w<h.length&&x<u;){const y=h[w],E=y.segment;if(g(E)){let I=0,G=-1;E!==`
`&&(I=Ks(f,E),E!==" "&&E!=="	"&&(G=E.length===1&&E.charCodeAt(0)<128?Ws(s,E.charCodeAt(0),t,r,i):wl(s,E,t,r,i)));const W=x*4;a[W]=y.index,a[W+1]=E.length,a[W+2]=I,a[W+3]=G,x++,w++;continue}const A=w;let R=E.length===1&&E.charCodeAt(0)>=33&&E.charCodeAt(0)<=126,M=sb(E),F=w+1;for(;F<h.length;){const I=h[F].segment;if(g(I))break;const G=sb(I);if(M&&G)break;(I.length!==1||I.charCodeAt(0)<33||I.charCodeAt(0)>126)&&(R=!1),M=G,F++}const S=F-A;if(S===1){let I=Ks(f,E);I<0&&(I=0),p&&D0(E)&&(I=_);const G=E.length===1&&E.charCodeAt(0)<128?Ws(s,E.charCodeAt(0),t,r,i):wl(s,E,t,r,i),W=x*4;a[W]=y.index,a[W+1]=E.length,a[W+2]=I,a[W+3]=G,x++,w=F;continue}const k=e.slice(h[A].index,h[F-1].index+h[F-1].segment.length),P=S<=Hx;let H=P?b.get(k):void 0;if(H===void 0){if(R)H=ub(f,k,S,d,P);else{ih(S);for(let z=0;z<S;z++)Vr[z]=Ks(f,h[A+z].segment);ar[0]=0;let I=Vr[0],G=h[A].segment;for(let z=1;z<S;z++)G=d?G+"\u200C"+h[A+z].segment:e.slice(h[A].index,h[A+z].index+h[A+z].segment.length),I=nh(f,G,d),ar[z]=I-Vr[z];const W=P?new Float64Array(S):P0;for(let z=0;z<S;z++){const X=(z+1<S?ar[z+1]:I)-ar[z];W[z]=X>0?X:0}H=W}P&&(qs(f),b.set(k,H),f.count++,xr++)}const N=Math.min(S,u-x);for(let I=0;I<N;I++){const G=h[A+I],W=G.segment;let z=H[I];p&&D0(W)&&(z=_);const K=W.length===1&&W.charCodeAt(0)<128?Ws(s,W.charCodeAt(0),t,r,i):wl(s,W,t,r,i),X=x*4;a[X]=G.index,a[X+1]=W.length,a[X+2]=z,a[X+3]=K,x++}w=F}return x},v.atlasGeneration=()=>(F0=!0,hl),v.atlasSize=e=>e?0:4096;const db=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function pb(e){if(e.bgen===ki)return;const t=so(e.size,e.weight,e.style);Hm(t);const r=_a.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&D0(e.c)&&!$m(e.style)){const i=ob(t);e.tabShift=(lb(i)-El(i,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=ki}const U0=Object.freeze({empty:!0,bytes:0,scanned:-1});function ah(e,t,r=!1){const i=he,a=t>>>26&7;pb(e);const o=e.tabShift*i+(a<4?db(a):0),l=mb(T0,Ly,e.c,so(e.size*i,e.weight,e.style),i,o,e.bl,e.br,e.ba,e.bd,A0);if(!l)return U0;A0=l.font;const{img:f,x0:s,y0:u}=l;let d=0,p=-1;r?p=cb(e.c)||xl(e.style)>0?oh(f):0:d=hb(e,()=>oh(f));const _=_b(f);if(!_||_.img.width>512||_.img.height>512)return p<0?U0:{empty:!0,bytes:0,scanned:p};const m=_.img.width,h=_.img.height;return{empty:!1,key:t,img:_.img,pw:m,ph:h,color:d,scanned:p,w:m/i,h:h/i,ox:(s+_.dx)/i,oy:(_.dy+u)/i,bytes:m*h*4}}function mb(e,t,r,i,a,o,l,f,s,u,d){const _=Math.floor(-l*a+o)-2,m=Math.ceil(f*a+o)+2,h=Math.ceil(s*a),g=Math.ceil(u*a),b=m-_,x=h+g+4;return b<=4||x<=4||b>514||x>514?null:((b>e.width||x>e.height)&&(e.width=Math.max(e.width,Math.ceil(b/64)*64),e.height=Math.max(e.height,Math.ceil(x/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,b,x),i!==d&&(t.font=i),t.fillText(r,-_+o,2+h),{img:t.getImageData(0,0,b,x),x0:_,y0:-h-2,font:i})}const oh=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function hb(e,t){let r=cb(e.c),i=0,a=0;if(!r&&(i=xl(e.style),i>0)){const l=Cs.get(i)||0,f=e.c.charCodeAt(0);a=f>=48&&f<=57||f>=65&&f<=90||f>=97&&f<=122?1:f>=33&&f<=126?0:2,((l&4)!==0||(l&(a||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(i>0){const l=Cs.get(i)||0;Cs.set(i,l|a|(o?4:0))}return o}function nT(e,t){if(t.empty){Xe=null,e.w=0;return}Xe={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function _b(e){const t=e.width,r=e.height,i=e.data;let a=r,o=-1,l=t,f=-1;for(let m=0;m<r;m++){const h=m*t*4+3;let g=0;for(;g<t&&i[h+g*4]===0;)g++;if(g===t)continue;let b=t-1;for(;i[h+b*4]===0;)b--;a===r&&(a=m),o=m,g<l&&(l=g),b>f&&(f=b)}if(o<0)return null;const s=f-l+1,u=o-a+1,d=s+2,p=u+2;if(d===t&&p===r&&l===1&&a===1)return{img:e,dx:0,dy:0};const _=new ImageData(d,p);if(s<=64&&u>2&&i.byteOffset%4===0){const m=new Uint32Array(i.buffer,i.byteOffset,t*r),h=new Uint32Array(_.data.buffer,_.data.byteOffset,d*p);for(let g=0;g<u;g++){let b=(g+a)*t+l,x=(g+1)*d+1;for(let w=0;w<s;w++)h[x++]=m[b++]}}else for(let m=0;m<u;m++){const h=((m+a)*t+l)*4;_.data.set(i.subarray(h,h+s*4),((m+1)*d+1)*4)}return{img:_,dx:l-1,dy:a-1}}v.glyph=(e,t)=>{const r=e>=0?Di[e&67108863]:void 0;if(!r){if($c){Xe=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}for(let a=0;a<8;a++)t[a]=0;return}let i=null;if(br.size!==0){const a=br.get(e);if(a!==void 0){if(br.delete(e),Ns-=a.r.bytes,a.faces!==null&&(a.faces!==Hs||!sh()))r.bgen=-1;else if(a.e===r&&a.bgen===ki&&a.dpr===he&&a.gen===hl&&(i=a.r,i.scanned>=0)){const o=hb(r,()=>i.scanned);i=i.empty?U0:{...i,color:o,scanned:-1}}}}if(i===null){if($c){Xe=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}Rt.size!==0&&Rt.delete(e),Yr.size!==0&&Yr.delete(e),Oa&&Rt.size===0&&Yr.size===0&&cl(),i=ah(r,e)}nT(r,i),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},v.glyphsAheadAble=()=>!j&&typeof requestIdleCallback=="function",v.glyphsAhead=(e,t)=>{if(v.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&Rt.size<Ay;r++){const i=e[r]|0;(i&-268435456)!==0||!Di[i&67108863]||br.has(i)||Yr.has(i)||Rt.add(i)}I0(),yl(0)}};const gb=(e,t,r,i=null)=>{if(!(r.bytes>Km)){for(;br.size!==0&&(br.size>=Yx||Ns+r.bytes>Km);){const a=br.keys().next().value;Ns-=br.get(a).r.bytes,br.delete(a)}br.set(e,{e:t,r,bgen:ki,dpr:he,gen:hl,faces:i}),Ns+=r.bytes}};function uo(){br.clear(),Ns=0,Rt.clear(),fh(),_l&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(_l),_l=0),gl&&(clearTimeout(gl),gl=0),ga&&(document.removeEventListener("visibilitychange",ga),ga=null),cl()}function iT(){ga||(ga=()=>{document.hidden||(document.removeEventListener("visibilitychange",ga),ga=null,yl(0))},document.addEventListener("visibilitychange",ga))}const xb=e=>{const t=xl(e.style);return t?e.style&32&&jm(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&Jn.get(t)===void 0:!1};function yl(e){if(!(j||_l||gl||ga||Rt.size===0)&&typeof requestIdleCallback=="function"){if(e>0){gl=setTimeout(()=>{gl=0,yl(0)},e);return}_l=requestIdleCallback(xT)}}const aT=e=>{if(j||di||J!==0||e<Qx||gt.size>0||e-gf<$x||ke&&!Zt()||It||Mt)return!0;if(!Ut)return!1;for(let t=0;t<Ze;t++){const r=ae[t];if(!(t===J||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<$x||r.prewarmInFlight&&!Kd(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function oT(e,t,r){const i=new OffscreenCanvas(1,1).getContext("2d"),a=new OffscreenCanvas(1,1),o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#000",o.textBaseline="alphabetic";let l="",f="",s=Promise.resolve();const u=new Map,d=({faces:m,use:h,lang:g})=>{for(const[b,x,w,y]of m)u.set(b,new FontFace(x,w,y));return g&&"lang"in o&&(i.lang=o.lang=g),Promise.all(h.map(b=>u.get(b).load())).then(()=>{self.fonts.clear();for(const b of h)self.fonts.add(u.get(b));for(const b of[...u.keys()])h.includes(b)||u.delete(b);l=f=""})},p=([m,h,g,b,x],w)=>{h!==l&&(i.font=h,l=h);const y=i.measureText(m),E=[y.actualBoundingBoxLeft,y.actualBoundingBoxRight,y.actualBoundingBoxAscent,y.actualBoundingBoxDescent],A=e(a,o,m,g,w,b,...E,f);if(!A)return[[0,0,0,0,-1,...E],null];f=A.font;const R=x?r(A.img):0,M=t(A.img);return!M||M.img.width>512||M.img.height>512?[[0,0,0,0,R,...E],null]:[[M.img.width,M.img.height,A.x0+M.dx,A.y0+M.dy,R,...E],M.img.data]},_=({id:m,sc:h,glyphs:g})=>{const b=[],x=[];let w=0;for(const A of g){const[R,M]=p(A,h);b.push(...R),M&&(x.push(M),w+=M.length)}const y=new Uint8ClampedArray(w);let E=0;for(const A of x)y.set(A,E),E+=A.length;self.postMessage({id:m,meta:b,px:y},[y.buffer])};self.onmessage=({data:m})=>{s=s.then(()=>m.use?d(m):_(m)).catch(()=>self.postMessage({failed:!0}))}}const lT=32,sT=1<<20,fT=e=>4*Math.min(512,Math.ceil(e.size*he*1.25)+4)**2;let vr=null,bb=-1,Hs=[],lh=!1;const sh=()=>{if(di&&lh)return!0;let e=0;for(const t of document.fonts)if(Hs[e++]!==t||Vm.get(t)[4]!==Ym(t))return!1;return e!==Hs.length?!1:(lh=!0,!0)},Tc=new Map,C0=new Map;let cT=1,N0=0;const Yr=new Map,Tl=new Map,uT=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},dT=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},pT={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function vb(e,t){const r=Tc.get(e);Tc.delete(e);for(const{key:i,kind:a,probe:o}of r.list)o?Tl.get(a)===e&&Tl.delete(a):Yr.get(i)===e&&(Yr.delete(i),t&&Rt.add(i))}function fh(e=!1){for(const t of[...Tc.keys()])vb(t,e);Yr.clear()}function ch(e=!1){vr&&vr.terminate(),vr=!1,fh(e),C0.clear(),N0=0}function uh(){vr&&(ch(!j),yl(0),cl())}function mT(){if(vr===!1)return!1;if(vr===null){if(vr=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||v.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const a=`(${oT})(${mb},${_b},${oh})`,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));vr=new Worker(o),URL.revokeObjectURL(o),vr.onerror=l=>{l.preventDefault&&l.preventDefault(),uh()},vr.onmessageerror=uh,vr.onmessage=({data:l})=>hT(l)}catch{return vr=!1,!1}}if(bb===ki&&sh())return!0;const e=[],t=[],r=new Set(Hs),i=[...document.fonts];for(const a of i){const o=Vm.get(a);if(!o||o[4]!==Ym(a))return ch(!0),!1;if(e.push(o[0]),r.has(a))continue;let l=o[2];const f=typeof l=="string"&&/^url\((".*")\)$/.exec(l);f&&(l=`url(${JSON.stringify(new URL(JSON.parse(f[1]),document.baseURI).href)})`),t.push([o[0],o[1],l,o[3]])}return Hs=i,bb=ki,fh(!0),Tl.clear(),vr.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function I0(){if(Rt.size===0||j||J!==0||!mT())return;let e=[],t=[],r=0;const i=()=>{if(e.length===0)return;const l=cT++;Tc.set(l,{gen:ki,under:hl,sc:he,list:e}),C0.set(l,r),N0+=r;for(const{key:f,kind:s,probe:u}of e)u?Tl.set(s,l):Yr.set(f,l);vr.postMessage({id:l,sc:he,glyphs:t}),e=[],t=[],r=0},a=(l,f,s,u)=>{const d=fT(f),p=l>>>26&7;(e.length>=lT||r>0&&r+d>sT)&&i(),r+=d,e.push({key:l,e:f,kind:s,probe:u}),t.push([f.c,so(f.size,f.weight,f.style),so(f.size*he,f.weight,f.style),p<4?db(p):0,xl(f.style)>0])},o=new Set;for(const l of Rt){if(br.size+Yr.size+e.length>=Yx||N0+r>Km)break;const f=Di[l&67108863];if(!f||xb(f)){Rt.delete(l);continue}if(!uT(f.c)||f.style&32&&D0(f.c)&&!$m(f.style))continue;const s=dT(f),u=Tl.get(s);u!==!1&&(u===void 0&&!o.has(s)&&(o.add(s),a(0,{c:pT[s.at(-1)]||f.c,size:f.size,weight:f.weight,style:f.style,bgen:-1},s,!0)),Rt.delete(l),a(l,f,s,!1))}i()}function hT({id:e,meta:t,px:r,failed:i}){if(i){uh();return}if(!vr)return;N0-=C0.get(e),C0.delete(e);const a=Tc.get(e);if(!a){I0(),cl();return}if(a.gen===ki&&a.sc===he&&a.under===hl&&sh()){let o=0;a.list.forEach(({key:l,e:f,kind:s,probe:u},d)=>{const[p,_,m,h,g,...b]=t.slice(d*9,d*9+9),x=p*_*4,w=a.sc,y=o;if(o+=x,!u&&(Yr.get(l)!==e||Tl.get(s)!==!0))return;pb(f);const E=p===0?g<0?U0:{empty:!0,bytes:0,scanned:g}:{empty:!1,key:l,img:new ImageData(r.slice(y,o),p,_),pw:p,ph:_,color:0,scanned:g,w:p/w,h:_/w,ox:m/w,oy:h/w,bytes:x},A=f.bl===b[0]&&f.br===b[1]&&f.ba===b[2]&&f.bd===b[3]&&(!u||_T(ah(f,0,!0),E));if(u||!A){Tl.set(s,A);return}Yr.delete(l),gb(l,f,E,Hs)})}vb(e,!0),I0(),yl(0),cl()}const _T=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,i)=>r===t.img.data[i]);function wb(){const e=Rt.values().next().value;Rt.delete(e);const t=Di[e&67108863];return!t||br.has(e)||xb(t)?!1:(gb(e,t,ah(t,e,!0)),!0)}function gT(e){if(Rt.size===0||j||J!==0||Ut||It||Mt||ke&&!Zt())return;const t=e+zc*ky;for(;Rt.size!==0&&performance.now()<t;)wb();cl()}function xT(e){if(_l=0,j)return;if(typeof document<"u"&&document.hidden){iT();return}const t=performance.now();if(I0(),aT(t)){yl(jx);return}let r=0;for(;r<My&&Rt.size!==0&&performance.now()-t<Sy&&(!e||e.timeRemaining()>=Fy);)wb()&&r++;yl(r===0?jx:0),cl()}v.glyphAheadStats=()=>({entries:br.size,bytes:Ns,queued:Rt.size,idle:_l!==0,timer:gl!==0});const B0=(e,t,r,i,a,o,l,f)=>{if(!t||e.isContextLost()===!0)return!1;Wt.size&&s1(r,i,a,o);const s=Math.floor(i/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const u="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",d=u?e.unpackColorSpace:null;if(u)try{e.unpackColorSpace="srgb"}catch{}f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let p=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,i-s*4096,s,a,o,1,e.RGBA,e.UNSIGNED_BYTE,l)}catch{p=!1}finally{if(f&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u)try{e.unpackColorSpace=d}catch{}}return p},dh=[],ph=()=>{uo(),hl++,F0=!1;const e=dh[J]||(dh[J]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,v.requestFrame())},Eb=()=>{lh=!1;const e=dh[J];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},yb=500;let Tb=-1/0;const bT=()=>_h().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:yr)),Rb=()=>{ph(),v.requestFrame()},mh=()=>{if(!bT())return;const e=performance.now();if(e-Tb<yb){j_();return}Tb=e;let t=!1;for(const[r,i]of _h()){if(!r||r.isContextLost()||(i?i.atlasTex:yr))continue;const a=mu(r,Vt);a&&(i?i.atlasTex=a:yr=a,t=!0)}t&&Rb()};v.glyphPut=(e,t,r)=>{if(!Xe||Xe.key!==e)return!1;mh();const i=Math.floor(r/4096);if(i<0||i>=Vt||t+Xe.pw>4096||r-i*4096+Xe.ph>4096)return Xe=null,!1;if(ee==="webgpu"){const u=ht()?GT(t,r,Xe.img):!1,d=Xe.pw,p=Xe.ph;if(Xe=null,!u)return ph(),!1;const _=Yt[i];return _[0]=Math.min(4096,Math.max(_[0],t+d)),_[1]=Math.min(4096,Math.max(_[1],r-i*4096+p)),!0}const a=!!Xe.color;let o=B0(n,yr,t,r,Xe.pw,Xe.ph,Xe.img,a);if(Ut)for(let u=0;u<Ze;u++){const d=ae[u];u!==J&&d&&!d.closed&&d.gl&&(B0(d.gl,d.atlasTex,t,r,Xe.pw,Xe.ph,Xe.img,a)||(o=!1))}const l=Xe.pw,f=Xe.ph;if(Xe=null,!o)return ph(),!1;const s=Yt[i];return s[0]=Math.min(4096,Math.max(s[0],t+l)),s[1]=Math.min(4096,Math.max(s[1],r-i*4096+f)),!0},v.glyphPicture=(e,t)=>{if(!Xe||Xe.key!==e)return!1;const r=Xe.pw*Xe.ph;if(t.length<r*4)return!1;const i=Xe.img.data;for(let a=0;a<r*4;a+=4){const o=i[a+3];Xe.color?(t[a]=Math.round(i[a]*o/255),t[a+1]=Math.round(i[a+1]*o/255),t[a+2]=Math.round(i[a+2]*o/255)):t[a]=t[a+1]=t[a+2]=o,t[a+3]=o}return!0};let hh=null,Ab=null,Vs=null;v.atlasPut=(e,t,r,i,a)=>{const o=Math.floor(t/4096);if(r<=0||i<=0||e<0||o<0||o>=Vt||e+r>4096||t-o*4096+i>4096)return!1;const l=r*i;if(a.length<l)return!1;if(!Vs||l>Vs.length){let p=Vs?Vs.length:1024;for(;p<l;)p*=2;p>16777216&&(p=16777216),hh=new ArrayBuffer(p*4),Ab=new Uint8Array(hh),Vs=new Uint32Array(hh)}for(let d=0;d<l;d++)Vs[d]=(a[d]&255)*16843009>>>0;const f=Ab.subarray(0,l*4);if(ee==="webgpu"){if(!ht()||!XT(e,t,r,i,f))return!1;const d=Yt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+i)),!0}mh();let s=B0(n,yr,e,t,r,i,f,!1);if(Ut)for(let d=0;d<Ze;d++){const p=ae[d];d!==J&&p&&!p.closed&&p.gl&&!B0(p.gl,p.atlasTex,e,t,r,i,f,!1)&&(s=!1)}if(!s)return!1;const u=Yt[o];return u[0]=Math.min(4096,Math.max(u[0],e+r)),u[1]=Math.min(4096,Math.max(u[1],t-o*4096+i)),!0};const _h=()=>{const e=[[n,null]];if(Ut)for(let t=0;t<Ze;t++){const r=ae[t];t!==J&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};v.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),fd)},v.atlasPagesNow=e=>e?1:Vt,v.atlasPages=(e,t)=>{if(e)return t===1;if(t===Vt)return!0;if(t<1||t>v.atlasPagesMost(!1))return!1;if(ee==="webgpu"){if(!ht()||!zT(t))return!1;for(Vt=t,Yt.length=Math.min(Yt.length,t);Yt.length<t;)Yt.push([0,0]);return!0}t<Vt&&Wt.size&&s1(0,t*4096,4096,(Vt-t)*4096);const r=Math.min(t,Vt),i=[];let a=!0;for(const[l,f]of _h()){if(!l||l.isContextLost())continue;const s=f?f.atlasTex:yr,u=mu(l,t);if(!u){a=!1;break}if(s&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),p=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,p),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let _=0;_<r;_++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,s,0,_),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,_,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(p)}if(i.push([l,f,u,s]),l.getError()!==l.NO_ERROR){a=!1;break}}if(!a){for(const[l,,f]of i)l.deleteTexture(f);return!1}let o=!1;for(const[l,f,s,u]of i)f?f.atlasTex=s:yr=s,u?l.deleteTexture(u):o=!0;for(Vt=t,Yt.length=Math.min(Yt.length,t);Yt.length<t;)Yt.push([0,0]);return o&&Rb(),!0},window.__mbref={};let va=null,ei=null,yn=null;const Mb=e=>"#"+(e&16777215).toString(16).padStart(6,"0");v.refBegin=(e,t,r,i)=>{va=document.createElement("canvas"),va.width=Math.round(e*r),va.height=Math.round(t*r),ei=va.getContext("2d"),ei.fillStyle=Mb(i),ei.fillRect(0,0,va.width,va.height),ei.scale(r,r)},v.refText=(e,t,r,i,a,o,l,f)=>{for(let u=0;u<5;u++)f[u]=0;if(!ei)return;ei.font=so(t,r,i),ei.fillStyle=Mb(l),ei.textBaseline="alphabetic",ei.fillText(e,a,o);const s=ei.measureText(e);f[0]=s.width,f[1]=-s.actualBoundingBoxLeft,f[2]=-s.actualBoundingBoxAscent,f[3]=s.actualBoundingBoxRight,f[4]=s.actualBoundingBoxDescent},v.refEnd=e=>va?(window.__mbref[e]=va.toDataURL("image/png"),va=ei=null,!0):!1,v.refFrame=e=>(yn=e,!0);let Tn=!1,jr=!1,Pi=!1,wa=null,Ys=null;const Sb=new WeakMap;let js=0,O0=0,G0=20,ti=null,$s=null;function vT(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",i=r.lastIndexOf(`
`,t-1)+1,a=r.slice(i,t);if(!a)return 0;try{const o=fi.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if($s||($s=Ne.createElement("canvas")?.getContext?.("2d")||null),$s&&typeof $s.measureText=="function"){$s.font=l;let f=a;if(a.includes("	")){f="";for(const s of a)f+=s==="	"?" ".repeat(8-f.length%8):s}return Math.round($s.measureText(f).width)}}catch{}return e.scrollLeft||0}let Ea="";function Fb(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const Rc=()=>po===4&&Tr?Tr:Je,ya=e=>e!=null&&(e===Je||Tr!=null&&e===Tr);v.setIme=(e,t,r,i,a,o,l,f)=>{Tn=e;const s=Rc(),u=s===Je?Tr:Je;if(e&&jr&&Ne.activeElement===s?ti=[t,r,a]:(ti=null,js=t,O0=r,G0=a,s===Je&&s.style.width&&(s.style.width=""),s.style.left=`${t}px`,s.style.top=`${r}px`,s.style.height=`${a}px`),u&&(u.value&&(u.value=""),Ne.activeElement===u&&(Ac=!0,u.blur(),Ac=!1)),e&&!jr){const d=s.value!==o||s.selectionStart!==l||s.selectionEnd!==f;s.value!==o&&(s.value=o),(s.selectionStart!==l||s.selectionEnd!==f)&&s.setSelectionRange(l,f),d&&typeof s.scrollWidth=="number"&&(l===0&&f===0?(s.scrollTop=0,s.scrollLeft=0):l===o.length&&f===o.length&&(s.scrollTop=s.scrollHeight,s.scrollLeft=s.scrollWidth)),Ea=o}e||(jr=!1,Pi=!1,ti=null,Je&&Je.style&&(Je.style.width=""),Tr&&Tr.value&&(Tr.value="",s===Tr&&(Ea="")),ya(Ne.activeElement)&&Ne.activeElement.blur()),e&&Ne.activeElement!==s&&X0()};const X0=()=>{wa||Rc().focus({preventScroll:!0})},kb={},wT=8,z0=[kb,{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"},kb];let po=0,Ac=!1;v.imeAction=e=>{const t=z0[e]?e:0;if(t===po)return;if(z0[t]===z0[po]){po=t;return}const r=jr;r&&Db(!1);const i=Rc();po=t;const a=Rc(),o=z0[t];for(const l of["inputmode","enterkeyhint","autocorrect"])o[l]?a.setAttribute(l,o[l]):a.removeAttribute(l);i!==a&&(jr=!1,Pi=!1,ti=null,i&&i.style&&(i.style.width=""),i.value="",Ea=""),Ne.activeElement===i&&(jr=!1,Pi=!1,ti=null,i&&i.style&&(i.style.width=""),Ac=!0,i.blur(),Ac=!1),r&&Le.text(1,"",0,0)},v.imeLetGo=()=>{jr&&Db(!0)};function Db(e){const t=Rc(),r=t.cloneNode(!1);r.value="",t===Je&&(r.style.width=""),Sb.get(t)?.abort(),t.parentNode.insertBefore(r,t),t===Je?Je=r:Tr=r,Ys&&Ys(r),jr=!1,Pi=!1,ti=null,Ea="";const i=J;let a=!1,o=!1;if(t.addEventListener("compositionend",()=>{a=!0,o&&me(i,()=>gh(t))},{once:!0}),t.blur(),!a){o=!0,wa=t;return}gh(t),e&&X0()}function gh(e){wa===e&&(wa=null,Tn&&X0()),e.value="",e.remove()}function ET(e,t,r){const i=Math.min(e.length,t.length);let a=t.length-r;if(a>e.length||!e.endsWith(t.slice(r)))for(a=0;a<i&&e[e.length-1-a]===t[t.length-1-a];)a++;let o=0;for(;o<i-a&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,a>0&&(t.charCodeAt(t.length-a)&64512)===56320&&a--,[o,e.length-a,t.slice(o,t.length-a)]}function W0(e){if(!Wi){const t=Q.getBoundingClientRect();vf=t.left,wf=t.top,Wi=!0}return[e.clientX-vf,e.clientY-wf]}function xh(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function bh(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,i=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(i)?e:e+(r-i)}let Qs=-1;function $r(e,t,r,i,a){if(j)return;const[o,l]=W0(t),f=t.timeStamp>0?t.timeStamp:i!==void 0?i:t.timeStamp;Qs=f>0?bh(f,a!==void 0?a:xh(t)):f,Wc&&e>=10&&J===0&&(Qs=r_=Math.max(Qs,r_)),Vc=Math.max(Vc,Qs);try{Le.pointer(e,o,l,r)}finally{Qs=-1}}const Lb=()=>{const e=fi.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let Js=null;function Pb(e=window,t=0){const r=(T,D,ne,U)=>T.addEventListener(D,te=>me(t,()=>ne(te)),U),i=()=>!!Le&&!j&&ee!=="pending"&&ee!=="none"&&(Fo||!Oc()||Pt),a=(T,D,ne,U)=>T.addEventListener(D,te=>me(t,()=>{i()&&ne(te)}),U),o=(T,D)=>D?typeof T=="boolean"?{capture:T,signal:D}:T?{...T,signal:D}:{signal:D}:T,l=T=>T.pointerType==="touch",f=T=>(T.shiftKey?1:0)|(T.ctrlKey?2:0)|(T.altKey?4:0)|(T.metaKey?8:0),s=(T,D=!1)=>{lf=T,Fo&&Le&&(D||T!==ad)&&Le.key(0,T)};let u=null,d=null;r(e,"pointerdown",()=>{u=null,d=null},!0);const p=(T,D=null)=>(v.menuKept=!0,T(),u={kept:v.menuKept,pid:D},u.kept),_=(T,D)=>{const ne=U=>U.button===2||U.button===0&&U.ctrlKey&&Ci()===8&&!l(U)?2:U.button===1?3:0;a(T,"pointerdown",U=>{U.preventDefault(),s(f(U));const te=T===Q?Q:pa||T,fe=U.pointerId|0,ze=ne(U);if(gt.set(fe,{isTouch:l(U),el:te,btn:ze,clientX:U.clientX,clientY:U.clientY,ending:wa}),Tf(),t===0&&Xr.delete(U.pointerId),u={kept:!0,pid:fe},te&&typeof te.setPointerCapture=="function")try{te.setPointerCapture(U.pointerId)}catch{}l(U)?($r(10,U,U.pointerId),Lb()&&s_()):ze===2?p(()=>$r(0,U,2),fe):(U.button===0||U.button===1)&&$r(0,U,ze),Tn&&X0()},o(void 0,D)),a(T,"pointermove",U=>{if(l(U)){if(t===0&&Xr.has(U.pointerId))return;const te=typeof U.getCoalescedEvents=="function"?U.getCoalescedEvents():null;if(te&&te.length>0)for(let fe=0;fe<te.length;fe++)$r(fe+1<te.length?14:11,te[fe],U.pointerId,U.timeStamp,xh(U));else $r(11,U,U.pointerId)}else $r(1,U,0)},o(void 0,D)),Wc&&t===0&&a(T,"pointerrawupdate",U=>{!sr||!l(U)||!gt.has(U.pointerId|0)||(Xr.has(U.pointerId)||Xr.set(U.pointerId,{down:gt.get(U.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),B2(U))},o(void 0,D)),a(T,"pointerup",U=>{const te=U.pointerId|0,fe=gt.get(te);if(gt.delete(te),Tf(),Mi(!0),t===0&&Xr.delete(U.pointerId),d===te){d=null;return}l(U)?($r(12,U,U.pointerId),Lb()&&s_()):U.button===0?$r(2,U,fe&&fe.btn===2?2:0):(U.button===1||U.button===2)&&$r(2,U,ne(U)),fe&&fe.ending&&fe.ending===wa&&gh(wa)},o(void 0,D)),a(T,"touchend",U=>{Tn&&U.cancelable&&U.preventDefault()},o({passive:!1},D)),a(T,"pointercancel",U=>(gt.delete(U.pointerId|0),Tf(),Mi(!0),t===0&&Xr.delete(U.pointerId),l(U)?$r(13,U,U.pointerId):$r(3,U,0)),o(void 0,D)),a(T,"pointerleave",U=>{const te=U.relatedTarget,fe=te===Q||te!=null&&(te===pa||$n.includes(te));U.pointerType==="mouse"&&!fe&&Le.pointer(7,-1,-1,0)},o(void 0,D)),r(T,"auxclick",U=>{U.button===1&&U.preventDefault()},o(void 0,D)),a(T,"wheel",U=>{const te=U.deltaMode===1?16:U.deltaMode===2?Gt:1,[fe,ze]=W0(U),An=(U.shiftKey?1:0)|(U.ctrlKey?18:0)|(U.altKey?4:0)|(U.metaKey?8:0);Ce&&(Ce.wheelUntil=performance.now()+za),Qx=performance.now()+Dy,v.wheelKept=!0,Le.wheel(fe,ze,U.deltaX*te,U.deltaY*te,(U.deltaMode===1?4:0)|An<<4),(!U.ctrlKey||v.wheelKept)&&U.preventDefault()},o({passive:!1},D))};Js=_;const m={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},h={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},g=T=>/^Key[A-Z]$/.test(T)?T.slice(3).toLowerCase():/^Digit[0-9]$/.test(T)?T.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[T]||"",b=new Set(["r","w","t","n","l","q","v"]),x=new Set(["Shift","Control","Alt","Meta","OS"]),w=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),y=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),E=new Map;Ch.set(t,E);const A=new Map,R=T=>{x.has(T.key)&&s(f(T),!0)},M=new Map,F=(T,D)=>b2?.(T,D.location,D.keyCode,D.mods,D.code,D.key),S=T=>({location:T.location|0,keyCode:T.keyCode|0,code:T.code||"",key:T.key||"Unidentified",mods:f(T)|(T.getModifierState?.("CapsLock")?16:0)|(T.getModifierState?.("NumLock")?32:0)}),k=T=>T.isComposing||T.keyCode===229?4:0;let P=null;const H=()=>{if(!P)return;const{k:T,flags:D,timer:ne}=P;P=null,e.clearTimeout(ne),!(!Q0||!Tn)&&(M.set(T.code,T),F(D,T))},N=T=>{if(!Q0||!Tn||!ya(T.target))return;const D=S(T),ne=1|(T.repeat?2:0)|k(T);if(P){if(D.code==="ControlLeft")return;D.code==="AltRight"&&(D.key==="AltGraph"||T.getModifierState?.("AltGraph"))?(e.clearTimeout(P.timer),P=null):H()}if(D.code==="ControlLeft"&&!M.has(D.code)&&/win/i.test(navigator.userAgentData?.platform||navigator.platform||"")){if(T.getModifierState?.("AltGraph"))return;P={k:D,flags:ne,timer:e.setTimeout(()=>me(t,H),50)};return}M.set(D.code||D.key,D),F(ne,D)},I=T=>{H();const D=S(T);if(!M.delete(D.code||D.key)){if(D.code!=="PrintScreen"||!Q0||!Tn||!ya(T.target))return;F(1,D)}if(T.key==="Meta"&&Ci()===8)for(const[ne,U]of[...M].reverse())y.has(U.code)||w.has(U.key)||(M.delete(ne),F(16,{...U,mods:D.mods}));F(k(T),D)},G=()=>{P&&e.clearTimeout(P.timer),P=null,M.size&&(M.clear(),F(8,{location:0,keyCode:0,mods:0,code:"",key:""}))};a(e,"keydown",T=>{if(N(T),(T.key==="Meta"||T.key==="OS")&&Ci()===8){for(const D of E.values())D.meta=!0;for(const D of A.values())D.meta=!0}else if(!w.has(T.key)&&!y.has(T.code)){const D=T.code||T.key;D&&(E.set(D,{meta:!!T.metaKey}),Uh=Uh+1&2147483647)}R(T)},!0),a(e,"keyup",T=>{I(T),R(T)},!0);const W=T=>we?.(rv,0,T?1:0),z=(T,D,ne)=>{D&&T&&A.set(T.code||T.key,{code:D,meta:!!T.metaKey}),Le.key(D,ne)};let K=!0,X=null;const V=(T,D,ne)=>{K=p(()=>z(T,D,ne)),X=u,K&&T.preventDefault()},ie=T=>!!T?.closest?.("#a11y"),pe=T=>!ya(T)&&!ie(T)&&(!!T?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T?.tagName)),re=(T,D)=>{Le.key(T,D),we?.(eu,T,D)},ue=()=>{if(E.clear(),G(),W(!1),A.size){const T=[...A.values()];A.clear();for(const D of T)we?.(eu,D.code,0)}s(0,!0)};a(e,"keyup",T=>{if(T.key==="Meta"||T.key==="OS"){if(Ci()===8)for(const[U,te]of E)te.meta&&E.delete(U)}else{const U=T.code||T.key;U&&E.delete(U)}if(T.code==="Space"&&W(!1),T.isComposing||T.keyCode===229)return;if(T.key==="Meta"||T.key==="OS"){if(Ci()===8){const U=f(T),te=[];for(const[fe,ze]of A)ze.meta&&(A.delete(fe),te.push(ze.code));for(const fe of te)we?.(eu,fe,U)}return}const D=T.code||T.key;if(T.key==="ContextMenu"&&K&&!pe(T.target)&&T.preventDefault(),X&&(T.key==="ContextMenu"||T.key==="F10")){const U=X;X=null,e.setTimeout(()=>me(t,()=>{u===U&&(u=null)}),100)}const ne=A.get(D);ne&&(A.delete(D),we?.(eu,ne.code,f(T)))},!0),r(e,"contextmenu",T=>{if(T.defaultPrevented||pe(T.target))return;const D=u;if(u=null,gt.size>(D&&gt.has(D.pid)?1:0)||(D?D.kept:ie(T.target))){T.preventDefault();return}if(!D)return;const U=D.pid===null?void 0:gt.get(D.pid);if(U){gt.delete(D.pid),Mi(!0),d=D.pid;try{U.el.releasePointerCapture(D.pid)}catch{}$r(3,T,0)}ue()}),r(e,"blur",()=>{u=null,ue()});let ge=0,xe=!1,Z=NaN,O=NaN,Y=null;const se=T=>{const D=T.dataTransfer&&T.dataTransfer.types;return D?typeof D.contains=="function"&&!Array.isArray(D)?D.contains("Files"):Array.from(D).includes("Files"):!1},de=T=>{T.wid=t,v.post("invar.drop",JSON.stringify(T),null)},Se=T=>{xe=!0;const[D,ne]=W0(T);if(D===Z&&ne===O)return;Z=D,O=ne;const U=JSON.stringify({type:"over",x:D,y:ne,wid:t});if(Y&&fr.length>0&&fr[fr.length-1]===Y){Y[1]=U,Y[3]=Zc("invar.drop")+Zc(U);return}const te=fr.length;v.post("invar.drop",U,null),Y=fr.length===te+1?fr[te]:null},He=T=>{const D=xe;ge=0,xe=!1,Z=NaN,O=NaN,Y=null,D&&T&&de({type:"left"})};r(e,"dragenter",T=>{se(T)&&(T.preventDefault(),ge++,Se(T))}),r(e,"dragover",T=>{if(se(T)){if(T.preventDefault(),T.dataTransfer)try{T.dataTransfer.dropEffect="copy"}catch{}Se(T)}}),r(e,"dragleave",T=>{xe&&(ge=Math.max(0,ge-1),ge===0&&He(!0))}),r(e,"drop",T=>{if(!se(T)){He(!0);return}T.preventDefault(),He(!1);const[D,ne]=W0(T),U=v.dropFiles(T.dataTransfer);U>0?de({type:"drop",x:D,y:ne,pick:U,paths:[]}):de({type:"left"})}),r(e,"blur",()=>He(!0)),r(e,"pagehide",()=>{E.clear(),Ch.delete(t)}),r(Ne,"visibilitychange",()=>{Ne.hidden&&ue()});const Ue=T=>Ci()===8?T.metaKey:T.ctrlKey,Ve=(T,D)=>Ue(T)&&(b.has(D)&&!(D==="l"&&T.shiftKey)||!T.altKey&&!(T.ctrlKey&&T.metaKey)&&["+","=","-","0"].includes(D)),ut=T=>{if(Ci()!==8||!T.ctrlKey||T.metaKey)return 0;const D=/^[a-z]$/i.test(T.key)?T.key.toLowerCase():/^Key[A-Z]$/.test(T.code)?T.code.slice(3).toLowerCase():T.key;return T.altKey?{b:20,f:21}[D]||0:T.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(D)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[D]||0},be=[],C=(T,D,ne=a)=>be.push([T,D,ne]);C("keydown",T=>{if(T.isComposing||T.keyCode===229)return;const D=f(T);if(yo&&h[T.key]){const te=h[T.key];if(te===54||te===51&&D===1){V(T,te,D);return}z(T,te,D),T.preventDefault();return}if(yo&&(T.metaKey||T.ctrlKey||T.altKey)&&!m[T.key]){if(T.getModifierState?.("AltGraph")&&!T.metaKey)return;const fe=T.key.length===1&&T.key.charCodeAt(0)>=32&&T.key.charCodeAt(0)<127?T.key.toLowerCase():g(T.code);fe&&!Ve(T,fe)&&(z(T,1e3+fe.charCodeAt(0),D),T.preventDefault());return}if(!yo&&Ci()===8&&T.ctrlKey&&!T.altKey&&!T.metaKey&&!T.shiftKey&&T.key.toLowerCase()==="o"){z(T,7,1),Le.key(3,0),T.preventDefault();return}const ne=!yo&&ut(T);if(ne){z(T,ne,T.shiftKey?1:0),T.preventDefault();return}if((T.metaKey||T.ctrlKey)&&!m[T.key]){const te=T.key.toLowerCase(),fe=Ue(T)?{a:12,c:13,x:14}[te]:void 0;fe?(z(T,fe,D),T.preventDefault()):te.length===1&&!Ve(T,te)&&(z(T,1e3+te.charCodeAt(0),D),T.preventDefault());return}if(!yo&&T.key==="F10"&&D===1){V(T,51,D);return}const U=m[T.key];if(U===54){V(T,U,D);return}U&&(z(T,U,D),T.preventDefault())}),a(e,"keydown",T=>{const D=T===j0;if(D&&(j0=null),T.defaultPrevented&&!D||ya(T.target)||Tn||T.isComposing||T.keyCode===229||T.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(T.target?.tagName)||!yo&&T.altKey&&!T.shiftKey&&!T.ctrlKey&&!T.metaKey&&T.key==="ArrowLeft"&&jb(T))return;const ne=f(T);if(!yo&&T.key==="F10"&&ne===1){V(T,51,ne);return}const U=m[T.key];if(U===54){V(T,U,ne);return}if(U){z(T,U,ne),T.preventDefault();return}const te=T.key.length===1?T.key.toLowerCase():"";if(!te||Ve(T,te))return;T.code==="Space"&&!T.repeat&&W(!0);const fe=Ue(T)?{a:12,c:13,x:14}[te]:void 0;z(T,fe??1e3+te.charCodeAt(0),ne),T.preventDefault()}),a(e,"mouseup",T=>{T.button===3&&jb(T)}),C("input",(T,D)=>{if(T.isComposing||jr)return;const ne=Ea,U=D.value;Ea=U;const[te,fe,ze]=ET(ne,U,D.selectionStart);if(te===fe&&ze===`
`){re(7,0);return}fe>te&&Le.text(3,"",te,fe),(fe>te||ze)&&Le.text(0,ze,0,0)}),C("blur",()=>{!Ac&&Tn&&J0()>0&&!ya(Ne.activeElement)&&(Le.text(7,"",0,0),v.requestFrame())},r);const $=T=>{const D=[...T.clipboardData?.files||[]],ne=po===wT&&Tn&&ya(T.target),U=D.length||ne?nR(T.clipboardData?.getData("text/html")):"";if(D.length||U){const te={files:D,html:U,text:T.clipboardData.getData("text/plain")||""};kc=te,re(1118,Ci()),!D.length&&kc===te&&(kc=null)}else{const te=T.clipboardData?.getData("text/plain")||"";if(te&&ya(T.target))Le.text(0,te,0,0);else if(te)return}T.preventDefault()};C("paste",$),a(e,"paste",T=>{ya(T.target)||$(T)}),C("compositionstart",(T,D)=>{if(jr=!0,Pi=!1,ti=null,D===Je){const ne=vT(D),U=Math.max(D.scrollWidth||0,ne)+1024;D.style.left=`${js-ne}px`,D.style.width=`${U}px`,D.scrollLeft=0}}),C("compositionupdate",T=>{const D=T.data||"";D&&(Pi=!0),Le.text(1,D,D.length,0)}),C("compositionend",(T,D)=>{const ne=Pi;jr=!1,Pi=!1;const U=ti;if(ti=null,D===Je&&(D.style.width=""),U&&(T.data||!ne)){const[te,fe,ze]=U;js=te,O0=fe,G0=ze,D.style.left=`${te}px`,D.style.top=`${fe}px`,D.style.height=`${ze}px`}else D===Je&&(D.style.left=`${js}px`);Ea=D.value,Le.text(1,"",0,0),T.data&&Le.text(0,T.data,0,0)}),Ys=T=>{const D=typeof AbortController=="function"?new AbortController:null;D&&Sb.set(T,D);for(const[ne,U,te]of be)te(T,ne,fe=>U(fe,T),D?{signal:D.signal}:void 0)};for(const T of[Je,Tr])T&&Ys(T);const oe=()=>me(t,()=>{Ol=!0,Wi=!1,v.requestFrame()});r(e,"resize",oe),r(e,"scroll",()=>{Wi=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{Wi=!1,v.requestFrame()}),r(e.visualViewport,"scroll",()=>{Wi=!1,v.requestFrame()}));const _e=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),Te=T=>{if(Mr)try{Mr.abort()}catch{}Mr=typeof AbortController=="function"?new AbortController:null;const D=Mr?Mr.signal:void 0;if(Sr){try{Sr.disconnect()}catch{}Sr=null}if(_(T,D),t===0){const ne=Hc.get(T)||T;ne.addEventListener("webglcontextlost",MT,o(void 0,D)),ne.addEventListener("webglcontextrestored",()=>me(0,ST),o(void 0,D))}else T.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),me(t,Ld)},o(void 0,D)),T.addEventListener("webglcontextrestored",()=>me(t,()=>{Wa(),cs(),qt=-1,ae[t]&&ae[t].texs&&ae[t].texs.clear(),Ph(),v.requestFrame()}),o(void 0,D));_e&&(Sr=new _e(oe),Sr.observe(T))};if(Ua=Te,Te(Q),e.matchMedia){let T;const D=()=>{T&&T.removeEventListener("change",ne),T=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),T.addEventListener("change",ne)},ne=()=>{D(),v.requestFrame()};D()}}const yT=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];v.setCursor=e=>{Ne.body.style.cursor=yT[e]||"default"},v.setSystemTip=e=>{const t=Q||Ne.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},v.clipboardSet=e=>v.clipboardSetThen(e),v.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},v.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,i=typeof t=="string"&&t.length>0;if(!r&&!i)return Promise.resolve(!1);const a=navigator.clipboard;if(!a)return Promise.resolve(!1);try{if(i&&a.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),a.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&a.writeText?a.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function Ub(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function Cb(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function Nb(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const i=r.width,a=r.height;if(!(i>0&&a>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const f=new OffscreenCanvas(i,a),s=f.getContext("2d");if(!s)throw new Error("no 2d context");return s.drawImage(r,0,0),f.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=i,o.height=a;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((f,s)=>o.toBlob(u=>u?f(u):s(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}v.clipboardImageThen=e=>{const t=Ub(),r=Cb();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const i=Nb(e);return i?t.write([new r({"image/png":i})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let vh=0;const mo=new Map;function Ib(){if(!mo.size)return;const e=Array.from(mo.values());mo.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}v.clipboardImageBegin=e=>{if(j)return 0;const t=Ub(),r=Cb();if(!t||!t.write||!r)return 0;let i,a;const o=new Promise((d,p)=>{i=d,a=p});o.catch(()=>{});const l=vh=vh>=1073741823?1:vh+1,f={resolveBlob:i,rejectBlob:a,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},s=d=>{if(f.doneFired||f.cancelled||j)return;f.doneFired=!0,mo.delete(l),f.blobSettled||(f.blobSettled=!0,f.rejectBlob(new Error(d?"write settled early":"write rejected")));const p=f.onDone;f.onDone=null,p&&p(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return f.cancelled=!0,f.blobSettled=!0,f.onDone=null,a(d),0}return mo.set(l,f),Promise.resolve(u).then(()=>s(!0),()=>s(!1)),l},v.clipboardImageFinish=(e,t)=>{const r=mo.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||j)){r.finishCalled=!0;try{const i=Nb(t);if(!i){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof i.then=="function"){i.then(a=>{r.cancelled||j||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(a))},a=>{r.cancelled||j||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(a))});return}r.blobSettled=!0,r.resolveBlob(i)}catch(i){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(i))}}},v.clipboardImageCancel=e=>{const t=mo.get(e);t&&(mo.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let wr=null,Bb=[];v.textMenuOwn=e=>{Bb=e?e.split(`
`).slice(0,8):[]},v.textMenu=(e,t,r,i,a,o)=>{if(!e){wr&&(wr.remove(),wr=null);return}if(!wr){wr=document.createElement("div"),wr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])wr.addEventListener(d,p=>p.stopPropagation());document.body.append(wr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),f=[[1,l?"\u526A\u5207":"Cut",()=>Le.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Le.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,Ci())],[8,l?"\u5168\u9009":"Select all",()=>Le.key(12,0)],...Bb.map((d,p)=>[64,d,()=>Le.key(60+p,0)])];wr.replaceChildren();for(const[d,p,_]of f){if(!(o&d)||!p)continue;const m=document.createElement("button");m.textContent=p,m.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",m.addEventListener("click",h=>{h.stopPropagation(),wr&&(wr.remove(),wr=null),_(),v.requestFrame()}),wr.append(m)}const s=Q.getBoundingClientRect(),u=r-48;wr.style.left=s.left+t+i/2+"px",wr.style.top=s.top+(u>=8?u:r+a+12)+"px"};const Ob=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;v.wordAt=(e,t)=>{if(!Ob)return-1;const r=Ob.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},v.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),v.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>Hh&&t.splice(0,t.length-Hh)},v.benchMode=()=>Number(nd.get("bench")||0),v.exit=e=>{window.__done=e,document.title="DONE "+e},v.eventTime=()=>Qs;const wh=new Map,ho=new Map,q0=[];let Ta=0,Qe=0,_o=!1,go=!1;function Eh(e){!kr||!kr.u||!kr.u.u_gamut||kr.gamutSent!==e&&(n.uniform1f(kr.u.u_gamut,e),kr.gamutSent=e)}function Gb(e,t,r){let i=Qe?1:0;if(e>0&&t){let a;if(r!==void 0)a=r?1:0;else if(e<=ve)a=t.gamutP3?1:0;else if(t.gamutP3!==void 0)a=t.gamutP3?1:0;else return i;a&&!Qe?i|=2:!a&&Qe&&(i|=4)}return i}function TT(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function Rl(){const e=Qe,r=Ta===1&&TT(fi||(typeof window<"u"?window:null))?1:0;if(ht()&&Pe&&Pe.ctx&&Ee&&Ee.device&&!Ee.lost){if((r?!go:go)||Qe!==r){const i=o=>{const l={device:Ee.device,format:Ee.surfFmt,alphaMode:"premultiplied",usage:r2};return o&&(l.colorSpace=o),l};let a=!1;if(r)try{Pe.ctx.configure(i("display-p3")),a=!0}catch{try{Pe.ctx.configure(i())}catch{}}else try{Pe.ctx.configure(i())}catch{}go=a,Qe=a?1:0,Qe!==e&&(bu(),Pe.blPyCache=null,Pe.cvOk=!1,Pe.swapOk=!1,Pe.solidBundle=null,ct=!0,v.requestFrame())}return}if(n&&!(n.isContextLost&&n.isContextLost())){if((r?!_o:_o)||Qe!==r){let i=!1;if(r){if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="display-p3",i=n.drawingBufferColorSpace==="display-p3"}catch{}if(i&&"unpackColorSpace"in n)try{n.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in n)try{n.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in n)try{n.unpackColorSpace="srgb"}catch{}}if(_o=!!(r&&i),Qe=_o?1:0,Qe!==e){if(J!==0&&ae[J]&&ae[J].texs)for(const[a,o]of ae[J].texs)a>gr&&a<=ul&&o&&(o.gen=-1);bu(),ur=null,it=!1,ct=!0,mt++,v.requestFrame()}}return}Qe=0}function Xb(){if(!ae[0]){Rl();return}for(let e=0;e<Ze;e++){const t=ae[e];!t||e!==0&&(t.closed||t.closing)||me(e,Rl)}}let Zs=null;function zb(e){if(!e||e.closed||e.closing||e.p3Unsub||Ta!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const i=e.wid,a=()=>{Ta===1&&!e.closed&&!e.closing&&me(i,Rl)};typeof r.addEventListener=="function"?(r.addEventListener("change",a),e.p3Unsub=()=>{try{r.removeEventListener("change",a)}catch{}}):typeof r.addListener=="function"&&(r.addListener(a),e.p3Unsub=()=>{try{r.removeListener(a)}catch{}})}catch{}}function Wb(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function qb(){if(Zs){try{Zs()}catch{}Zs=null}for(let e=1;e<Ze;e++)ae[e]&&Wb(ae[e])}function RT(){if(Ta!==1){qb();return}if(!Zs&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{Ta===1&&Xb()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),Zs=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),Zs=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<Ze;e++){const t=ae[e];t&&!t.closed&&!t.closing&&zb(t)}}v.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(Ta=t,RT(),Xb(),!0)},v.surfaceGamut=()=>Qe?1:0;let Mc=null,yh=null,K0=null;const xo=[],bo=()=>{Mc=null},Kb=()=>{for(const e of xo)try{e()}catch{}xo.length=0,Mc=null,yh=null,K0=null},AT=e=>{if(K0===e)return xo.length>0;if(Kb(),K0=e,typeof window<"u"&&typeof window.addEventListener=="function"){window.addEventListener("resize",bo,{passive:!0}),xo.push(()=>{try{window.removeEventListener("resize",bo)}catch{}});const t=window.visualViewport;t&&typeof t.addEventListener=="function"&&(t.addEventListener("resize",bo,{passive:!0}),xo.push(()=>{try{t.removeEventListener("resize",bo)}catch{}}))}if(typeof MutationObserver=="function"&&e)try{const t=new MutationObserver(bo);t.observe(e,{attributes:!0}),xo.push(()=>{try{t.disconnect()}catch{}})}catch{}return typeof document<"u"&&document.fonts&&typeof document.fonts.addEventListener=="function"&&(document.fonts.addEventListener("loadingdone",bo),xo.push(()=>{try{document.fonts.removeEventListener("loadingdone",bo)}catch{}})),xo.length>0},Hb=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=wh.get(e);if(!t&&(t=matchMedia(e),wh.set(e,t),t)){const r=i=>{ho.set(e,!!(i&&"matches"in i?i.matches:t.matches)),bo(),v.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),ho.set(e,!!t.matches),q0.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),ho.set(e,!!t.matches),q0.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var Vb=()=>{for(const e of q0)e();q0.length=0,wh.clear(),ho.clear(),Kb(),qb(),Ta=0,Qe=0,_o=!1,go=!1};if(v.fontScale=()=>{if(typeof window>"u"||typeof document>"u"||!document.documentElement)return 1;const e=document.documentElement,t=window.devicePixelRatio||1;if(Mc!==null&&K0===e&&yh===t)return Mc;const r=AT(e);let i=1;try{const a=parseFloat(window.getComputedStyle(e).fontSize);Number.isFinite(a)&&a>4&&a<128&&(i=a/16)}catch{}return r&&(Mc=i,yh=t),i},v.mediaMatches=e=>{if(ho.has(e))return ho.get(e);const t=Hb(e);return ho.has(e)?ho.get(e):!!(t&&t.matches)},v.reduceTransparency=()=>v.mediaMatches("(prefers-reduced-transparency: reduce)"),v.increaseContrast=()=>v.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])Hb(e);v.gpuMs=()=>-1,v.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Th=null,Yb=!1;v.setBack=e=>{Th=e},v.backEnabled=e=>{Yb=e};const jb=e=>!Th||!Yb?!1:(e.preventDefault(),Th(2,0,1,0),!0);let ef=null,tf=!1;const MT=e=>{e.preventDefault(),Cu(!0),Rs(),to.clear(),me(0,Ld),ef&&requestAnimationFrame(()=>ef.restoreContext())},ST=()=>{if(Vt=1,Yt=[[0,0]],Ut)for(let e=0;e<Ze;e++){const t=ae[e];e===J||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=mu(t.gl,1),t.cvOk=!1,t.blPyCache=null)}Wa(),cs(),Rs(),a1(),to.clear();for(const e of qn.values())e.prog=null;ec=null,Kn=null,vs=null,ws=null,Es=null,ys=null,yt=null,qt=-1,Hr();for(const e of pt.values())e.tex=null,e.uploadedGen=0,vc(e)||ml(e);for(const[e,t]of ot)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),Hl.delete(rt+":"+e),wo(e),t.pdf?Bm(e,t):w0(e,t.bytes||t.blob,t.maxPx));ef=null,tf=!0,we&&we(Ad,0,0),v.requestFrame()};v.drive=e=>at.drive(e);const FT=4*1024*1024;let B=null,q=0,Rh=42;const Cr=new Map;let $b=1;const Qb=typeof TextDecoder<"u"?new TextDecoder:null,H0=e=>{if(Qb)return Qb.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let Al=null;function kT(){if(B)return Promise.resolve(B);if(Al)return Al;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Lc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),Al=fetch(t).then(i=>i.ok&&!(i.headers.get("content-type")||"").includes("text/html")?i.arrayBuffer():null).then(i=>{if(!i||i.byteLength<8)return null;const a=new Uint8Array(i,0,4);return a[0]!==0||a[1]!==97||a[2]!==115||a[3]!==109?null:WebAssembly.instantiate(i,{})}).then(i=>{if(!i)return null;const a=i.instance.exports,o=a.ghostty_alloc(0,4096);if(!o)return null;B=a,q=o;try{const l=a.ghostty_type_json(),f=new Uint8Array(a.memory.buffer);let s=l;for(;f[s]!==0;)s++;const d=JSON.parse(H0(f.subarray(l,s)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Rh=d)}catch{}return B}).then(i=>(i||(Al=null),i)).catch(()=>(Al=null,null)),Al}catch{return Al=null,Promise.resolve(null)}}function Jb(e){const t=new DataView(B.memory.buffer),r=new Uint8Array(B.memory.buffer),i=q+440,a=l=>(t.setUint16(i,l,!0),r[i+2]=0,B.ghostty_terminal_get(e.term,30,i)===0&&r[i+2]!==0);let o=0;return a(1)&&(o|=1),a(2004)&&(o|=2),r[q]=0,B.ghostty_terminal_get(e.term,11,q)===0&&r[q]!==0&&(o|=4),t.setInt32(q,0,!0),B.ghostty_terminal_get(e.term,6,q)===0&&t.getInt32(q,!0)===1&&(o|=8),a(1007)&&(o|=16),a(1004)&&(o|=32),B.ghostty_terminal_get(e.term,31,q+112)===0&&(o|=64),r[q]=1,(B.ghostty_terminal_get(e.term,32,q)!==0||r[q]!==0)&&(o|=128),o}function Zb(e,t){if(!B)return null;const r=e>0?e:1,i=t>0?t:1;if(B.ghostty_terminal_new(0,q,r,i)!==0)return null;const a=new DataView(B.memory.buffer).getUint32(q,!0);if(B.ghostty_render_state_new(0,q)!==0)return B.ghostty_terminal_free(a),null;const o=new DataView(B.memory.buffer).getUint32(q,!0);if(B.ghostty_render_state_row_iterator_new(0,q)!==0)return B.ghostty_render_state_free(o),B.ghostty_terminal_free(a),null;const l=new DataView(B.memory.buffer).getUint32(q,!0);if(B.ghostty_render_state_row_cells_new(0,q)!==0)return B.ghostty_render_state_row_iterator_free(l),B.ghostty_render_state_free(o),B.ghostty_terminal_free(a),null;const f=new DataView(B.memory.buffer).getUint32(q,!0);new DataView(B.memory.buffer).setUint32(q,FT,!0),B.ghostty_terminal_set(a,28,q);let s=0,u=0;return B.ghostty_mouse_encoder_new(0,q)===0&&(s=new DataView(B.memory.buffer).getUint32(q,!0),new Uint8Array(B.memory.buffer)[q]=1,B.ghostty_mouse_encoder_set(s,5,q)),B.ghostty_mouse_event_new(0,q)===0&&(u=new DataView(B.memory.buffer).getUint32(q,!0)),{term:a,render:o,rowIt:l,cells:f,mouse:s,mouseEv:u}}function e2(e,t){const r=t.length;if(r<=2816)new Uint8Array(B.memory.buffer).set(t,q+1280),B.ghostty_terminal_vt_write(e.term,q+1280,r);else{const i=B.ghostty_alloc(0,r);if(!i)return;new Uint8Array(B.memory.buffer).set(t,i),B.ghostty_terminal_vt_write(e.term,i,r),B.ghostty_free(0,i,r)}e.mouseSynced=!1}v.termOpen=(e,t)=>{const r=e>0?e:1,i=t>0?t:1;if(!B){const l=$b++,f={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return Cr.set(l,f),kT().then(s=>{const u=Cr.get(l);if(!u||!u.pending)return;const d=s?Zb(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,v.requestFrame();return}Object.assign(u,d),u.pending=!1;const p=u.pendingOps;u.pendingOps=[];for(let _=0;_<p.length;_++){const m=p[_];m.op==="write"?e2(u,m.data):m.op==="resize"?(B.ghostty_terminal_resize(u.term,m.cols,m.rows,m.cw,m.ch),u.mouseSynced=!1):m.op==="scroll"&&t2(u,m.kind,m.value)}v.requestFrame()}),l}const a=Zb(r,i);if(!a)return 0;const o=$b++;return Cr.set(o,{...a,pending:!1,closed:!1,initCols:r,initRows:i,cols:r,rows:i,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},v.termWrite=(e,t)=>{const r=Cr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}B&&e2(r,t)}},v.termResize=(e,t,r,i,a)=>{const o=Cr.get(e);if(!o||o.closed)return;const l=t>0?t:1,f=r>0?r:1,s=i>0?i:8,u=a>0?a:16;if(o.pending){o.cols=l,o.rows=f,o.pendingOps.push({op:"resize",cols:l,rows:f,cw:s,ch:u});return}B&&(B.ghostty_terminal_resize(o.term,l,f,s,u),o.mouseSynced=!1)},v.termModes=e=>{const t=Cr.get(e);return t&&t.closed?-1:t&&!t.pending&&B?Jb(t):0},v.termFrame=(e,t)=>{const r=Cr.get(e);if(!r||r.pending||r.closed||!B||B.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let i=new DataView(B.memory.buffer),a=new Uint8Array(B.memory.buffer);t&1&&(i.setInt32(q,2,!0),B.ghostty_render_state_set(r.render,1,q)),B.ghostty_render_state_get(r.render,1,q);const o=i.getUint16(q,!0);B.ghostty_render_state_get(r.render,2,q);const l=i.getUint16(q,!0);B.ghostty_render_state_get(r.render,3,q);const f=i.getInt32(q,!0);a[q]=0,B.ghostty_render_state_get(r.render,11,q);const s=a[q]!==0;a[q]=0,B.ghostty_render_state_get(r.render,14,q);const u=a[q]!==0;a[q]=0,B.ghostty_render_state_get(r.render,12,q);const d=a[q]!==0;i.setInt32(q,1,!0),B.ghostty_render_state_get(r.render,10,q);const p=i.getInt32(q,!0);let _=0,m=0,h=!1;u&&(B.ghostty_render_state_get(r.render,15,q),_=i.getUint16(q,!0),B.ghostty_render_state_get(r.render,16,q),m=i.getUint16(q,!0),a[q]=0,B.ghostty_render_state_get(r.render,17,q),h=a[q]!==0);const g=B.ghostty_terminal_get(r.term,18,q)===0,b=g?a[q]:0,x=g?a[q+1]:0,w=g?a[q+2]:0,y=B.ghostty_terminal_get(r.term,19,q)===0,E=y?a[q]:0,A=y?a[q+1]:0,R=y?a[q+2]:0,M=B.ghostty_terminal_get(r.term,20,q)===0,F=M?a[q]:0,S=M?a[q+1]:0,k=M?a[q+2]:0;let P=0;s&&u&&(P|=1),d&&(P|=2),h&&(P|=4),M&&(P|=8),g&&(P|=16),y&&(P|=32);const H=Jb(r);i=new DataView(B.memory.buffer),a=new Uint8Array(B.memory.buffer);const N=q+16;i.setBigUint64(N,0n,!0),i.setBigUint64(N+8,0n,!0),i.setBigUint64(N+16,0n,!0),B.ghostty_terminal_get(r.term,9,N);const I=Number(i.getBigUint64(N,!0)&0xffffffffn)>>>0,G=Number(i.getBigUint64(N+8,!0)&0xffffffffn)>>>0,W=Number(i.getBigUint64(N+16,!0)&0xffffffffn)>>>0;let z=r.buf,K=0;const X=Se=>{if(K+Se<=z.length)return;let He=z.length*2;for(;He<K+Se;)He*=2;const Ue=new Uint8Array(He);Ue.set(z.subarray(0,K)),z=r.buf=Ue},V=Se=>{X(1),z[K++]=Se&255},ie=Se=>{X(2),z[K++]=Se&255,z[K++]=Se>>>8&255},pe=Se=>{X(4),z[K++]=Se&255,z[K++]=Se>>>8&255,z[K++]=Se>>>16&255,z[K++]=Se>>>24&255};V(1),V(f===2?2:f===1?1:0),ie(o),ie(l),ie(_),ie(m),V(p>=0&&p<=3?p:1),V(P),ie(H),V(b),V(x),V(w),V(E),V(A),V(R),V(F),V(S),V(k),V(0),pe(I),pe(G),pe(W);const re=K;ie(0),pe(0);let ue=0,ge=!1;const xe=q+512,Z=q+256,O=q+160,Y=q+176,se=q+192,de=BigInt(Rh);if(f!==0&&(i.setUint32(q,r.rowIt,!0),B.ghostty_render_state_get(r.render,4,q)===0))for(;B.ghostty_render_state_row_iterator_next_dirty(r.rowIt,q);){i=new DataView(B.memory.buffer),a=new Uint8Array(B.memory.buffer);const Se=i.getUint16(q,!0);i.setUint32(Z,8,!0);let He=65535,Ue=65535;B.ghostty_render_state_row_get(r.rowIt,4,Z)===0&&(He=i.getUint16(Z+4,!0),Ue=i.getUint16(Z+6,!0)),ie(Se),ie(He),ie(Ue);const Ve=K;ie(0);let ut=0;if(i.setUint32(q,r.cells,!0),B.ghostty_render_state_row_get(r.rowIt,3,q)===0){let be=0;for(;B.ghostty_render_state_row_cells_next(r.cells);){const C=be++;let $=0;if(B.ghostty_render_state_row_cells_get(r.cells,1,q)===0){const ii=i.getBigUint64(q,!0);$=Number(ii>>de&3n)}if($===2||$===3)continue;i.setUint32(Y,se,!0),i.setUint32(Y+4,64,!0),i.setUint32(Y+8,0,!0);let oe=B.ghostty_render_state_row_cells_get(r.cells,9,Y)===0?i.getUint32(Y+8,!0):0;oe===1&&a[se]===32&&(oe=0),oe>64&&(oe=64),a.fill(0,O,O+16),B.ghostty_render_state_row_cells_get(r.cells,2,O);const _e=i.getUint16(O+12,!0)&2047,Te=B.ghostty_render_state_row_cells_get(r.cells,6,q)===0,T=Te?a[q]:0,D=Te?a[q+1]:0,ne=Te?a[q+2]:0,U=B.ghostty_render_state_row_cells_get(r.cells,5,q)===0,te=U?a[q]:0,fe=U?a[q+1]:0,ze=U?a[q+2]:0;let An=!1,Qr=0,ni=0,Er=0;const Jr=a[O+8];if(Jr===2)Qr=a[O+9],ni=a[O+10],Er=a[O+11],An=!0;else if(Jr===1&&(ge||(ge=B.ghostty_render_state_get(r.render,9,xe)===0),ge)){const ii=a[O+9]*3;Qr=a[xe+ii],ni=a[xe+ii+1],Er=a[xe+ii+2],An=!0}if(oe===0&&!U&&(_e&2e3)===0)continue;let Dt=_e;Te&&(Dt|=2048),U&&(Dt|=4096),An&&(Dt|=8192),ie(C),V($===1?2:1),V(oe),ie(Dt),Te&&(V(T),V(D),V(ne)),U&&(V(te),V(fe),V(ze)),An&&(V(Qr),V(ni),V(Er)),oe>0&&(X(oe),z.set(a.subarray(se,se+oe),K),K+=oe),ut++}}z[Ve]=ut&255,z[Ve+1]=ut>>>8&255,ue++}return B.ghostty_render_state_clean(r.render),z[re]=ue&255,z[re+1]=ue>>>8&255,z.slice(0,K)};function t2(e,t,r){const i=q+88,a=new DataView(B.memory.buffer);if(new Uint8Array(B.memory.buffer).fill(0,i,i+24),t===0)a.setInt32(i,2,!0),a.setInt32(i+8,r|0,!0);else if(t===1)a.setInt32(i,0,!0);else if(t===2)a.setInt32(i,1,!0);else if(t===3)a.setInt32(i,3,!0),a.setUint32(i+8,r>0?r>>>0:0,!0);else return;B.ghostty_terminal_scroll_viewport(e.term,i)}v.termScroll=(e,t,r)=>{const i=Cr.get(e);if(!(!i||i.closed)){if(i.pending){i.pendingOps.push({op:"scroll",kind:t,value:r});return}B&&t2(i,t,r)}},v.termSelect=(e,t,r,i,a,o)=>{const l=Cr.get(e);if(!l||l.pending||l.closed||!B)return 0;const f=q+112;if(t===0)return l.dragActive=!1,B.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(B.memory.buffer).fill(0,f,f+20),B.ghostty_terminal_select_all(l.term,f)===0&&B.ghostty_terminal_set(l.term,22,f)===0?1:0;const s=new DataView(B.memory.buffer),u=new Uint8Array(B.memory.buffer);B.ghostty_terminal_get(l.term,1,q);const d=Math.max(1,s.getUint16(q,!0));B.ghostty_terminal_get(l.term,2,q);const p=Math.max(1,s.getUint16(q,!0)),_=(E,A)=>E<=0?0:E>=A?A-1:E|0,m=_(r,d),h=_(i,p),g=_(a,d),b=_(o,p),x=q+40,w=q+64,y=q+136;if(u.fill(0,x,x+48),s.setInt32(x,1,!0),s.setUint16(x+8,m,!0),s.setUint32(x+12,h,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,y,y+24),B.ghostty_terminal_grid_ref(l.term,x,y+4)!==0?0:(s.setUint32(y,t===2?20:24,!0),u.fill(0,f,f+20),(t===2?B.ghostty_terminal_select_word(l.term,y,f):B.ghostty_terminal_select_line(l.term,y,f))===0&&B.ghostty_terminal_set(l.term,22,f)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==i){const E=q+16;s.setBigUint64(E+8,0n,!0),B.ghostty_terminal_get(l.term,9,E);const A=Number(s.getBigUint64(E+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=i,l.dragScreenX0=m,l.dragScreenY0=A+h,l.dragActive=!0}return u.fill(0,x,x+48),s.setInt32(x,2,!0),s.setUint16(x+8,l.dragScreenX0,!0),s.setUint32(x+12,l.dragScreenY0>>>0,!0),s.setInt32(w,1,!0),s.setUint16(w+8,g,!0),s.setUint32(w+12,b,!0),u.fill(0,f,f+20),B.ghostty_terminal_grid_ref(l.term,x,f)!==0||B.ghostty_terminal_grid_ref(l.term,w,f+8)!==0?0:B.ghostty_terminal_set(l.term,22,f)===0?1:0}return 0};function DT(e,t){if(B.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(B.memory.buffer),i=new Uint8Array(B.memory.buffer);if(r.setUint32(q,e.rowIt,!0),B.ghostty_render_state_get(e.render,4,q)!==0)return"";const a=q+256,o=q+176,l=q+192,f=BigInt(Rh),s=[];for(;B.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(B.memory.buffer),i=new Uint8Array(B.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(a,8,!0),B.ghostty_render_state_row_get(e.rowIt,4,a)!==0)continue;u=r.getUint16(a+4,!0),d=r.getUint16(a+6,!0)}if(r.setUint32(q,e.cells,!0),B.ghostty_render_state_row_get(e.rowIt,3,q)!==0)continue;let p=0,_="";for(;B.ghostty_render_state_row_cells_next(e.cells);){const m=p++;if(m<u||m>d)continue;if(B.ghostty_render_state_row_cells_get(e.cells,1,q)===0){const g=Number(r.getBigUint64(q,!0)>>f&3n);if(g===2||g===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const h=B.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;_+=h>0?H0(i.subarray(l,l+Math.min(h,64))):" "}s.push(_.replace(/ +$/,""))}for(;!t&&s.length>0&&s[s.length-1]==="";)s.pop();return s.join(`
`)}v.termText=(e,t)=>{const r=Cr.get(e);if(!r||r.pending||r.closed||!B)return"";const i=q+112;if(t!==0&&B.ghostty_terminal_get(r.term,31,i)!==0)return"";if(t!==0&&B.ghostty_formatter_terminal_new&&B.ghostty_formatter_terminal_new(0,q,r.term)===0){let a=new DataView(B.memory.buffer),o=new Uint8Array(B.memory.buffer);const l=a.getUint32(q,!0);o[q]=1,B.ghostty_formatter_set(l,3,q),B.ghostty_formatter_set(l,2,q),B.ghostty_formatter_set(l,4,i);let f="";if(B.ghostty_formatter_format_alloc(l,0,q,q+4)===0){a=new DataView(B.memory.buffer),o=new Uint8Array(B.memory.buffer);const s=a.getUint32(q,!0),u=a.getUint32(q+4,!0);s&&u&&(f=H0(o.subarray(s,s+u))),B.ghostty_free(0,s,u)}return B.ghostty_formatter_free(l),f}return DT(r,t!==0)},v.termMouse=(e,t,r,i,a,o,l,f,s,u)=>{const d=Cr.get(e);if(!d||d.pending||d.closed||!B||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(B.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const p=new DataView(B.memory.buffer),_=new Uint8Array(B.memory.buffer);_[q]=d.mouseButtons!==0?1:0,B.ghostty_mouse_encoder_set(d.mouse,4,q);const m=q+264;_.fill(0,m,m+36),p.setUint32(m,36,!0),p.setUint32(m+4,l>0?l:1,!0),p.setUint32(m+8,f>0?f:1,!0),p.setUint32(m+12,s>0?s:1,!0),p.setUint32(m+16,u>0?u:1,!0),B.ghostty_mouse_encoder_set(d.mouse,3,m),B.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?B.ghostty_mouse_event_set_button(d.mouseEv,r):B.ghostty_mouse_event_clear_button(d.mouseEv),B.ghostty_mouse_event_set_mods(d.mouseEv,i&15);const h=q+432;p.setFloat32(h,a<0?0:a,!0),p.setFloat32(h+4,o<0?0:o,!0),B.ghostty_mouse_event_set_position(d.mouseEv,h);const g=q+304;if(p.setUint32(q,0,!0),B.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,g,128,q)!==0)return new Uint8Array(0);const b=new DataView(B.memory.buffer).getUint32(q,!0);return b?new Uint8Array(B.memory.buffer).slice(g,g+b):new Uint8Array(0)},v.termClose=e=>{const t=Cr.get(e);t&&(Cr.delete(e),!(t.pending||t.closed||!B)&&(t.mouseEv&&B.ghostty_mouse_event_free(t.mouseEv),t.mouse&&B.ghostty_mouse_encoder_free(t.mouse),B.ghostty_render_state_row_cells_free(t.cells),B.ghostty_render_state_row_iterator_free(t.rowIt),B.ghostty_render_state_free(t.render),B.ghostty_terminal_free(t.term),Cr.delete(e)))};const cR=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,uR=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,r2=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Ah=3;function Sc(e){if(e){Ee&&Ee.cancelPendingMipmap&&Ee.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const n2=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let je=null,Fc=null,Mh=null,rf=null;function Nr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function LT(e){if(je)return je;if(typeof e!="function")return null;let t=null;try{t=e(IT())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<n2.length;r++)if(typeof t[n2[r]]!="function")return null;return je=t,je}function i2(e,t){typeof t=="function"&&(Pt||j||ee==="webgl2"||ee==="none"||Br&&Br.settled||(Mh=e,Fc=t,Br&&!Br.settled&&typeof Br.onCompanion=="function"&&Br.onCompanion(e===Ah?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(v._registerWebGPUFactory=(e,t)=>{i2(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&i2(e.abi,e.factory)}function PT(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const i=new URL(e).origin;i&&i!=="null"&&(t=i)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const i=e?new URL(r,e):new URL(r);return i.protocol!=="http:"&&i.protocol!=="https:"&&i.protocol!=="file:"||t&&i.origin!==t?null:i.href}catch{return null}}if(Lc&&typeof URL=="function")try{const i=e?new URL(Lc,e):new URL(Lc),a=new URL("./host_webgpu.js",i);return i.search&&(a.search=i.search),a.href}catch{}return"./host_webgpu.js"}function a2(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,i=e.maxStorageBufferBindingSize||0,a=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&i>=65536&&a>=64&&o>=262144}function Sh(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&($t=Math.max(0,$t-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),$t+t<=S2?($t+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!Pt&&!j&&ee==="webgpu"?(me(0,()=>Ui("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function nf(){if(rf){const t=rf;rf=null,t({cancelled:!0})}if(!Br)return;const e=Br;if(Br=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,Nr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const UT=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function V0(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function CT(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let i=0;i<r.length;i++)if(typeof r[i]=="string"&&UT.test(r[i]))return!0}return!1}function o2(){if(Br||Pt||j||!Oc())return Br;const e=V0();if(!e)return null;const t=Number(v.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let i=null;const a={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};a.promise=new Promise(u=>{i=u}),a.settle=u=>{if(a.settled){u&&u.device&&Nr(u.device);return}if(a.settled=!0,a.onCompanion=null,a.timer&&(clearTimeout(a.timer),a.timer=0),a.script&&(a.script.onload=null,a.script.onerror=null,a.script=null),!u||!u.ok){if(a.device){const d=a.device;a.device=null,Nr(d)}u&&u.device&&Nr(u.device)}i(u)},a.promise.catch(()=>{}),Br=a;let o=null,l=null,f=!1;const s=()=>{if(f||a.settled||a.cancelled||j||!o||!l)return;f=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{a.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(a.settled||a.cancelled||j)){if(!d||!d.ok){a.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}a.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{a.settled||a.cancelled||j||a.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(a.onCompanion=u=>{if(a.settled||a.cancelled||j)return;if(!u||!u.ok||typeof u.factory!="function"){a.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=LT(u.factory);if(!d){a.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,s()},a.timer=setTimeout(()=>{a.timedOut=!0,a.timer=0,a.settle({ok:!1,reason:"wgpu-timeout"})},r),Fc)a.onCompanion(Mh===Ah?{ok:!0,factory:Fc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")a.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=PT();if(!u)a.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");a.script=d,d.async=!0,d.src=u,d.onload=()=>{a.settled||a.cancelled||j||(Fc?a.onCompanion(Mh===Ah?{ok:!0,factory:Fc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):a.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{a.settled||a.cancelled||j||a.settle({ok:!1,reason:"wgpu-module-load-error"})};const p=document.head||document.documentElement||document.body;!p||typeof p.appendChild!="function"?a.settle({ok:!1,reason:"wgpu-module-load-error"}):p.appendChild(d)}catch{a.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!a.settled&&!a.cancelled&&!j&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||j)return;if(!u)try{u=await e.requestAdapter({})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||j)return;if(!u){a.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=hd();if((!d||d==="auto")&&CT(u)){a.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!a2(u.limits)){a.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let p=null;try{const m=[];u.features&&typeof u.features.has=="function"&&u.features.has("float32-filterable")&&m.push("float32-filterable"),p=m.length>0?await u.requestDevice({requiredFeatures:m}):await u.requestDevice()}catch{a.settle({ok:!1,reason:"wgpu-device-error"});return}if(a.settled||a.cancelled||j){Nr(p);return}if(!p){a.settle({ok:!1,reason:"wgpu-no-device"});return}if(a.device=p,iw(p),p.limits&&!a2(p.limits)){a.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof p.addEventListener=="function"&&p.addEventListener("uncapturederror",m=>{const h=m&&m.error?String(m.error.message||m.error):"uncaptured WebGPU error";v.log("invar webgpu uncapturederror: "+h)});const _=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:p,surfFmt:_},s()}catch{a.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{a.settle({ok:!1,reason:"wgpu-probe-error"})}),a}function NT(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const i=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");i.width=t,i.height=r;const a=i.getContext("2d");if(!a)return null;a.drawImage(e,0,0);const l=a.getImageData(0,0,t,r).data,f=new Uint8Array(t*r*4);for(let s=0;s<f.length;s+=4){const u=l[s+3];u===255?(f[s]=l[s],f[s+1]=l[s+1],f[s+2]=l[s+2],f[s+3]=255):u===0?(f[s]=0,f[s+1]=0,f[s+2]=0,f[s+3]=0):(f[s]=(l[s]*u+127)/255|0,f[s+1]=(l[s+1]*u+127)/255|0,f[s+2]=(l[s+2]*u+127)/255|0,f[s+3]=u)}return f}catch{return null}}function IT(){return{AD_MAX:wt,AD_PEAK_W:gu,ATLAS:4096,BLUR_LAYERS:hu,FRAME_SNAP_ID_MAX:e1,FRAME_SNAP_ID_MIN:Pp,GLASS_SLOTS:en,H:v,INST:L,LAYER_TEX:ve,LAYER_DEPTH_TEX:Et,GPU3D_TEX_BASE:Qa,GPU3D_TEX_MAX_ID:Du,GPU3D_CAP_SUPPORTED:Vg,GPU3D_CAP_MSAA_4X:Sp,GPU3D_CAP_FLOAT_TARGETS:Fp,GPU3D_CAP_FLOAT_MSAA:kp,GPU3D_CAP_DEPTH_SAMPLE:Dp,GPU3D_CAP_DEPTH_RESOLVE_4X:Yg,GPU3D_TARGET_FLOAT16:jg,GPU3D_TARGET_DEPTH:$g,GPU3D_TARGET_MSAA_4X:Qg,GPU3D_TARGET_MIPMAPS:Jg,GPU3D_PASS_WAITS:Lu,GPU3D_MAX_BATCH_BYTES:Lp,parseGpu3dPipelineDesc:Hp,parseGpu3dBatchFrame:p1,parseGpu3dPass:m1,gpu3dTexFormatInfo:Vp,gpu3dValidateTexArgs:h1,gpu3dBuildMipChain:g1,gpu3dFailed:wE,layerLost:G1,MB_BLUR_2D_PX:sg,MB_BLUR_2D_SG:ap,MB_BLUR_7X7_SG:op,MB_WINS:Ze,MB_X4_SG:Xf,STREAM_TEX:gr,VEIL_MAX:hi,VEIL_SETTLE_SEC:cg,VEIL_TAU:fg,adAdvanceCurMask:pg,adCollectAndMatch:dg,adFillUniforms:fp,adFinalizeFrame:dp,adNextDt:cp,bandOut:oa,bareTextBox:Ll,blur2dLooks:kg,blurDownsamplePlan:Yl,blurParams:Bf,boxHits:Jo,captureKeys:mr,closeGlassParts:wp,computeDonorPlan:Fu,customShaders:qn,cut:le,damageBounds:hs,damageHits:$f,damagePinnedSlots:Zo,destroyDeviceOnce:Nr,donorEligTids:aa,fallbackToWebGL2:Ui,finishPresent:f0,frameBoxes:jf,frameIndex:ms,freeVideoPicture:Ls,gadBox:xi,ggb:Of,glassIdleTick:vu,gmap:Ct,grabLevels:Ep,grabOf:Qo,grabSame:Cg,blurLayerBounds:Au,blurBitsShiftEq:eg,grabShiftSame:Ng,grad:np,gshape:rp,guvc:_t,images:ot,inWin:me,invalidateWgpuSurfaces:_p,isRedundantClearRect:Mp,isSimpleRect:Zf,isWgpuActive:ht,applyCurrentWinColorGamut:Rl,colorGamutRequested:()=>Ta===1,surfaceGamutP3:()=>Qe===1,layers:Oe,liquidKindFor:ou,mbBands:Hg,meshExactInt:Za,mipCount:Go,outsideCut:Rp,plainBlurBits:Z_,plainClip:Pf,progLevelPx:zd,rememberCapture:Qf,resetsGlassBinding:bp,rtH:Pn,rtScale:si,rtW:Ln,shiftStretched:Ru,shotAt:ft,slotGone:Ra,slotsForget:Eo,slotsInvalidate:bu,slotsInvalidateLayer:pn,streams:pt,rideNext:Tg,rideShown:Mg,takeParts:Eg,texSourceOf:Ja,underSame:Og,underShiftSame:Ig,underTake:yp,veilAssign:sp,views:Me,webglBackend:yu,webglGlassLightAngle:gg,webglRenderDirty:xg,webglRenderScrollShift:bg,wins:ae,withVideoPictures:Tx,writeRefFrameDataUrl:Mm,get activeBackendKind(){return ee},set activeBackendKind(e){ee=e},get adCurDt(){return ts},set adCurDt(e){ts=e},get adCurMask(){return dn},set adCurMask(e){dn=e},get adFrameSerial(){return cn},set adFrameSerial(e){cn=e},get adMode(){return dr},set adMode(e){dr=e},get adSameAgain(){return ns},set adSameAgain(e){ns=e},get adSettling(){return ia},set adSettling(e){ia=e},get adSlots(){return Ke},set adSlots(e){Ke=e},get adStreamsSeen(){return rs},set adStreamsSeen(e){rs=e},get adToldSame(){return is},set adToldSame(e){is=e},get atlasPagesN(){return Vt},set atlasPagesN(e){Vt=e},get canvas(){return Q},set canvas(e){Q=e},get cb(){return Le},set cb(e){Le=e},get contextAnew(){return tf},set contextAnew(e){tf=e},get cssH(){return Gt},set cssH(e){Gt=e},get cssW(){return lr},set cssW(e){lr=e},get curH(){return Gr},set curH(e){Gr=e},get curScale(){return Dn},set curScale(e){Dn=e},get curW(){return Or},set curW(e){Or=e},get cutOn(){return Ge},set cutOn(e){Ge=e},get deviceGen(){return Bt},set deviceGen(e){Bt=e},get dirty(){return zt},set dirty(e){zt=e},get dirtyTold(){return er},set dirtyTold(e){er=e},get dirtyWhole(){return ct},set dirtyWhole(e){ct=e},get donorOfBuf(){return Wn},set donorOfBuf(e){Wn=e},get donorPlanReady(){return gs},set donorPlanReady(e){gs=e},get dpr(){return he},set dpr(e){e!==he&&uo(),he=e},get drewMissing(){return pr},set drewMissing(e){pr=e},get f32(){return c},set f32(e){c=e},get f32Gen(){return zr},set f32Gen(e){zr=e},get fallbackLocked(){return Pt},set fallbackLocked(e){Pt=e},get fastRectOn(){return Jf},set fastRectOn(e){Jf=e},get firstFrameSubmitted(){return zh},set firstFrameSubmitted(e){zh=e},get gadN(){return ss},set gadN(e){ss=e},get glassDrawn(){return $a},set glassDrawn(e){$a=e},get glassLightAngle(){return tr},set glassLightAngle(e){tr=e},get glassSlotsClock(){return Jl},set glassSlotsClock(e){Jl=e},get gn(){return Gf},set gn(e){Gf=e},get gthrough(){return mi},set gthrough(e){mi=e},get lastB(){return ls},set lastB(e){ls=e},get lastG(){return os},set lastG(e){os=e},get lastKept(){return un},set lastKept(e){un=e},get lastN(){return ja},set lastN(e){ja=e},get lastR(){return as},set lastR(e){as=e},get missing(){return Xn},set missing(e){Xn=e},get refFrameName(){return yn},set refFrameName(e){yn=e},get renderBackend(){return at},set renderBackend(e){at=e},get rendering(){return bi},set rendering(e){bi=e},get shiftCh(){return ds},set shiftCh(e){ds=e},get shiftCw(){return us},set shiftCw(e){us=e},get shiftCx(){return Ho},set shiftCx(e){Ho=e},get shiftCy(){return Vo},set shiftCy(e){Vo=e},get shiftDxPx(){return Yo},set shiftDxPx(e){Yo=e},get shiftDyPx(){return jo},set shiftDyPx(e){jo=e},get shiftHas(){return Lr},set shiftHas(e){Lr=e},get stopped(){return j},set stopped(e){j=e},get streamShows(){return ha},set streamShows(e){ha=e},get stripsOn(){return ku},set stripsOn(e){ku=e},get underIdx(){return sn},set underIdx(e){sn=e},get underNowN(){return Ji},set underNowN(e){Ji=e},get underPicked(){return Zi},set underPicked(e){Zi=e},get underRows(){return Ft},set underRows(e){Ft=e},get underRowsN(){return Zl},set underRowsN(e){Zl=e},get veil(){return ce},set veil(e){ce=e},get videoPending(){return m0},set videoPending(e){m0=e},get wgpuFramePipelinesPending(){return Nc},set wgpuFramePipelinesPending(e){Nc=e},get wgpuLayerGen(){return Wh},set wgpuLayerGen(e){Wh=e},get wgpuPipelinesPending(){return dd},set wgpuPipelinesPending(e){dd=e},get wgpuState(){return Ee},set wgpuState(e){Ee=e},get wgpuWin(){return Pe},set wgpuWin(e){Pe=e},get winActive(){return J},set winActive(e){J=e}}}function BT(e){je&&je.destroyWgpuWin(e)}function Y0(){je?je.destroyWgpuDevice():(dd=0,Nc=0)}function l2(e,t,r){return je?je.wgpuUploadRgbaTexture(e,t,r):null}function OT(e){return je?je.wgpuUploadBitmapTexture(e):null}function s2(e,t=null){return je?je.wgpuUploadStream(e,t):!1}function GT(e,t,r){return je?je.wgpuPutGlyph(e,t,r):!1}function XT(e,t,r,i,a){return je?je.wgpuAtlasPut(e,t,r,i,a):!1}function zT(e){return je?je.wgpuAtlasResizePages(e):!1}function WT(e,t,r,i,a,o){return je?je.wgpuLayerRender(e,t,r,i,a,o):0}function f2(e){return je?je.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function qT(e){return je?je.wgpuSetupPopupWindow(e):!1}function Fh(e,t){const i=(t||Ne||document).createElement("canvas");if(e){if(e.id&&(i.id=e.id),e.className&&(i.className=e.className),e.style&&i.style&&(i.style.cssText=e.style.cssText||""),e.attributes)for(const a of[...e.attributes])a&&a.name&&a.name!=="style"&&a.name!=="id"&&a.name!=="class"&&i.setAttribute(a.name,a.value);i.width=e.width,i.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(i,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(i,e),typeof e.remove=="function"&&e.remove())}return i}function KT(){if(ui&&(wd(ui),ui=0),ci=!1,Vl(),kf(),Ya){try{cancelAnimationFrame(Ya)}catch{}Ya=0}for(let e=1;e<Ze;e++){const t=ae[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,nu(t.prewarmTimer,t.prewarmIsIdle),au(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function c2(e,t,r=!1,i=J){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(gt&&gt.size>0){const a=[...gt.entries()];gt.clear(),Xr.clear();const o=[];for(const[l,f]of a){if(f&&f.el&&typeof f.el.releasePointerCapture=="function")try{f.el.releasePointerCapture(l)}catch{}f&&f.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Le&&typeof Le.pointer=="function"){const l=i>0?ae[i]:null,f=()=>{if(!(j||!Le||typeof Le.pointer!="function"))for(let s=0;s<o.length&&!(j||!Le||typeof Le.pointer!="function"||i>0&&(ae[i]!==l||!l||l.closed||l.closing));s++){const[u,d]=o[s];try{Le.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{j||i>0&&(ae[i]!==l||!l||l.closed||l.closing)||me(i,f)}):f()}}}function HT(e,t,r,i){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!i||i.byteLength<t*r*4)return null;Tt(e);const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||xc(e)?(e.deleteTexture(a),null):a):null}function Ui(e,t,r=!1){if(Pt||j)return!1;const i=ee==="webgpu",a=!!(r||di);Pt=!0,Bt++,nf(),Cu(!0,a),KT(),Y0();const o=Q;if(t&&o){if(c2(o,Ne,a,0),Mr){try{Mr.abort()}catch{}Mr=null}if(Sr){try{Sr.disconnect()}catch{}Sr=null}Q=Fh(o,Ne),ae[0]&&(ae[0].canvas=Q)}bf=!1,ud=!1,at=yu,i&&(Vt=1,Yt=[[0,0]]);try{Wa()}catch(l){return n=null,ee="none",Be=e+"+webgl2-failed",Ca("none",Be),v.stop(),Na("invar:fatal",{backend:"none",reason:Be,error:l}),!1}if(ee="webgl2",Be=e,Ca("webgl2",e),Rl(),(t||Hc.get(Q)!==Q)&&typeof Ua=="function"&&Ua(Q),i){cs(),Rs(),a1(),to.clear();for(const f of qn.values())f.prog=null,f.wgpu=null;ec=null,Kn=null,vs=null,ws=null,Es=null,ys=null,yt=null,qt=-1,Hr();for(const f of pt.values())f.tex=null,f.wgpuTex=null,f.wgpuView=null,f.uploadedGen=0,vc(f)||ml(f);const l=gc(n);for(const[f,s]of ot)if(!(s.state!==1&&!s.lostRecoverable&&!(s.state===0&&(s.bytes||s.blob||s.pdf)))){if(s.state===1&&s.cpuPixels&&s.w>0&&s.h>0&&s.w<=l&&s.h<=l&&s.cpuPixels.byteLength>=s.w*s.h*4){const u=HT(n,s.w,s.h,s.cpuPixels);if(u){s.cpuPixelsOwned&&($t=Math.max(0,$t-s.cpuPixels.byteLength)),Object.assign(s,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:Go(s.w,s.h),gamutP3:0,lostRecoverable:!1});continue}}s.gen=(s.gen||0)+1,s.cpuPixelsOwned&&s.cpuPixels&&($t=Math.max(0,$t-s.cpuPixels.byteLength)),Object.assign(s,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),Hl.delete(rt+":"+f),s.pdf?Bm(f,s):w0(f,s.bytes||s.blob,s.maxPx)}for(let f=1;f<Ze;f++){const s=ae[f];if(!s||s.closed||s.closing)continue;let u=!1;if(me(f,()=>{try{if(c2(Q,Ne,a,f),Mr){try{Mr.abort()}catch{}Mr=null}if(Sr){try{Sr.disconnect()}catch{}Sr=null}Q=Fh(Q,Ne),s.canvas=Q,Wa(),cs(),qt=-1,s.texs.clear(),Ph(),typeof Ua=="function"&&Ua(Q),u=!0}catch(d){v.log("invar popup fallback rebuild failed ("+f+"): "+d)}}),!u){Ra(s,!0);try{s.win.close()}catch{}}}tf=!0,we&&(a?queueMicrotask(()=>{!j&&we&&we(Ad,1,0)}):we(Ad,0,0))}else for(const l of pt.values())l.shown&&!l.tex&&!vc(l)&&ml(l);return Na("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Bt}),ct=!0,it=!1,v.requestFrame(),!0}function kh(e,t){n=null,ee="none",Be=e,Ca("none",Be),v.stop(),Na("invar:fatal",{backend:"none",reason:Be,error:t})}let af=null;function u2({warmPipelines:e=!1}={}){if(j)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(af)return e!==!0?af:af.then(async i=>j?{backend:"none",fallbackReason:"stopped"}:ee==="webgpu"&&Ee&&Ee.backend?(await Ee.backend.warmCorePipelines({requireKind0:!0}),j?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Be}):i);if(ee!=="pending")return e===!0&&ee==="webgpu"&&Ee&&Ee.backend?Ee.backend.warmCorePipelines({requireKind0:!0}).then(()=>j?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Be}):Promise.resolve({backend:ee,fallbackReason:Be});const t=(async()=>{const i=++Bt,a=Bc();if(a==="webgpu"&&!Pt){const w=_d();w&&(Pt=!0,Be=w)}if(a!=="webgpu"||Pt){if(nf(),ee==="pending"){try{Wa()}catch(w){const y=Be?Be+"+webgl2-failed":"webgl2-failed";throw kh(y,w),w}Ca("webgl2",Be),Be&&Na("invar:backend",{backend:"webgl2",fallbackReason:Be,gen:Bt})}return j?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Be}}if(!V0()){if(!Ui("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Be}}const l=Br||o2(),f=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(j)return f&&f.device&&Nr(f.device),{backend:"none",fallbackReason:"stopped"};if(Pt||Bt!==i)return f&&f.device&&Nr(f.device),{backend:ee,fallbackReason:Be};if(!f||!f.ok||!je){if(f&&f.device&&Nr(f.device),!Ui(f&&f.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Be}}const{device:s,surfFmt:u}=f;let d=null;try{d=i_(Q).getContext("webgpu")}catch{d=null}if(!d){if(Nr(s),!Ui("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Be}}bf=!0;let p=null,_=null;const m=typeof s.pushErrorScope=="function"&&typeof s.popErrorScope=="function";let h=!1;const g=s.lost&&typeof s.lost.then=="function"?s.lost.then(w=>({lost:!0,info:w})):new Promise(()=>{});try{m&&(s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory"),s.pushErrorScope("internal"),h=!0),d.configure({device:s,format:u,alphaMode:"premultiplied",usage:r2}),ud=!0;const w=s.createCommandEncoder();if(s.queue.submit([w.finish()]),h){h=!1;let y=null;const E=new Promise(k=>{y=k,rf=k}),A=Number(v.env("INVAR_WEBGPU_TIMEOUT_MS")),R=Number.isFinite(A)&&A>0?A:3e3;let M=0;const F=new Promise(k=>{M=setTimeout(()=>{M=0,k({timedOut:!0})},R)}),S=Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]);S.catch(()=>{});try{const k=await Promise.race([S.then(P=>({errs:P})),g,E,F]);if(!(k&&k.cancelled)){if(k&&k.timedOut)p="wgpu-init-scope-timeout";else if(k&&k.lost)_="wgpu-lost-before-frame:"+(k.info&&k.info.reason||"unknown");else if(k&&k.errs){const P=k.errs.find(Boolean);P&&(p="wgpu-init-scope-error:"+(P.message||String(P)))}}}finally{M&&(clearTimeout(M),M=0),rf===y&&(rf=null)}}}catch{h&&(h=!1,Promise.all([s.popErrorScope(),s.popErrorScope(),s.popErrorScope()]).catch(()=>{})),p="wgpu-configure-error"}if(j)return Nr(s),{backend:"none",fallbackReason:"stopped"};if(Pt||Bt!==i)return Nr(s),{backend:ee,fallbackReason:Be};if(p||_){if(Nr(s),!Ui(p||_,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Be}}const b=i;let x=null;try{fd=Math.min(256,(s.limits&&s.limits.maxTextureArrayLayers)|0||256),x=je.createWebGPUBackend(f)}catch{if(Nr(s),!Ui("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:ee,fallbackReason:Be}}Ee=x.state,l&&l.device===s&&(l.device=null),Pe={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},ae[0]&&(ae[0].wgpuWin=Pe),at=x,go=!1,Qe=0,s.lost&&typeof s.lost.then=="function"&&s.lost.then(w=>{j||s.__invarDestroyed||w&&w.reason==="destroyed"||Bt!==b||ee!=="webgpu"||me(0,()=>Ui("wgpu-device-lost:"+(w&&w.reason||"unknown"),!0))}).catch(()=>{}),Ca("webgpu",null),Rl(),Na("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Bt});for(const w of pt.values())w.shown&&!w.wgpuTex&&!vc(w)&&ml(w);return e===!0?await x.warmCorePipelines({requireKind0:!0}):e!=="none"&&x.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),j?{backend:"none",fallbackReason:"stopped"}:{backend:ee,fallbackReason:Be}})();af=t;const r=()=>{af===t&&(af=null)};return t.then(r,r),t}v.run=(e,t,r,i,a,o)=>{document.title=e,Q=document.getElementById("c"),Fi&&Q&&Q.style&&(Q.style.zIndex="1"),Je=document.getElementById("ime"),Je&&Je.style&&(Je.style.whiteSpace="pre",Je.style.overflowWrap="normal",Je.style.pointerEvents="none",Je.style.tabSize="8"),Tr=Fb(document,Je),ks("graphics");let f=Bc()==="webgpu"&&!Pt,s=null;if(f){const d=_d();d?(Pt=!0,Be=d,f=!1,s=d):V0()||(Pt=!0,Be="wgpu-unsupported",f=!1,s="wgpu-unsupported")}let u=null;if(!f){nf();try{Wa()}catch(d){kh(s?s+"+webgl2-failed":"webgl2-failed",d);return}Ca(at.kind,Be),Be&&Na("invar:backend",{backend:"webgl2",fallbackReason:Be,gen:Bt});for(const d of pt.values())d.shown&&!d.tex&&!vc(d)&&ml(d)}Pb(),Me.size&&Pm(),eR(),ae[0]={wid:0,win:window,closed:!1,closing:!1,wake:Td,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:Mr,rebindCanvasEl:Ua,activePointers:gt},window.addEventListener("pagehide",()=>{for(let d=1;d<Ze;d++){const p=ae[d];if(p&&!p.closed){Ra(p,!1);try{p.win.close()}catch{}}}}),ad=0,Le={frame:t,pointer:r,wheel:i,key:(d,p)=>{ad=p,a(d,p)},text:o},window.__mb=Le,Md(),ks("firstFrame"),f?(u=u2({warmPipelines:!1}).catch(d=>(v.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([Ox,u]).then(()=>{j||ee==="none"||ee==="pending"||(Fo=!0,v.requestFrame())})):Ox.then(()=>{j||ee==="none"||(Fo=!0,v.requestFrame())})};const VT=17,d2=new Map;function YT(e){Object.assign(e,{canvas:Q,gl:n,vs:li,vsAd:Sn,prog:sd,progs:At,progFlat:Da,ufVp:uf,progRect:Ni,urVp:df,urScale:pf,urTop:mf,urBlur:hf,progGen:mt,progNow:st,postProgs:Ii,adProg:_i,adPeakProg:gi,vao:Bi,quadBuf:Cc,instTex:Fn,instTexRows:Pl,blCompTex:Ul,glBound:_f,maxTex2d:$i,atlasTex:yr,standTex:Ae,ta:Je,pw:Tr,U:bd,ADU:fn,ADPU:ea,extParallel:Cl,pvs:Nl,progsAll:Il,glGen:nn,prewarmQueued:La,prewarmTimer:Oi,prewarmIsIdle:Pa,prewarmInFlight:ke,prewarmPlan:Ce,prewarmPolls:jt,prewarmNeedIdle:Gi,prewarmTarget:kn,shaderWaitRaf:It,shaderWaitStart:or,shaderWaitReadyCount:Mo,shaderWaitHidden:Xi,shaderDeferred:Mt,presentedOnce:So,lastPresentAt:gf,startNeededGen:an,startNeededScale:zi,startNeededPending:Ot,pendingFences:Ia,pendingProgs:xt,pendingFlat:tn,pendingRect:rn,pendingPostProgs:Ir,pendingAd:Rr,pendingAdPeak:Ar,cssW:lr,cssH:Gt,dpr:he,curW:Or,curH:Gr,curScale:Dn,rectLeft:vf,rectTop:wf,rectValid:Wi,sizeDirty:Ol,sizeObserver:Sr,lv:ye,lvW:Yi,lvH:ji,bdTex:dt,lensLv:bt,lensW:Nn,lensH:In,lensOx:Xo,lensOy:zo,lensVpW:qa,lensVpH:Ka,lensPh:Ha,blTex:ln,blFb:Dr,blW:Cf,blH:Nf,blPy:De,blPyW:Bn,blPyH:On,blPyCache:ur,glassSlots:vt,glassSlotsClock:Jl,glassFrameSeq:Va,adTex:ta,adFb:ra,adPeakTex:na,adPeakFb:Wo,adCur:qo,adSlots:Ke,veil:ce,adLastTime:es,adFrameSerial:cn,adSettling:ia,adRaf:Ya,adStreamsSeen:rs,adSameAgain:ns,lastN:ja,lastR:as,lastG:os,lastB:ls,lastKept:un,f32:c,cv:Re,cv2:nt,cvOk:it,ufVpW:qf,ufVpH:Kf,target:$e,dirty:zt,dirtyWhole:ct,dirtyTold:er,shiftHas:Lr,shiftCx:Ho,shiftCy:Vo,shiftCw:us,shiftCh:ds,shiftDxPx:Yo,shiftDyPx:jo,missing:Xn,drewMissing:pr,cutOn:Ge,glassLightAngle:tr,uploadedFor:qt,imeActive:Tn,composing:jr,compHasData:Pi,imeEnding:wa,imeWire:Ys,imeX:js,imeY:O0,imeH:G0,imePendingPos:ti,taHad:Ea,imeKind:po,viewLayer:Fi,under:pa,coverBoxes:$n,takePresses:Js,doc:Ne,hostWin:fi,glassIdle:fs,wgpuWin:Pe,canvasAbort:Mr,rebindCanvasEl:Ua,activePointers:gt,surfaceGamutP3:Qe,glGamutApplied:_o,wgpuGamutApplied:go})}function jT(e){({canvas:Q,gl:n,vs:li,vsAd:Sn,prog:sd,progs:At,progFlat:Da,ufVp:uf,progRect:Ni,urVp:df,urScale:pf,urTop:mf,urBlur:hf,progGen:mt,progNow:st,postProgs:Ii,adProg:_i,adPeakProg:gi,vao:Bi,quadBuf:Cc,instTex:Fn,instTexRows:Pl,blCompTex:Ul,glBound:_f,maxTex2d:$i,atlasTex:yr,standTex:Ae,ta:Je,pw:Tr,U:bd,ADU:fn,ADPU:ea,extParallel:Cl,pvs:Nl,progsAll:Il,glGen:nn,prewarmQueued:La,prewarmTimer:Oi,prewarmIsIdle:Pa,prewarmInFlight:ke,prewarmPlan:Ce,prewarmPolls:jt,prewarmNeedIdle:Gi,prewarmTarget:kn,shaderWaitRaf:It,shaderWaitStart:or,shaderWaitReadyCount:Mo,shaderWaitHidden:Xi,shaderDeferred:Mt,presentedOnce:So,lastPresentAt:gf,startNeededGen:an,startNeededScale:zi,startNeededPending:Ot,pendingFences:Ia,pendingProgs:xt,pendingFlat:tn,pendingRect:rn,pendingPostProgs:Ir,pendingAd:Rr,pendingAdPeak:Ar,cssW:lr,cssH:Gt,dpr:he,curW:Or,curH:Gr,curScale:Dn,rectLeft:vf,rectTop:wf,rectValid:Wi,sizeDirty:Ol,sizeObserver:Sr,lv:ye,lvW:Yi,lvH:ji,bdTex:dt,lensLv:bt,lensW:Nn,lensH:In,lensOx:Xo,lensOy:zo,lensVpW:qa,lensVpH:Ka,lensPh:Ha,blTex:ln,blFb:Dr,blW:Cf,blH:Nf,blPy:De,blPyW:Bn,blPyH:On,blPyCache:ur,glassSlots:vt,glassSlotsClock:Jl,glassFrameSeq:Va,adTex:ta,adFb:ra,adPeakTex:na,adPeakFb:Wo,adCur:qo,adSlots:Ke,veil:ce,adLastTime:es,adFrameSerial:cn,adSettling:ia,adRaf:Ya,adStreamsSeen:rs,adSameAgain:ns,lastN:ja,lastR:as,lastG:os,lastB:ls,lastKept:un,f32:c,cv:Re,cv2:nt,cvOk:it,ufVpW:qf,ufVpH:Kf,target:$e,dirty:zt,dirtyWhole:ct,dirtyTold:er,shiftHas:Lr,shiftCx:Ho,shiftCy:Vo,shiftCw:us,shiftCh:ds,shiftDxPx:Yo,shiftDyPx:jo,missing:Xn,drewMissing:pr,cutOn:Ge,glassLightAngle:tr,uploadedFor:qt,imeActive:Tn,composing:jr,compHasData:Pi,imeEnding:wa,imeWire:Ys,imeX:js,imeY:O0,imeH:G0,imePendingPos:ti,taHad:Ea,imeKind:po,viewLayer:Fi,under:pa,coverBoxes:$n,takePresses:Js,doc:Ne,hostWin:fi,glassIdle:fs,wgpuWin:Pe,canvasAbort:Mr,rebindCanvasEl:Ua,activePointers:gt,surfaceGamutP3:Qe,glGamutApplied:_o,wgpuGamutApplied:go}=e)}function Dh(e){if(e===J)return!0;const t=ae[e],r=ae[J];return!t||!r||e!==0&&t.closed?!1:(YT(r),jT(t),J=e,!0)}function me(e,t){if(e===J)return t();const r=J;if(Dh(e))try{return t()}finally{Dh(r)}}const Rn=()=>J===0||!ae[0]?n:ae[0].gl,vo=e=>{const t=e>0&&e<Ze?ae[e]:null;return t&&!t.closed&&!t.closing?t:null},p2=()=>ft<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function m2(e,t,r,i,a){if(!e||!t||r<=0||i<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),a===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a);let f=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(f=new Uint8Array(r*i*4),e.readPixels(0,0,r,i,e.RGBA,e.UNSIGNED_BYTE,f)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),f}function Lh(){const e=n.createTexture();return e?(n.bindTexture(n.TEXTURE_2D,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),e):null}function $T(e,t,r){if(!e||!n)return null;let i=e.texs.get(t);if(t>gr&&t<=ve){if(!r.shown)return null;const p=r.shownGen||0;if(i&&i.gen===p)return i.tex;if(n.isContextLost&&n.isContextLost())return null;if(n.activeTexture(n.TEXTURE1),!i){const _=Lh();if(!_)return null;i={tex:_,gen:-1},e.texs.set(t,i)}return n.bindTexture(n.TEXTURE_2D,i.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,r.shown),i.gen=p,i.gamutP3=n.unpackColorSpace==="display-p3"?1:0,i.tex}if(i)return i.tex||null;if(n.isContextLost&&n.isContextLost())return null;const a=t<=gr?r.gamutP3?1:0:r.gamutP3,o=m2(ae[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=gc(n);let f=r.w,s=r.h,u=o;if(f>l||s>l){const p=l/Math.max(f,s);f=Math.max(1,Math.min(l,Math.round(r.w*p))),s=Math.max(1,Math.min(l,Math.round(r.h*p)));const _=n,m=r.tex,h={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:a};e.texs.set(t,h);const g=()=>!e.closed&&e.texs.get(t)===h&&Ja(t)===r&&r.tex===m;return Nm(o,r.w,r.h,f,s,g).then(b=>{if(!b||!g()){e.texs.get(t)===h&&e.texs.delete(t);return}const x=e.gl||_;if(!x||x.isContextLost&&x.isContextLost()){e.texs.get(t)===h&&e.texs.delete(t);return}try{x.activeTexture(x.TEXTURE1),Tt(x);const w=x.createTexture();if(!w){e.texs.get(t)===h&&e.texs.delete(t);return}if(x.bindTexture(x.TEXTURE_2D,w),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),x.pixelStorei(x.UNPACK_ALIGNMENT,4),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,f,s,0,x.RGBA,x.UNSIGNED_BYTE,b),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MAG_FILTER,x.LINEAR),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE),x.texParameteri(x.TEXTURE_2D,x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE),x.generateMipmap(x.TEXTURE_2D),xc(x)||x.isContextLost&&x.isContextLost()){x.deleteTexture(w),e.texs.get(t)===h&&e.texs.delete(t);return}if(h.tex=w,h.pending=!1,e.cvOk=!1,e.glassSlots){const y=Math.fround(t);for(let E=0;E<en;E++)Ko(e.glassSlots[E],y)&&(e.glassSlots[E].valid=!1,e.glassSlots[E].refs=null)}v.requestFrame()}catch{e.texs.get(t)===h&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===h&&e.texs.delete(t)}),null}n.activeTexture(n.TEXTURE1),Tt(n);const d=Lh();return d?(n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,f,s,0,n.RGBA,n.UNSIGNED_BYTE,u),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.generateMipmap(n.TEXTURE_2D),xc(n)||n.isContextLost&&n.isContextLost()?(n.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:a}),d)):null}function wo(e){if(!Ut)return;const t=Math.fround(e),r=[];for(let i=1;i<Ze;i++){const a=ae[i];if(!a||a.closed||a.closing)continue;let o=!!(a.texs&&a.texs.has(e));if(!o){const l=i===J?vt:a.glassSlots;if(l){for(let f=0;f<l.length;f++)if(Ko(l[f],t)){o=!0;break}}}if(!o){const l=i===J?Pe:a.wgpuWin;if(l&&l.glassSlots){for(let f=0;f<l.glassSlots.length;f++)if(Ko(l.glassSlots[f],t)){o=!0;break}}}o&&r.push(i)}Eo(e),pn(e);for(let i=0;i<r.length;i++){const a=r[i];if(a===J)it=!1,ur=null,Pe&&(Pe.blPyCache=null);else{const o=ae[a];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function Eo(e){if(Ut)for(let t=1;t<Ze;t++){const r=ae[t],i=r&&r.texs.get(e);if(i&&(r.texs.delete(e),i.tex))try{(t===J?n:r.gl).deleteTexture(i.tex)}catch{}}}function Ph(){if(!(!ae[0]||!ae[0].atlasTex||!yr))for(let e=0;e<Yt.length&&e<Vt;e++){const[t,r]=Yt[e];if(!t||!r)continue;const i=m2(ae[0].gl,ae[0].atlasTex,t,r,e);i&&(n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D_ARRAY,yr),n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,n.RGBA,n.UNSIGNED_BYTE,i))}}function Ra(e,t){if(e.closed)return;J===e.wid&&Dh(0),e.closed=!0;for(const[i,a]of Ds)a.owner===e.wid&&Ds.delete(i);Ut--;try{const i=e.win.innerWidth,a=e.win.innerHeight;e.role&&i>0&&a>0&&d2.set(e.role,{w:i,h:a,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,Wb(e),e.wgpuWin&&(BT(e.wgpuWin),e.wgpuWin=null);for(const i of e.texs.values())if(i.tex)try{e.gl.deleteTexture(i.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const a of[e.atlasTex,e.standTex])a&&r.deleteTexture(a);for(const a of e.lv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.lensLv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blPy||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blTex||[])a&&r.deleteTexture(a);for(const a of e.blFb||[])a&&r.deleteFramebuffer(a);for(const a of e.glassSlots||[])a.bt&&(r.deleteFramebuffer(a.bfb),r.deleteTexture(a.bt));for(const a of e.adFb||[])a&&r.deleteFramebuffer(a);for(const a of e.adTex||[])a&&r.deleteTexture(a);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const a of e.progs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.postProgs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.pendingProgs||[])on(a,r);for(const a of e.pendingPostProgs||[])on(a,r);Df(e.pendingFences,r);for(const a of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])on(a,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){on(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const a of e.veil.fb)a&&r.deleteFramebuffer(a);for(const a of e.veil.tex)a&&r.deleteTexture(a)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const a of e.vsAd.values())r.deleteShader(a);const i=r.getExtension("WEBGL_lose_context");i&&i.loseContext()}catch{}nu(e.prewarmTimer,e.prewarmIsIdle),au(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(oi).fill(null),postProgs:new Array(Mn+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Mn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(oi).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:ld(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:lp(),veil:xu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(L),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const i of Me.values())i.wid===e.wid&&(dl(i)&&Ls(i),i.clip.remove(),i.layer=null,i.seen=null,i.kind===3&&i.port&&(i.port.close(),i.port=null));if(Mi(),!t){ae[e.wid]===e&&(ae[e.wid]=null),v.tellState&&v.tellState();return}queueMicrotask(()=>{ae[e.wid]===e&&(ae[e.wid]=null),we&&we(VT,e.wid,-1),v.tellState&&v.tellState(),v.requestFrame()})}function QT(){for(let e=1;e<Ze;e++){const t=ae[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){Ra(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>h2(t,r))}}}function h2(e,t){if(e.pending=!1,e.raf=0,!(j||e.closed||e.closing)){if(e.win.closed){Ra(e,!0);return}!Fo||!Le||window.__done!==void 0||me(e.wid,()=>{Md(),di=!0,Eb();const r=a_(bh(t,e.win),e.frame);e.wake.at=-1,Ga=r;try{Le.frame(lr,Math.max(1,Gt),he,r)}finally{Ga=-1,di=!1}})}}function JT(e){if(!p2()||!ae[0]||!Le||ee==="pending"||ee==="none")return 0;let t=1;for(;t<Ze&&ae[t];)t++;if(t>=Ze)return 0;let r={};if(e.startsWith("{"))try{const S=JSON.parse(e);S&&typeof S=="object"&&(r=S)}catch{}if(r&&r.overlay===!0)return 0;const i=S=>typeof S=="number"&&S>0&&Number.isFinite(S)?Math.round(S):0,a=typeof r.role=="string"?r.role:"",o=a?d2.get(a):null,l=o?o.w:i(r.w)||Math.round(lr||900),f=o?o.h:i(r.h)||Math.round(Gt||700),s=i(r.minW),u=i(r.minH);let d=o?o.left:null,p=o?o.top:null;for(let S=1;S<Ze;S++){const k=vo(S);if(!(!k||!a||k.role!==a))try{d=k.win.screenX+28,p=k.win.screenY+28}catch{}}const _=d===null||p===null?"":`,left=${Math.round(d)},top=${Math.round(p)}`;let m=null;try{m=window.open("about:blank","",`popup=yes,width=${l},height=${f}${_}`)}catch{m=null}if(!m)return 0;let h=null;try{h=m.document}catch{h=null}if(!h||!h.body){try{m.close()}catch{}return 0}const g=ae[0],b=document;let x="";try{x=window.getComputedStyle(b.body).backgroundColor||""}catch{x=""}h.title=String(r.title||b.title||"");const w=h.createElement("style");w.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${x||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(h.head||h.documentElement).appendChild(w);const y=h.createElement("canvas"),E=h.createElement("textarea"),A=J===0?Je:g.ta;for(const S of A&&A.attributes?[...A.attributes]:[])S.name!=="id"&&S.name!=="style"&&E.setAttribute(S.name,S.value);h.body.appendChild(y),h.body.appendChild(E);const R=Fb(h,E),M={wid:t,win:m,role:a,minW:s,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:y,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(oi).fill(null),postProgs:new Array(Mn+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(Mn+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(oi).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:E,pw:R,U:{},cssW:0,cssH:0,dpr:m.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:ld(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:lp(),veil:xu(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(L*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeEnding:null,imeWire:null,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:h,hostWin:m,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};ae[t]=M,Ut++;let F=!1;if(me(t,()=>{try{if(ee==="webgpu"){if(!qT(M))throw new Error("WebGPU popup context setup failed")}else Wa(),Ph();Pb(m,t),ZT(M),F=!0}catch(S){v.log("window "+t+": "+S)}}),!F){Ra(M,!1);try{m.close()}catch{}return 0}return v.tellState&&v.tellState(),v.requestFrame(),t}function ZT(e){const t=e.win,r=e.wid,i=l=>{lf=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,i,{capture:!0,passive:!0});t.addEventListener("blur",()=>{lf=0});const a=()=>{v.tellState&&v.tellState()};t.addEventListener("focus",a),t.addEventListener("blur",a);try{e.doc.addEventListener("visibilitychange",a)}catch{}Ta===1&&zb(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(j0=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),f=Math.max(0,e.minH-t.innerHeight);if(l||f)try{t.resizeBy(l,f)}catch{}}),t.addEventListener("message",Dx),t.addEventListener("message",Lx);const o=()=>{e.closed||Ra(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const of=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};v.windowsNow=()=>{let e=of(document);for(let t=1;t<Ze;t++){const r=vo(t);r&&(e|=of(r.doc))}return e},v.windowsSaid=()=>{let e=String(of(document));for(let t=1;t<Ze;t++){const r=vo(t);r&&(e+=","+t+":"+of(r.doc))}return e},v.windows=(e,t,r)=>{if(e===0)return p2()?1:0;if(e===1)return JT(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const i=vo(t);if(!i)return 0;if(i.win.closed)return Ra(i,!0),0;try{i.win.focus()}catch{}return 1}if(e===3){const i=vo(t);return i?(i.closing=!0,queueMicrotask(()=>{Ra(i,!1);try{i.win.close()}catch{}}),1):0}if(e===4)return J;if(e===5){const i=t<0?J:t,a=String(r||"");if(i===0)return document.title=a,1;const o=vo(i);if(!o)return 0;try{o.doc.title=a}catch{return 0}return 1}if(e===8){if(t===0)return 8|of(document);const i=vo(t);return i?8|of(i.doc):0}return 0};let lf=0,j0=null,Uh=0;const Ch=new Map;v.modsHeld=()=>lf,v.nonModKeysHeld=()=>{let e=0;for(const t of Ch.values())e+=t.size;return e},v.nonModKeyDownSeq=()=>Uh;let sf=null,_2="0,0,0,0",g2=!1;function $0(){if(!sf&&document.body&&document.body.appendChild){sf=document.createElement("div");const f=sf.style;f.position="fixed",f.left=f.top="0",f.width=f.height="0",f.visibility="hidden",f.pointerEvents="none",f.paddingTop="env(safe-area-inset-top, 0px)",f.paddingRight="env(safe-area-inset-right, 0px)",f.paddingBottom="env(safe-area-inset-bottom, 0px)",f.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(sf)}if(!sf||!window.getComputedStyle)return;const e=window.getComputedStyle(sf),t=f=>{const s=parseFloat(f);return s>0?s:0},r=t(e.paddingTop),i=t(e.paddingRight),a=t(e.paddingLeft),o=J0()>0?0:t(e.paddingBottom),l=[r,o,a,i].join(",");l!==_2&&(_2=l,v.post("system",JSON.stringify({bars:{top:r,bottom:o,left:a,right:i}})))}v.barsNow=$0;const x2=()=>location.pathname+location.search+location.hash;v.historyLocation=x2,v.historyPush=e=>{history.pushState(null,"",e)},v.historyReplace=e=>{history.replaceState(null,"",e)},v.historyBack=()=>{history.back()},v.setPageTitle=e=>{document.title=e},v.loadedTitle=()=>A2,v.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function eR(){const e=i=>{lf=(i.shiftKey?1:0)|(i.ctrlKey?2:0)|(i.altKey?4:0)|(i.metaKey?8:0)};for(const i of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(i,e,{capture:!0,passive:!0});const t=()=>{lf=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",i=>{i.key==="Escape"&&!i.isComposing&&i.keyCode!==229&&!i.defaultPrevented&&(j0=i,i.preventDefault())},{capture:!0});const r=()=>{$0()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{v.post("history",JSON.stringify({location:x2()}))}),g2=!0,$0()}v.renderInit=(e,t,r)=>{Bt++,nf(),Y0(),bi=!0,Q=document.getElementById("c"),bf&&Q&&(Q=Fh(Q,Ne),ae[0]&&(ae[0].canvas=Q)),Fi&&Q&&Q.style&&(Q.style.zIndex="1"),bf=!1,ud=!1,lr=e,Gt=t,he!==r&&uo(),he=r,Q.width=Math.round(e*r),Q.height=Math.round(t*r),Q.style.width=e+"px",Q.style.height=t+"px",Pt=!0,at=yu;try{Wa()}catch(i){throw kh("webgl2-failed",i),i}Ca(at.kind,null)},v.renderInitAsync=async(e,t,r,i)=>{bi=!0,Q=document.getElementById("c"),Fi&&Q&&Q.style&&(Q.style.zIndex="1"),lr=e,Gt=t,he!==r&&uo(),he=r,Q.width=Math.round(e*r),Q.height=Math.round(t*r),Q.style.width=e+"px",Q.style.height=t+"px",ee==="webgpu"&&Pe&&(Pe.cvOk=!1,Pe.swapOk=!1,un=!1);const a=i&&i.warmPipelines!==void 0?i.warmPipelines:!0;return u2({warmPipelines:a})},v.renderPixels=()=>at.readCanvasRgba(),v.renderPixelsAsync=async()=>at.kind==="webgpu"&&typeof at.readCanvasRgbaAsync=="function"?at.readCanvasRgbaAsync():at.readCanvasRgba(),v.renderInfo=()=>at.info(),v.renderGrabOf=(e,t,r,i)=>{const a=i*L,o=c;c=new Float32Array(a+L),c.set(e.subarray(0,a));try{const l=Qo(t,r,i);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{c=o}};let yo=!1,Q0=!1,b2=null;v.keyCatch=e=>{yo=(e&-5)!==0,Q0=(e&4)!==0},v.setKeyPhysical=e=>{b2=e};function J0(){if(J!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Gt-e.height-e.offsetTop;return t>=1?t:0}v.imeInset=J0;const v2=1<<30,Nh=32<<20,tR=16*1024*1024,ri=new Map;let rR=1;const nR=e=>e&&e.length<=Nh?e:"";let kc=null;const Ci=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function iR(e){if(e.type==="image/png")return e.size<=v2?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>Nh)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>tR)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const i=await new Promise(a=>r.toBlob(a,"image/png"));return i?i.size<=v2?[1,new Uint8Array(await i.arrayBuffer())]:[2,null]:[3,null]}v.clipRead=()=>{const e=rR++,t={state:0,text:"",html:"",picture:0,png:new Uint8Array(0),files:[]};ri.set(e,t);const r=kc;return kc=null,(async()=>{const i=navigator.clipboard;try{if(r){t.text=r.text,t.html=r.html;for(const a of r.files)a.size>1024*1024*1024||t.files.push([a.name||(a.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await a.arrayBuffer())])}else if(i&&i.read)for(const a of await i.read()){if(a.types.includes("text/plain")&&(t.text=await(await a.getType("text/plain")).text()),a.types.includes("text/html"))try{const l=await a.getType("text/html");l.size<=Nh&&(t.html=await l.text())}catch{}const o=a.types.find(l=>l.startsWith("image/"));if(o)try{const[l,f]=await iR(await a.getType(o));t.picture=l,f&&(t.png=f)}catch{t.picture=3}break}else i&&i.readText&&(t.text=await i.readText())}catch{if(!r&&!t.text&&!t.picture&&i&&i.readText)try{t.text=await i.readText()}catch{}}t.state=1,qe(J2,e,1),v.requestFrame()})(),e},v.clipState=e=>ri.has(e)?ri.get(e).state:-1,v.clipPicture=e=>(ri.get(e)||{}).picture||0,v.clipText=e=>(ri.get(e)||{}).text||"",v.clipHtml=e=>(ri.get(e)||{}).html||"",v.clipPng=e=>(ri.get(e)||{}).png||new Uint8Array(0),v.clipFiles=e=>(ri.get(e)||{}).files?.length||0,v.clipFileName=(e,t)=>(ri.get(e)||{}).files?.[t]?.[0]||"",v.clipFile=(e,t)=>(ri.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),v.clipEnd=e=>{ri.delete(e)},v.clipSet=(e,t,r)=>{const i=navigator.clipboard;if(!i)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&i.write?i.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):i.writeText?i.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let To=null,Ih=!1;v.keepAwake=e=>{Ih=!!e,e&&!To&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Ih){t.release();return}To=t,t.addEventListener("release",()=>{To===t&&(To=null)})}).catch(()=>{}):!e&&To&&(To.release().catch(()=>{}),To=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Ih&&!To&&v.keepAwake(!0)}),v.haptic=()=>{},globalThis.__mbhost=v,Oc()&&V0()&&o2()})();
