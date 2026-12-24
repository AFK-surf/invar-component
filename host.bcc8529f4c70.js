(()=>{const Cg='-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", sans-serif',Ug='"Songti SC", "Noto Serif CJK SC", "Source Han Serif SC", SimSun, serif',Ng='ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace, "PingFang SC", "Noto Sans CJK SC"',Pc=typeof document<"u"&&document.currentScript&&document.currentScript.src?String(document.currentScript.src):"",q0=new URLSearchParams(location.search),v={},Ig=typeof document<"u"?String(document.title||"").trim():"";let jm=null,W0=null;const Cc=new Map,Bg=e=>(W0?W0.get(e):null)??q0.get(e)??"";v.env=e=>{const t=typeof location<"u"?location.search:"";t!==jm&&(jm=t,W0=t?new URLSearchParams(t):null,Cc.clear());const r=String(e);if(Cc.has(r))return Cc.get(r);const n=Bg(r);return Cc.set(r,n),n};let Ae=null,X0=0;const vs=13,si=20,bs=21,qr=22,K0=qr+1,ci=qr+2,Uc=[0,2,7,11,si],Ko=[];Uc.forEach((e,t)=>{Ko[e]=ci+1+t});const Gn=ci+1+Uc.length,un=8,Wr=32,Ho=(e,t)=>{const r=-e[t+23],n=Math.floor(r/4096);return[e[t+21],e[t+22],Math.max(n,1),Math.max(r-n*4096,1)]};function H0(){return Array.from({length:Wr},()=>({bt:null,bfb:null,bw:0,bh:0,bf:0,gamutP3:0,under:null,underN:0,picked:0,grab:null,key:null,valid:!1,used:0,lastFrame:0}))}let j,i,zn,dn,V0,vt=new Array(Gn).fill(null),fi,ws,xa,ys,Es,Ts,Rs,Tt=0,st=null,va=new Array(un+1).fill(null),ba,Nc,mn,Vo=0,Yo,As=null,ur,Te,at,Ar,dr=1,Bt=[[0,0]],Y0=256,Ms=null,jo=null,$o=!1,pn=null,hn=null,_n=new Array(un+1).fill(null),Mr=null,kr=null,Xr=0,ui=!1,wa=0,di=!1,ye=null,Fe=null,Ot=0,ya=!1,gn=null,St=0,Yt=0,$i=0,Ea=!1,bt=!1,Qi=!1,ks=0,j0=null,Qo=!1;const Ss=new Set;let te="pending",Pe=null,Ft=0,Rt=!1,Fs=!1,$0=!1,$m=!1,ge=null,Re=null,Q0=0,Ic=0,Sr=null,Qm=0,Gt=0;const Og=64*1024*1024;let mr=null,mi=null,ut=new Map,J0=!1,Bc=null,Z0=!1;v.ready=new Promise(e=>{Bc=e});function Gg(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;if(e.userAgentData&&e.userAgentData.mobile===!0)return!0;const t=String(e.userAgentData&&e.userAgentData.platform||""),r=String(e.platform||""),n=String(e.userAgent||""),a=/iphone|ipad|ipod|ios|ipados|android|mobile/i,o=/\btablet\b(?!\s*pc)/i;if(a.test(t)||a.test(r)||a.test(n)||o.test(t)||o.test(r)||o.test(n))return!0;const l=Number(e.maxTouchPoints)||0;return!!((/mac/i.test(t)||/mac/i.test(r)||/macintosh/i.test(n))&&l>1||!/win|mac/i.test(t+" "+r+" "+n)&&l>0&&typeof window<"u"&&typeof window.orientation=="number"||/^linux\s+(?:armv|aarch64)/i.test(r)&&/x86_64/i.test(n)&&l>1)}catch{return!1}}function zg(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/applewebkit/i.test(t)&&!/chrome|chromium|crios|edg|opr|opera|firefox|fxios|electron/i.test(t):!1}catch{return!1}}function Jm(){try{const e=typeof window<"u"&&window.navigator||(typeof navigator<"u"?navigator:null);if(!e)return!1;const t=String(e.userAgent||"");return t?/ipad|iphone|ipod/i.test(t)||/macintosh/i.test(t)&&Number(e.maxTouchPoints||0)>1?!0:/applewebkit/i.test(t)&&!/chrome|chromium|edg|opr|opera|firefox|electron/i.test(t):!1}catch{return!1}}function eu(){return String(v.env("INVAR_WEB_BACKEND")||"").trim().toLowerCase()}function tu(){const e=eu();return e&&e!=="auto"?null:Gg()?"wgpu-mobile-fallback":zg()?"wgpu-safari-fallback":null}function Oc(){const e=eu();return!e||e==="auto"?"webgpu":e}function Gc(){return Oc()==="webgpu"&&!tu()&&!Rt}function ct(){return te==="webgpu"&&!!(ge&&!ge.lost&&ge.device)}function pi(e,t=null){if(te=e,Pe=t,!Z0&&(Z0=!0,Bc)){const r=Bc;Bc=null,r({backend:te,fallbackReason:Pe})}}function hi(e,t){try{if(typeof window<"u"&&typeof window.dispatchEvent=="function"){const r=e==="invar:fatal",n=typeof CustomEvent=="function"?new CustomEvent(e,{detail:t,cancelable:r}):{type:e,detail:t,cancelable:r};window.dispatchEvent(n)}}catch{}}let xn=-1,_i=0,Lt=[],gi=[],Be,ru=!1,nu=!1,At=new Array(Gn).fill(null),Kr=0,Hr=0,qn=1;const vn=()=>Kr||j.width,bn=()=>Hr||j.height,Wn=()=>qn||oe;let au={},jt=0,Dt=0,oe=1,Ls=0,Ds=0,Ta=!1,Ce=typeof document<"u"?document:null,Xn=window;const He=16,J=new Array(He).fill(null);let Q=0,Fr=0,Jo=!0,pr=null;const D=64,Zm=1024;let f=new Float32Array(D*4096),Kn=!1,Hn=0;window.__logs=[];const ep=typeof navigator<"u"&&navigator.webdriver?1/0:2e3,zc=q0.get("shot_at"),it=zc===null?-1:/^[0-9]+(\.[0-9]+)?$/.test(zc)?Number(zc):-2;let Ps=0,xi=0,Vn=!1,qc=-1,Wc=1e3/60;const Xc=(()=>{const e=v.env("INVAR_FRAME_WORKER");if(e==="0"||it!==-1||typeof Worker!="function"||typeof Blob!="function"||typeof HTMLCanvasElement!="function"||!HTMLCanvasElement.prototype.transferControlToOffscreen)return!1;if(e==="1")return!0;const t=String(typeof navigator<"u"&&navigator.userAgent||"");return/android/i.test(t)&&/chrome\/\d/i.test(t)&&!/; wv\)/.test(t)})();function qg(){let t=0,r=0,n=!1,a=0,o=-1;const l=(u,d)=>{t=0,o=-1,a=12,postMessage([u,performance.timeOrigin+d])},s=u=>performance.timeOrigin+u>r+1,c=u=>{if(t)s(u)&&l(t,u);else if(o=u,--a<=0){n=!1;return}requestAnimationFrame(c)};onmessage=({data:u})=>{if(r=u[1],o>=0&&performance.now()-o<16&&s(o)){if(l(u[0],o),n)return;n=!0,requestAnimationFrame(c);return}t=u[0],!n&&(n=!0,a=12,requestAnimationFrame(c))}}let $t=null,Kc=!1,Cs=[],Wg=1,Zo=0,Ra=0,Xg=0,tp=-1;const rp=150;let el=0,np=0;function ap(e=rp){el||(el=setTimeout(()=>{if(el=0,!Ra||!$t)return;const t=np+rp-performance.now();if(t>0)return ap(t);Kc=!1,iu()},e))}function ip(e){Zo&&(cancelAnimationFrame(Zo),Zo=0),Ra=0,tp=Math.min(e,performance.now()),$g(e);const t=Cs;Cs=[];for(const r of t)r.f&&!V&&r.f(e)}function iu(){Zo||(Zo=requestAnimationFrame(e=>{Zo=0,ip(e)}))}function Hc(){if(!(Ra||!$t)){Ra=++Xg,np=performance.now();try{$t.postMessage([Ra,performance.timeOrigin+tp])}catch{lp();return}Kc?ap():iu()}}function op(){Lr.clear(),Ra=0,el&&(clearTimeout(el),el=0),$t&&$t.terminate(),$t=!1}function lp(){Us(!0),op(),Cs.length&&!V&&iu()}function Kg(){if($t!==null)return!!$t;$t=!1;try{const e=URL.createObjectURL(new Blob([`(${qg})()`],{type:"text/javascript"}));try{$t=new Worker(e)}finally{URL.revokeObjectURL(e)}$t.onerror=t=>{t.preventDefault&&t.preventDefault(),lp()},$t.onmessage=({data:t})=>{t[0]===Ra&&(Kc=!0,ip(t[1]-performance.timeOrigin))},document.addEventListener("visibilitychange",()=>{Kc=!1,document.visibilityState==="hidden"&&(Us(!0),Lr.clear()),Ra&&(Ra=0,Hc())})}catch{$t=!1}return!!$t}function sp(e){if(!Xc||!Kg())return requestAnimationFrame(e);const t=-Wg++;return Cs.push({id:t,f:e}),Hc(),t}function ou(e){if(e>0)cancelAnimationFrame(e);else for(const t of Cs)t.id===e&&(t.f=null)}const Lr=new Map,Hg=5,Vg=8,cp=24,Yg=12;let fp=-1;function jg(e){const t=Lr.get(e.pointerId);if(!t)return;const r=typeof e.getCoalescedEvents=="function"?e.getCoalescedEvents():null,n=Am(e);for(const a of r&&r.length>0?r:[e]){const o=Math.max(a.timeStamp>0?a.timeStamp:e.timeStamp,t.newest+.01);t.newest=o,t.next.push({clientX:a.clientX,clientY:a.clientY,timeStamp:o,view:n})}Hc()}function $g(e){const t=e-Hg,r=[];let n=!1;for(const[a,o]of Lr){const l=r.length;let s=!1;for(;o.next.length>0&&o.next[0].timeStamp<=t;)o.before=o.last,o.last=o.next.shift(),s=!0,o.last.timeStamp>o.said&&r.push({id:a,f:o,e:o.last});const c=o.next.length>0?o.last:o.before,u=o.next.length>0?o.next[0]:o.last,d=c&&u?u.timeStamp-c.timeStamp:0,m=o.next.length>0||s,h=!m&&o.past&&t-o.last.timeStamp<Math.max(2*d,cp),p=s&&!o.past&&o.last.timeStamp<=o.said;let _=null,E=!1;if(p&&o.next.length===0)_={...o.last,timeStamp:t};else if(d>=2&&d<=20&&(m||h)){const x=Math.min(t,u.timeStamp+Math.min(d/2,Vg)),g=(x-c.timeStamp)/d;if(_={clientX:c.clientX+(u.clientX-c.clientX)*g,clientY:c.clientY+(u.clientY-c.clientY)*g,timeStamp:x,view:u.view},E=o.next.length===0&&x>u.timeStamp,h){for(const w of["clientX","clientY"])Math.abs(u[w]-o.down[w])<Yg&&(_[w]=o.at[w]);_.clientX===o.at.clientX&&_.clientY===o.at.clientY&&(_=null)}}else r.length>l||(o.past&&(o.next.length>0||t-o.last.timeStamp<cp)?E=!0:(o.past||p)&&(_={...o.last,timeStamp:t}));_&&_.timeStamp>(r.length>l?o.last.timeStamp:o.said)&&r.push({id:a,f:o,e:_}),o.past=E,n=n||o.next.length>0||o.past}up(r),n&&Hc()}function up(e){const t=new Map;for(const r of e)t.set(r.id,r);e.sort((r,n)=>r.e.timeStamp-n.e.timeStamp);for(const r of e)Lr.get(r.id)===r.f&&(r.f.said=r.e.timeStamp,r.f.at=r.e,Or(t.get(r.id)===r?11:14,r.e,r.id))}function Us(e=!1){if(Q!==0)return;const t=[];for(const[r,n]of Lr){const a=t.length;for(const l of n.next)l.timeStamp>n.said&&t.push({id:r,f:n,e:l});let o=!1;n.next.length>0&&(n.before=null,n.last=n.next[n.next.length-1],n.next=[],o=!n.past&&t.length===a),t.length>a?n.past=!1:(o||e&&n.past)&&t.push({id:r,f:n,e:{...n.last,timeStamp:n.said}})}up(t)}const Vc=new WeakMap;function dp(e){let t=Vc.get(e);if(t)return t;t=e;const r=["width","height"];if(Xc&&Q===0&&Object.isExtensible(e)&&r.every(n=>(Object.getOwnPropertyDescriptor(e,n)||{configurable:!0}).configurable)){try{t=e.transferControlToOffscreen()}catch{t=e}const n=t;if(n!==e)for(const a of r)Object.defineProperty(e,a,{configurable:!0,get:()=>n[a],set:o=>{n[a]=o}})}return Vc.set(e,t),t}const Qg=50;let Yc=-1;function mp(e,t){const r=performance.now(),n=Math.max(pp(e,r),Math.min(Yc,r));return t.at=n>t.at?n:r}function pp(e,t){return e<=t&&t-e<Qg?e:t}function lu(e){const t=performance.now();if(Kn=!1,Hn=0,typeof e=="number"&&e>=0){if(qc>=0){const n=e-qc;n>=3&&n<=25&&(rl=rl*.8+n*.2,Wc+=(n-Wc)*(n<Wc?.5:.02))}qc=e}else qc=-1;du(),Vn=!0,J0=!1,I1();const r=it>=0?Ps:mp(e,Zg);if(cu.at=-1,bi=r,Ae.frame(jt,Math.max(1,Dt-I0()),oe,r),bi=-1,Vn=!1,!V){if(it===-2){xi++;const n="shot_at is a moment in ms on the run's clock, not "+JSON.stringify(zc);window.__shot={frame:xi,t:r,fail:n},v.log("SHOT FAIL: "+n);return}if(it<0){xi++,jc||U2(t),oa();return}if(!J0&&(xi++,!(Mp>0))){if(r>=it){window.__shot={frame:xi,t:r},v.log(`SHOT ${xi} ${r}`);return}Ps=xi*(1e3/60),v.requestFrame()}}}let Ji=!1,V=!1,jc=!1,Yn=null,zt=0,su=0,Zi=0,Ns=!1,hp=!1,$c=!1,Aa=null;const Jg=5e3;let vi=!1,tl=0,Qc=!1;v.stop=()=>{V=!0,Id(),Oi(),vm(),xr=null;for(const e of J)e&&(e.blPyCache=null);zl.clear(),nr=new Float32Array(0),ia=null,typeof ps=="function"&&ps(),Ax(),typeof Df=="function"&&Df(!1);for(const e of xe.values())Mo(e)&&Wl(e);for(const e of xe.values())e.kind===6&&(e.camGen++,i0(e));typeof P0=="function"&&P0(),Z0||pi("none","stopped"),Hn&&ou(Hn),op(),Kn=!1,Hn=0;for(let e=1;e<He;e++){const t=J[e];if(t&&t.raf){try{t.win.cancelAnimationFrame(t.raf)}catch{}t.raf=0,t.pending=!1}}if(typeof v.micStop=="function"&&v.micStop(),tx(),typeof $1=="function"&&$1(),typeof ig=="function"&&ig(),it>=0&&window.__shot===void 0){const e="app stopped after fatal error",t=bi>=0?bi:Ps;window.__shot={frame:xi,t,fail:e},v.log("SHOT FAIL: "+e)}},v.stopped=()=>V,v.requestFrame=()=>{V||!Ae||!Ji||window.__done!==void 0||window.__shot!==void 0||(Kn||(Kn=!0,Hn=sp(lu)),Fr&&mw())};function _p(){if(!Kn||!Hn||it>=0||Q!==0)return;ou(Hn);const e=jc;jc=!0;try{lu()}finally{jc=e}}v.framesPaced=e=>{it>=0||!(e>0)||1e3/e<=rl*1.5?v.requestFrame():v.wakeAfter(Math.max(1,1e3/e-.5*rl))};const cu={at:-1},Zg={at:-1};let bi=-1,rl=1e3/60,eo=-1;v.wakeAfter=e=>{if(V||it>=0)return;const t=Q,r=t===0?null:J[t],n=r?r.wake:cu,a=r?c=>{r.closed||r.win.requestAnimationFrame(c)}:sp,o=(bi>=0?bi:performance.now())+e;if(n.at>=0&&n.at<=o)return;n.at=o;const l=c=>{if(V){n.at=-1,eo=-1;return}if(eo>=0&&c-eo>0&&c-eo<100&&(rl=c-eo),eo=c,n.at===o){if(pp(r?Mm(c,r.win):c,performance.now())<o-.5){a(l);return}n.at=-1,eo=-1,!(V||!Ae||!Ji||window.__done!==void 0||window.__shot!==void 0)&&(r?!r.closed&&!r.pending&&Mg(r,c):Kn||(Kn=!0,lu(c)))}},s=Math.max(0,o-performance.now()-2*rl);setTimeout(()=>{V||a(l)},s)},v.now=()=>{if(it>=0)return Ps;const e=performance.now();return Vn||(Yc=e),e},v.ownClock=()=>it>=0,v.wallMs=()=>it>=0?179e10+Ps:Date.now(),v.utcOffsetMin=e=>it>=0?0:-new Date(e).getTimezoneOffset();const ex=3,Jc=16*1024*1024,hr=new Map,Ma=new Map;let gp=1,xp=1;v.pickStart=e=>{const t=e&15,r=(e&16)!==0;if(t<1||t>4)return 0;const n=gp++,a=document.createElement("input");a.type="file",a.multiple=t!==3,t===1&&(a.accept="image/*,video/*"),t===3&&(a.accept="image/*",a.capture="environment"),t===4&&(a.webkitdirectory=!0,a.directory=!0);const o={state:0,files:[],heldIds:[],taken:!1,cancelled:!1};hr.set(n,o);const l=(s,c=[])=>{if(o.cancelled||hr.get(n)!==o){for(const u of c)Ma.delete(u);return}o.state===0&&(o.files=s,o.heldIds=c,o.state=1,vp(n,o),v.requestFrame())};return a.addEventListener("cancel",()=>l([])),a.addEventListener("change",async()=>{const s=[],c=[];for(const u of a.files||[]){if(o.cancelled)break;const d=t===4&&u.webkitRelativePath?u.webkitRelativePath:u.name;if(r&&u.size>Jc){const m=xp++;Ma.set(m,u),c.push(m),s.push({name:d,bytes:new Uint8Array(0),info:`${m}	${u.size}	`})}else try{s.push({name:d,bytes:new Uint8Array(await u.arrayBuffer()),info:`0	${u.size}	`})}catch{}}l(s,c)}),a.click(),n},v.pickState=e=>{const t=hr.get(e);return t?(t.drop&&ax(e,t),t.state):-1},v.pickCount=e=>hr.get(e)?.files.length||0,v.pickName=(e,t)=>hr.get(e)?.files[t]?.name||"",v.pickBytes=(e,t)=>hr.get(e)?.files[t]?.bytes||new Uint8Array(0),v.pickInfo=(e,t)=>{const r=hr.get(e);return r?(r.taken=!0,r.files[t]?.info||""):""},v.pickEnd=e=>{const t=hr.get(e);if(t){if(t.cancelled=!0,t.drop=null,nl.delete(e),!t.taken)for(const r of t.heldIds)Ma.delete(r);t.reading&&(t.reading.length=0),t.list&&(t.list.length=0,t.list=null),t.taken||(t.files=[])}hr.delete(e)};function vp(e,t){ve&&queueMicrotask(()=>{V||!ve||t.cancelled||hr.get(e)!==t||ve(ex,e,1)})}function tx(){for(const e of hr.values())e.cancelled=!0,e.drop=null,e.files=[],e.reading&&(e.reading.length=0),e.list&&(e.list.length=0,e.list=null);hr.clear(),Ma.clear(),nl.clear(),Is=Jc}v.heldFile=e=>{const t=Ma.get(e);return Ma.delete(e),t||null},v.pickRelease=e=>{Ma.delete(e)};const bp=50,wp=256*1024*1024,rx=32;let Is=Jc;v.setDropInlineLimit=e=>{const t=Number(e);Is=!Number.isFinite(t)||t<0?Jc:Math.min(Math.floor(t),wp)},v.dropInlineLimit=()=>Is;const nl=new Set,nx=e=>{const t=[];if(!e)return t;const r=e.items?Array.from(e.items):[],n=o=>typeof o.webkitGetAsEntry=="function"?o.webkitGetAsEntry():typeof o.getAsEntry=="function"?o.getAsEntry():void 0;if(r.length>0&&r.every(o=>o.kind!=="file"||typeof o.webkitGetAsEntry=="function"||typeof o.getAsEntry=="function")){for(const o of r){if(t.length>=bp)break;if(o.kind!=="file")continue;let l=null;try{l=n(o)}catch{l=null}if(l&&l.isDirectory===!0)continue;let s=null;try{s=typeof o.getAsFile=="function"?o.getAsFile():null}catch{s=null}s&&t.push(s)}return t}for(const o of Array.from(e.files||[])){if(t.length>=bp)break;o&&t.push(o)}return t};v.dropFiles=e=>{if(V)return 0;const t=nx(e);if(t.length===0)return 0;for(;nl.size>=rx;)v.pickEnd(nl.values().next().value);const r=gp++;return hr.set(r,{state:0,files:[],heldIds:[],taken:!1,cancelled:!1,drop:t}),nl.add(r),r};const ax=async(e,t)=>{const r=t.list=t.drop;t.drop=null,nl.delete(e);const n=t.reading=[],a=t.heldIds;let o=0;const l=(s,c)=>{const u=xp++;Ma.set(u,s),a.push(u),n.push({name:c,bytes:new Uint8Array(0),info:`${u}	${s.size}	`})};for(let s=0;s<r.length&&!(t.cancelled||V);s++){const c=r[s];r[s]=null;const u=String(c.name||""),d=Number(c.size)||0;if(Is===0||d>Is||o+d>wp){l(c,u);continue}try{const m=new Uint8Array(await c.arrayBuffer());if(t.cancelled||V)break;o+=m.length,n.push({name:u,bytes:m,info:`0	${m.length}	`})}catch{}}if(t.reading=null,t.list=null,t.cancelled||V||hr.get(e)!==t){for(const s of a)Ma.delete(s);return}t.files=n,t.state=1,vp(e,t),v.requestFrame()},al=new Map,Bs=[],ix=6e4;let ox=1;const yp=e=>{for(let t=Bs.length-1;t>=0;t--)if(!(!e&&performance.now()-Bs[t].at<ix)){try{URL.revokeObjectURL(Bs[t].url)}catch{}Bs.splice(t,1)}};window.addEventListener("pagehide",()=>yp(!0));const lx=e=>String(e||"").replace(/[\/\\]/g,"_").replace(/[\u0000-\u001f\u007f]/g,"").trim()||"download";v.keepBegin=(e,t,r)=>{if((r|0)===4)return 0;const n=ox++;return al.set(n,{name:lx(e),mime:String(t||""),way:r,parts:[],state:0}),n},v.keepAppend=(e,t)=>{const r=al.get(e);if(!r||r.state!==0||r.finished)return 0;try{return r.parts.push(new Blob([t])),1}catch{return r.state=3,r.parts=[],v.requestFrame(),0}},v.keepFinish=e=>{const t=al.get(e);if(!(!t||t.state!==0||t.finished)){t.finished=!0,yp(!1);try{const r=URL.createObjectURL(new Blob(t.parts,{type:t.mime||"application/octet-stream"}));Bs.push({url:r,at:performance.now()});const n=document.createElement("a");n.href=r,n.download=t.name,n.rel="noopener",n.style.display="none",document.body.appendChild(n),n.click(),n.remove(),t.state=1}catch(r){v.log("keep a file (name of "+String(t.name).length+"): "+(r&&r.name?r.name:"failed")),t.state=3}t.parts=[],v.requestFrame()}},v.keepState=e=>{const t=al.get(e);return t?t.state:3},v.keepWhere=e=>{const t=al.get(e);return t&&t.state===1?t.name:""},v.keepEnd=e=>{al.delete(e)},v.setAppState=e=>{let t=-1,r="";const n=()=>{if(V)return;const a=v.windowsNow?v.windowsNow():(document.visibilityState==="visible"?1:0)|(document.hasFocus()?2:0),o=v.windowsSaid?v.windowsSaid():"";a===t&&o===r||(t=a,r=o,e(a),v.requestFrame())};v.tellState=n,document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),window.addEventListener("blur",n),window.addEventListener("pageshow",n),queueMicrotask(n)};const Zc=new Map;let fu="",Os=-1;v.pushToken="",v.pushService="",v.noticeTapped=e=>{fu=String(e),v.requestFrame()};const Ep=()=>typeof Notification<"u",Tp=(e,t,r)=>typeof navigator<"u"&&navigator.webdriver?"NOTICE "+e+"	"+t+"	"+r:"NOTICE "+e+"	title="+String(t).length+"	body="+String(r).length;v.noticeShow=(e,t,r,n,a,o)=>{if(!Ep()||Notification.permission!=="granted"){v.log(Tp(t,r,n));return}try{const l=new Notification(r,o?{body:n,tag:t||void 0,silent:!0}:{body:n,tag:t||void 0});l.onclick=()=>{window.focus(),l.close(),v.noticeTapped(a)},t&&(Zc.get(t)?.close(),Zc.set(t,l))}catch{v.log(Tp(t,r,n))}},v.noticeCancel=e=>{Zc.get(e)?.close(),Zc.delete(e)},v.noticeState=e=>{if(!Ep())return e===2?-1:0;if(e===0)return Notification.permission==="granted"?1:Notification.permission==="denied"?2:4;if(e===1)return Notification.permission!=="default"?0:(Os=-1,Notification.requestPermission().then(t=>{Os=t==="granted"?1:0,v.requestFrame()},()=>{Os=0,v.requestFrame()}),1);if(e===2){const t=Os;return t!==-1&&(Os=-1),t}return 0},v.noticeText=e=>{if(e===1)return v.pushToken;if(e===2)return v.pushToken?v.pushService:"";if(e!==0)return"";const t=fu;return fu="",t};const Qt=[];let wi=[],to=null;const Rp=typeof TextEncoder=="function"?new TextEncoder:null,ef=e=>{if(!e)return 0;if(Rp)return Rp.encode(e).length;let t=0;for(let r=0;r<e.length;r++){const n=e.charCodeAt(r);n<128?t+=1:n<2048?t+=2:n>=55296&&n<=56319&&r+1<e.length?(t+=4,r++):t+=3}return t};v.post=(e,t,r)=>{if(V||!e)return;const n=Qt.length===0,a=String(e),o=String(t),l=r?new Uint8Array(r):new Uint8Array(0);Qt.push([a,o,l,ef(a)+ef(o)+l.length]),n&&(ve?queueMicrotask(()=>{V||ve(fx,0,0)}):v.requestFrame())},v.postTake=()=>(Qt.length>0&&(wi=wi.concat(Qt.splice(0))),wi.length),v.postPeekBytes=()=>wi.length===0?-1:wi[0][3],v.postNext=()=>(to=wi.shift()||null,to?to[0]:""),v.postJson=()=>to?to[1]:"",v.postBytes=()=>to?to[2]:new Uint8Array(0),v.postDrop=e=>{const t=String(e||"");let r=0;for(let n=0;n<Qt.length;n++)Qt[n][0]!==t&&(Qt[r++]=Qt[n]);Qt.length=r,wi=wi.filter(n=>n[0]!==t)},v.autoLaunch=()=>!1,v.setAutoLaunch=()=>!1,v.hotkeySet=()=>!1,v.hotkeyClear=()=>{};const Je=1,Ap=2,sx=6,cx=9,fx=11,ux=13,dx=18,tf=19,mx=20,px=21,uu=22,rf=23,Gs=26,hx=25;let ve=null,Mp=0,_x="";const il=new Set;v.setOutside=e=>(ve=e,!0),v.frameAwaiting=(e,t)=>{Mp=e,_x=t};function Oe(e,t,r){if(!(V||!ve)){if(r!==0){const n=e+":"+t;if(il.has(n))return;il.add(n)}queueMicrotask(()=>{!V&&ve&&ve(e,t,r)})}}function du(){gx(),c2()}function gx(){const e=Xn.devicePixelRatio||1;let t=!1;if(e!==oe&&(oe=e,t=!0,Nr(),Jo=!0),!Jo&&pr)return;Jo=!1;const r=j.getBoundingClientRect();Ls=r.left,Ds=r.top,Ta=!0;const n=jt!==r.width||Dt!==r.height;jt=r.width,Dt=r.height;const a=Math.round(jt*oe),o=Math.round(Dt*oe),l=j.width!==a||j.height!==o;l&&(j.width=a,j.height=o),te==="webgpu"&&Re&&(t||n||l)?(Re.cvOk=!1,Re.swapOk=!1,Jr=!1):(t||n||l)&&(ft=!1),Sg&&Q===0&&N0()}const kp=`#version 300 es
${Sp("","")}`;function Sp(e,t){const r="int kind = int(a_p.y + 0.5);";return`  layout(location=0) in vec3 a_quad;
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
  }`}const Fp=`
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
  `,xx=`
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
  `,Lp=`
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
`,vx=`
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
  ${Lp}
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
  }`,Dp=`#version 300 es
${Sp(vx,`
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
    }`)}`;function bx(e){return e===vs||e===si?6:e===-1||e===0||e===6||e===7||e===10||e===11||e===18?e:null}function wx(e){if(e===null)return kp;if(e===-1)return Dp;const t=`#version 300 es
`;return t+"#define MB_VERTEX_KIND "+e+`
`+Dp.slice(t.length)}function Pp(e){return e===0||e===7||e===11}function yx(e,t,r=!1){const n=`#version 300 es
`,a=t?Pp(e)?`#define MB_ROUND_CLIP 1
`:`#define MB_PLAIN_CLIP 1
`:"",o=r?`#define MB_COMPACT 1
`:"";return n+"#define ONE_KIND "+e+`
`+a+o+Ex.slice(n.length)}const Ex=`#version 300 es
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
  ${Fp}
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
  }`,mu=`#version 300 es
  precision highp float;
  precision highp int;
  flat in vec4 v_color;
  out vec4 o;
  void main() { o = vec4(v_color.rgb, 1.0) * v_color.a; }`,pu=`#version 300 es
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
  }`,Tx=`#version 300 es
  void main() {
    gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
  }`,Rx=`#version 300 es
  #ifndef POST_MODE
  #define POST_MODE 0
  #endif
  precision highp float;
  precision highp int;
  #if POST_MODE == 0 || POST_MODE == 3
  ${Fp}
  ${xx}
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
  }`,hu=`#version 300 es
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
  }`,_u=`#version 300 es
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
  }`,Cp=`#version 300 es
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
  ${Lp}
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
  }`;function nf(e,t){const r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}function qt(e,t,r){const n=nf(i.FRAGMENT_SHADER,t),a=i.createProgram();return i.attachShader(a,e),i.attachShader(a,n),i.linkProgram(a),{p:a,vs:e,fs:n,label:r}}function ro(e){const{p:t,vs:r,fs:n,label:a}=e;try{if(i.getProgramParameter(t,i.LINK_STATUS))return t;if(i.isContextLost&&i.isContextLost())return i.deleteProgram(t),null;const o=i.getProgramInfoLog(t)||"",l=r&&!i.getShaderParameter(r,i.COMPILE_STATUS)?"VS: "+i.getShaderInfoLog(r)+`
`:"";if(l&&dn){for(const[c,u]of dn)if(u===r){dn.delete(c),i.deleteShader(u);break}}const s=n&&!i.getShaderParameter(n,i.COMPILE_STATUS)?"FS: "+i.getShaderInfoLog(n)+`
`:"";throw i.deleteProgram(t),new Error(`${a}: ${l}${s}${o||"link failed"}`)}finally{e.done=!0,n&&i.deleteShader(n)}}function Vr(e,t=i){if(!(!e||e.done||!t)){e.done=!0;try{e.p&&t.deleteProgram(e.p)}catch{}try{e.fs&&t.deleteShader(e.fs)}catch{}e.p=null,e.fs=null}}function Ax(){if(ol(),zs(),i&&!(i.isContextLost&&i.isContextLost())){for(const e of At)Vr(e,i);for(const e of _n)Vr(e,i);for(const e of[pn,hn,Mr,kr])Vr(e,i);ee&&ee.pending&&(Vr(ee.pending,i),ee.pending=null),qs(gi,i)}At=new Array(Gn).fill(null),_n=new Array(un+1).fill(null),pn=null,hn=null,Mr=null,kr=null,Lt=[];for(let e=0;e<J.length;e++){const t=J[e];if(!(!t||t.closed||t.wid===Q)){if(af(t.prewarmTimer,t.prewarmIsIdle),lf(t.shaderWaitRaf,t.win),t.gl&&!(t.gl.isContextLost&&t.gl.isContextLost())){for(const r of t.pendingProgs||[])Vr(r,t.gl);for(const r of t.pendingPostProgs||[])Vr(r,t.gl);for(const r of[t.pendingFlat,t.pendingRect,t.pendingAd,t.pendingAdPeak])Vr(r,t.gl);t.veil&&t.veil.pending&&(Vr(t.veil.pending,t.gl),t.veil.pending=null),qs(t.pendingFences,t.gl),of(t.prewarmTarget,t.gl)}t.prewarmTimer=0,t.prewarmIsIdle=!1,t.prewarmInFlight=null,t.prewarmPlan=null,t.prewarmPolls=0,t.prewarmNeedIdle=!1,t.prewarmQueued=!1,t.prewarmTarget=null,t.shaderWaitRaf=0,t.pendingProgs=new Array(Gn).fill(null),t.pendingPostProgs=new Array(un+1).fill(null),t.pendingFlat=t.pendingRect=t.pendingAd=t.pendingAdPeak=null,t.startNeededPending=[]}}}function af(e,t){if(e)try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}function of(e=gn,t=i){if(e){if(t){try{t.deleteFramebuffer(e.fb)}catch{}try{t.deleteTexture(e.t)}catch{}}e===gn&&(gn=null)}}function ol(){af(wa,di),wa=0,di=!1,ye&&ye.drawFence&&sl(ye.drawFence,!0),ye=null,Fe=null,Ot=0,ya=!1,ui=!1,of(gn,i)}function lf(e,t){if(e)try{const r=t?t.cancelAnimationFrame:typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;typeof r=="function"&&r.call(t||globalThis,e)}catch{}}function zs(){lf(St,Q===0?null:J[Q]?.win),St=0}function qs(e,t=i){if(!(!e||!e.length)){for(let r=0;r<e.length;r++){const n=e[r];if(n){if(n.sync&&t&&typeof t.deleteSync=="function")try{t.deleteSync(n.sync)}catch{}n.sync=null,n.signaled=!0}}e.length=0}}function gu(){xr=null,Xr++,Q===0&&(Jt(Be),Be=void 0,t0()),dn=null,ol(),zs(),qs(gi,i),Yt=0,$i=0,Ea=!1,bt=!1,xn=-1,_i=0,Lt=[],At=new Array(Gn).fill(null),_n=new Array(un+1).fill(null),pn=null,hn=null,Mr=null,kr=null}const no=e=>e>=0&&e<=11||e===16,xu=e=>e===vs||e===si||e===bs;function sf(e){const t=f[e+23];if(t>0)return 6;if(t<-.5)return vs;const r=f[e+11];return r>.106?si:r<=.104?bs:vs}const Up=[{type:"kind",idx:16},{type:"kind",idx:1},{type:"kind",idx:2},{type:"kind",idx:4},{type:"kind",idx:7},{type:"kind",idx:11},{type:"kind",idx:0},{type:"kind",idx:10},{type:"kind",idx:3},{type:"post",mode:1},{type:"post",mode:2},{type:"post",mode:8},{type:"post",mode:5},{type:"post",mode:6},{type:"kind",idx:5},{type:"kind",idx:si},{type:"kind",idx:bs},{type:"kind",idx:6},{type:"kind",idx:8},{type:"ad",peak:!1},{type:"ad",peak:!0}],Np=[11,8,6,bs,si,"post5","post6","ad","peak",5],Ip=e=>{const t=Np.indexOf(e.type==="kind"?e.idx:e.type==="post"?"post"+e.mode:e.peak?"peak":"ad");return t<0?Np.length:t},vu=Up.slice().sort((e,t)=>Ip(e)-Ip(t)),Bp=3,Mx=4,kx=8,Sx=/\b(?:Adreno|Mali|Immortalis|PowerVR|Apple\s*(?:M\d|A\d|GPU)|NVIDIA|GeForce|AMD|Radeon|Intel|Xclipse|Tegra)\b/i,yi=80,bu=12,wu=8,Fx=48,ao=12,Op=200,Gp=20,zp=100,Lx=2e4,cf=5e3,qp=/\b(?:SwiftShader|llvmpipe|softpipe|swrast|Microsoft Basic Render|Apple Software Renderer|Software Rasterizer|WARP)\b/i,Dx=400,Px="invar-cold-first-draw",Cx=[0,1,2,3,4,5,6,7,8,9,10,11,16,vs,si,bs,qr],Ux=Rx.slice(16);function ka(){return jo||(jo=nf(i.VERTEX_SHADER,Tx)),jo}function Nx(e){const t=bx(e);return t===null?zn:(dn||(dn=new Map),dn.has(t)||dn.set(t,nf(i.VERTEX_SHADER,wx(t))),dn.get(t))}function yu(e){const t=e>ci?Uc[e-ci-1]:e===K0?1:e===ci?16:e===qr?-1:e,r=e>qr,n=yx(t,r,Q===0&&!!Be),a=qt(Nx(t),n,"kind "+t+(r?" short clip":""));return a.idx=e,a.kind=t,a}function Eu(e){const t=qt(ka(),`#version 300 es
#define POST_MODE ${e}
`+Ux,"post "+e);return t.postMode=e,t}function Ix(e){const t=ro(e);if(!t)return null;const r={};for(const n of["u_vp","u_origin","u_scale","u_top","u_blur_layer","u_gamut","u_atlas","u_img","u_img_mips","u_bd","u_map","u_uvc","u_gb","u_shape","u_rad","u_n","u_through","u_glight","u_ad","u_ad_box","u_ad_n","u_ad_cur","u_veil"])r[n]=i.getUniformLocation(t,n);return Zt(t),st=t,r.u_atlas&&i.uniform1i(r.u_atlas,0),r.u_img&&i.uniform1i(r.u_img,1),r.u_img_mips&&i.uniform1i(r.u_img_mips,1),r.u_bd&&i.uniform1i(r.u_bd,2),r.u_ad&&i.uniform1i(r.u_ad,4),r.u_veil&&i.uniform1i(r.u_veil,5),{p:t,u:r,gen:Tt-1,adCurSent:-1}}function Bx(e){const t=ro(e);if(!t)return null;const r={};for(const n of["u_src","u_lv1","u_lv2","u_lv3","u_a","u_b","u_c"])r[n]=i.getUniformLocation(t,n);return Zt(t),st=t,r.u_src&&i.uniform1i(r.u_src,0),r.u_lv1&&i.uniform1i(r.u_lv1,1),r.u_lv2&&i.uniform1i(r.u_lv2,2),r.u_lv3&&i.uniform1i(r.u_lv3,3),{p:t,u:r}}const Tu=e=>e>=0&&(no(e)||xu(e))?e:qr;function ff(e,t=!1){let r=vt[e];if(r)return r;const n=At[e]||yu(e);return At[e]=null,n.prepared?(r=n.prepared,n.done=!0):r=Ix(n),r&&t?(n.prepared=r,n.fs=null,n.done=!1,At[e]=n):r&&(vt[e]=r),r}function Ru(e){let t=va[e];if(t)return t;const r=_n[e]||Eu(e);return _n[e]=null,t=Bx(r),t&&(va[e]=t),t}function Wp(){if(fi)return!0;const e=pn||qt(zn,mu,"flat");pn=null;const t=ro(e);return t?(fi=t,ws=i.getUniformLocation(t,"u_vp"),!0):!1}function Xp(){if(xa)return!0;const e=hn||qt(zn,pu,"rect");hn=null;const t=ro(e);return t?(xa=t,ys=i.getUniformLocation(t,"u_vp"),Es=i.getUniformLocation(t,"u_scale"),Ts=i.getUniformLocation(t,"u_top"),Rs=i.getUniformLocation(t,"u_blur_layer"),!0):!1}function Kp(){if(Qn)return!0;const e=Mr||qt(ka(),_u,"adaptive");Mr=null;const t=ro(e);if(!t)return!1;Qn=t,$r={};for(const r of["u_bd","u_prev","u_peak","u_map","u_uvc","u_box","u_param"])$r[r]=i.getUniformLocation(t,r);return!0}function Hp(){if(Jn)return!0;const e=kr||qt(ka(),hu,"ad_peak");kr=null;const t=ro(e);if(!t)return!1;Jn=t,Ua={};for(const r of["u_bd","u_map","u_uvc","u_box"])Ua[r]=i.getUniformLocation(t,r);return!0}function Ox(e,t,r,n){if(t!==6||n)return 0;const a=Math.max(f[e+8],f[e+9],f[e+10])-Math.min(f[e+8],f[e+9],f[e+10]);let o=Math.min(Math.max((f[e+11]-.02)/.085,0),1);o=o*o*(3-2*o);let l=Math.min(Math.max((f[e+11]-.405)/.095,0),1);l=1-l*l*(3-2*l);let s=Math.min(Math.max((a-.08)/.08,0),1);s=s*s*(3-2*s);let c=Math.min(Math.max((f[e+11]-.72)/.08,0),1);c=1-c*c*(3-2*c);let u=Math.min(Math.max((r-.2)/.7,0),1);u=u*u*(3-2*u);let d=Math.min(Math.max((r-3.5)/1,0),1);d=1-d*d*(3-2*d);const m=Math.min(f[e+2],f[e+3]);let h=Math.min(Math.max((m-16)/12,0),1);h=h*h*(3-2*h);let p=Math.min(Math.max((m-44)/18,0),1);return p=p*p*(3-2*p),(.68+.18*p)*u*d*h*o*Math.max(l,s*c)}function ll(e,t,r){let n=0;for(r&&e>=2.4&&(n=1);n<t&&e/(1<<n+1)>=2;)n++;const a=e/(1<<n),o=n>0?.75*(1-Math.pow(.25,n))/3+1/6:0;return{k:n,sg:Math.sqrt(Math.max(a*a-o,0))}}function Au(e,t,r){const n=Math.max(e,1);if(r===3&&t===2){const a=Math.pow(n,.3333333333333333);return Math.min(Math.pow(n,2/3),Math.max(a*1.35,n*.1015625))}return Math.pow(n,t/r)}function uf(e,t){const r=2*e-.55*Math.abs(t);return r>0?r:0}function Gx(e,t,r){if(t<=0)return r;if(f[e+53]!==0){const n=uf(t,f[e+53]);n>0&&(r[1]=Math.min(r[1],Math.max(r[1]-n,f[e+17])))}if(f[e+55]!==0){const n=uf(t,f[e+55]);n>0&&(r[3]=Math.max(r[3],Math.min(r[3]+n,f[e+19])))}if(f[e+57]!==0){const n=uf(t,f[e+57]);n>0&&(r[0]=Math.min(r[0],Math.max(r[0]-n,f[e+16])))}if(f[e+59]!==0){const n=uf(t,f[e+59]);n>0&&(r[2]=Math.max(r[2],Math.min(r[2]+n,f[e+18])))}return r}function Vp(e,t,r){const n=t===5&&f[e+7]<0,a=t===5&&f[e+22]<-.5,o=t===6&&f[e+7]<0?0:Math.abs(f[e+7]),l=t===6&&f[e+7]>=-.001&&f[e+7]<=.1&&f[e+11]<.12,s=l&&f[e+11]>.01&&o<.1?1.2:o;let c=Ox(e,t,s,l),u=c>.005,d=u?14:0,m=Math.min(Math.max((s-1.5)/1.5,0),1);m=m*m*(3-2*m);const h=Math.min(c/.1,1),p=s*(1-h*(1-m))*r;let _=0;for(p>=2.4&&(_=1);_<3&&p/(1<<_+1)>=2;)_++;u&&_===0&&r>=2&&(_=1),a&&(p>=2.5&&_<2?_=2:_===0&&p>.5&&(_=1)),_>=3&&(u=!1,c=0,d=0);const E=p/(1<<_),x=_>0?.75*(1-Math.pow(.25,_))/3+1/6:0,g=Math.sqrt(Math.max(E*E-x,0));return{isContained:n,isProgressive:a,isClearLiq:l,blur:s,dualW:c,isDual:u,dualWsp:d,sp:p,k:_,sg:g}}function Mu(e,t){return e===11&&f[t+23]===0?1:e===0&&f[t+23]===0&&f[t+22]===0?16:Tu(e)}function Ws(e,t){if(f[e+44]!==0||f[e+45]!==0||f[e+46]!==0||f[e+47]!==0)return!1;if(f[e+24]===0&&f[e+25]===0&&f[e+26]===0&&f[e+27]===0)return!0;const r=f[e+5],n=r===0||r===16;if(!n&&r!==1&&r!==11||f[e+20]!==0||f[e+23]!==0||r===0&&f[e+22]!==0||f[e+32]!==0||f[e+35]!==0||!(t>=.25&&t<=16))return!1;const a=f[e],o=f[e+1],l=f[e+2],s=f[e+3],c=f[e+60],u=f[e+61],d=f[e+62],m=f[e+63];if(!(l>0&&s>0&&c<d&&u<m&&a>=-32768&&o>=-32768&&a+l<=32768&&o+s<=32768&&c>=-32768&&u>=-32768&&d<=32768&&m<=32768))return!1;const h=(n?1:0)+.5/t+.125,p=a-c-h,_=o-u-h,E=d-(a+l)-h,x=m-(o+s)-h,g=1+2/t;for(let w=0;w<4;w++){const b=f[e+24+w];if(b===0)continue;const y=1.25*b;if(!(y>0&&y<=32768&&f[e+28+w]===1))return!1;const R=w===0||w===3?p:E,T=w<2?_:x;if(R>y||T>y)continue;const A=Math.max(y-R,0),k=Math.max(y-T,0);if(!(y>g&&A*A+k*k<(y-g)*(y-g)))return!1}return!0}function zx(e,t){if(Ko[e]===void 0||f[t+44]!==0||f[t+45]!==0||f[t+46]!==0||f[t+47]!==0)return!1;const r=t+(Pp(e)?28:24);return f[r]===0&&f[r+1]===0&&f[r+2]===0&&f[r+3]===0}function io(e,t,r){if(t===void 0)return e;const n=At[e];return vt[e]||n&&(!vt[t]||r.includes(n))?e:t}function Yp(e,t){const r=t<0,n=r?-t:t;if(r?va[n]:vt[n])return!1;const a=r?_n:At,o=a[n]||(a[n]=r?Eu(n):yu(n));return e.push(o),!0}function jp(e){return!e.done&&(e.postMode!==void 0||e.idx!==void 0&&e.idx!==qr)}function ku(e,t){if(t&&e.some(jp))return;const r=e.links;for(;r.length&&!(Yp(e,r.shift())&&t););r.length||(e.links=null)}function $p(e,t,r=!1){if(e<=0)return[];if($o&&xa&&fi&&(!ee.pending||ee.prog))return xn=ta,_i=t,Lt=[],Lt;if(xn===ta&&_i===t){if(Lt.length){let y=0;for(let R=0;R<Lt.length;R++){const T=Lt[R];T&&!T.done&&(Lt[y++]=T)}Lt.length=y}return!ee.prog&&ee.pending&&!ee.pending.done&&!Lt.includes(ee.pending)&&Lt.push(ee.pending),Lt.links&&ku(Lt,r),Lt}const n=[];!ee.prog&&ee.pending&&!ee.pending.done&&n.push(ee.pending);let a=!1,o=!1,l=0,s=0,c=!1,u=!1,d=!1,m=!1;const h=y=>{y&&!y.done&&n.push(y)},p=[];let _=0;const E=(y,R=-1)=>{if(vt[y])return;const T=1<<y;l&T||(l|=T,p.push(y)),!(_&T)&&(R<0||!zx(y,R))&&(_|=T)},x=y=>{y>=0&&vt[y]||(r?(n.links||=[]).push(y):Yp(n,y))},g=y=>{if(va[y])return;const R=1<<y;s&R||(s|=R,x(-y))},w=y=>{Qn||(Mr||(Mr=qt(ka(),_u,"adaptive")),d||(d=!0,h(Mr))),y&&!Jn&&(kr||(kr=qt(ka(),hu,"ad_peak")),m||(m=!0,h(kr)))},b=v.env("INVAR_BLUR_FUSED")!=="0"&&!(Be&&Q===0);for(let y=0;y<e;y++){const R=y*D,T=Math.round(f[R+5]);if(T===12)continue;if(T===14){const k=Math.abs(f[R+7]);if(k>0){const{k:F,sg:L}=ll(k*t,3,!1);F>=1&&g(1),L>.3&&g(2)}continue}const A=f[R+20]|0;if(T===8){E(8);const k=f[R+7]*t;if(k>.25){const{k:L,sg:N}=ll(k,2,!0);L>=1&&g(1),N>.3&&g(2)}const F=ed(y,e);for(let L=y+1;L<=y+F;L++){const N=Math.round(f[L*D+5]);N===5||N===6||N===8||N===9||N===12||N===14||N===15||(f[L*D+20]|0)<0||E(no(N)?N:qr)}y+=F}else if(T===15)E(4);else if(A<0){if(T===6?E(sf(R),R):E(Tu(T)),T===5||T===6){const k=Vp(R,T,t);if(k.isDual){g(1);const F=(k.dualWsp>0?k.dualWsp:14)*t/8,L=.75*(1-1/64)/3+1/6,N=Math.sqrt(Math.max(F*F-L,0));k.k===1&&N>=Js&&b&&g(8),N>.3&&g(6),k.sg>(k.k>0?.55:.3)&&g(2),g(5)}else if(k.isProgressive){(f[R+4]!==0||f[R+24]>0||f[R+25]>0||f[R+26]>0||f[R+27]>0||f[R+44]>0||f[R+45]>0||f[R+46]>0||f[R+47]>0)&&g(3);let F=0;for(let L=1;L<=k.k;L++){g(1);const N=Au(k.sp,L,k.k),$=F+.75*(1<<2*L-2),z=Math.max(N*N-$,0),X=Math.sqrt(z)/(1<<L);X>.3&&(b&&X<=qu&&g(7),(!b||X>Wu)&&g(2)),F=Math.max($,N*N)}g(4)}else{const F=k.isContained&&(f[R+4]!==0||f[R+24]>0||f[R+25]>0||f[R+26]>0||f[R+27]>0||f[R+44]>0||f[R+45]>0||f[R+46]>0||f[R+47]>0);F&&g(3),k.k>=2&&!F&&k.sg>.3&&(k.k>=3||k.sg>=Js)&&b?(g(8),k.k>=3&&g(1)):k.k>=1&&g(1),k.sg>.3&&g(2)}if(vr>0&&T===6&&f[R+14]<-.5&&!(f[R+7]<=.1&&f[R+11]<.12)){const F=.2126*f[R+8]+.7152*f[R+9]+.0722*f[R+10];w(f[R+11]>=.05&&F<.35)}}}else if(T===6)E(qr);else if(A===0&&T===0&&cc(y))!xa&&!c&&(c=!0,hn||(hn=qt(zn,pu,"rect")),h(hn));else{const k=A===0?Mu(T,R):Tu(T);A===0&&k===16&&Ws(R,t)?a=!0:A===0&&k===1&&Ws(R,t)?o=!0:E(k,A===0&&k!==si?R:-1),A===0&&T===0&&!fi&&!u&&(u=!0,pn||(pn=qt(zn,mu,"flat")),h(pn))}}for(const y of p)x(_&1<<y?y:io(y,Ko[y],n));if(a&&!(l&65536)&&x(io(16,ci,n)),o&&!(l&2)&&x(io(1,K0,n)),n.links&&ku(n,!0),!$o){let y=!Qn||!Jn;if(!y){for(const R of Cx)if(!vt[R]){y=!0;break}}if(!y){for(let R=1;R<=un;R++)if(!va[R]){y=!0;break}}y||($o=!0)}return xn=ta,_i=t,Lt=n,n}const Su=e=>!!(e&&typeof e.COMPLETION_STATUS_KHR=="number"),Dr=()=>Su(Ms),df=()=>!!(i&&typeof i.fenceSync=="function"&&typeof i.getSyncParameter=="function"&&i.SYNC_GPU_COMMANDS_COMPLETE===37143&&i.SYNC_STATUS===37140&&i.UNSIGNALED===37144&&i.SIGNALED===37145);function Fu(){const e={sync:null,signaled:!1,failed:!1};try{if(e.sync=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),e.sync)return i.flush(),gi.push(e),e}catch{}return sl(e,!0),e}function sl(e,t){if(e.sync){try{i.deleteSync(e.sync)}catch{}e.sync=null;const r=gi.indexOf(e);r>=0&&gi.splice(r,1)}e.signaled=!0,e.failed=t}function Lu(e){if(!e||e.signaled)return!0;let t;try{t=i.getSyncParameter(e.sync,i.SYNC_STATUS)}catch{}return t===i.UNSIGNALED?!1:(sl(e,t!==i.SIGNALED),!0)}function Qp(e){if(Dr()||!df()||!e||!e.length)return;let t=null;for(let n=0;n<e.length;n++){const a=e[n];a&&!a.done&&!a.fence&&(t||(t=[]),t.push(a))}if(!t)return;const r=Fu();for(let n=0;n<t.length;n++)t[n].fence=r}function Jp(e){return!e||e.done?!0:Dr()?!!i.getProgramParameter(e.p,Ms.COMPLETION_STATUS_KHR):Lu(e.fence)}function qx(e){if(!(!e||!e.length))for(let t=0;t<e.length;t++){const r=e[t];!r||r.done||(r.idx!==void 0?ff(r.idx):r.postMode!==void 0?Ru(r.postMode):r.label==="rect"?Xp():r.label==="flat"?Wp():r.label==="adaptive"?Kp():r.label==="ad_peak"?Hp():r.label==="veil"&&bh())}}function Du(){return!!((Dr()||df()&&typeof requestIdleCallback=="function")&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver))}function Zp(e){return e===0&&Fe.nonKhrEligible&&Fe.items===vu&&!Be}function Pu(){return!!((Dr()||df())&&it<0&&!globalThis.__mbrender&&!(typeof navigator<"u"&&navigator.webdriver)&&!ea&&cn===null)}function eh(){return!Dr()&&df()&&Pu()&&typeof i.flush=="function"&&typeof i.deleteSync=="function"&&typeof requestAnimationFrame=="function"&&!i.isContextLost()}function th(){return{fence:null,started:0,overdue:!1,baseline:!1,used:!1,failedCanvas:null}}function Wx(){if(!eh())return null;try{const e=v.renderInfo();if(typeof e=="string"&&qp.test(e))return th();Q===0&&Fe&&typeof e=="string"&&Sx.test(e)&&(Fe.nonKhrEligible=!0)}catch{}return null}function cl(){return document.hidden||ru||nu||window.closed}function Jt(e){const t=e?.turn;if(t){e.turn=null;try{t.timer!==void 0&&clearTimeout(t.timer)}catch{e.unlocked=!0}if(t.release)t.release();else if(t.controller)try{t.controller.abort()}catch{e.unlocked=!0}else e.unlocked=!0}}function Xx(e,t){if(e.unlocked)return!0;if(e.turn)return!!e.turn.release;const r=e.turn={pend:t},n=()=>{e.turn===r&&(e.unlocked=!0,Jt(e))};try{const a=globalThis.navigator?.locks;return a?.request?(typeof AbortController=="function"&&(r.controller=new AbortController),r.timer=setTimeout(()=>{r.release||n()},cf),a.request(Px,r.controller?{signal:r.controller.signal}:{},o=>{if(e.turn!==r)return;if(!o)return n();if(cl()||t.done||fn()?.isContextLost()){Jt(e);return}const l=r.timer;r.timer=void 0;try{clearTimeout(l),r.timer=setTimeout(n,cf)}catch{return n()}return new Promise(s=>{r.release=s})}).catch(n),!1):(n(),!0)}catch{return n(),!0}}function Kx(e,t){const r=e.find(jp);if(!r)return!1;if(!Xx(t,r))return!0;const n=r.postMode!==void 0,a=!n&&!r.prepared&&(xu(r.kind)||r.kind===0||r.kind===1||r.kind===16);try{const o=n?Ru(r.postMode):ff(r.idx,a);if(i.isContextLost())return!1;try{if(o&&ba&&Yo&&Te&&rh(r,o,n,a)&&!i.isContextLost()){const l=Fu();if(!l.failed)return l.draw=!0,l.vertexOnly=a,t.fence=l,t.started=performance.now(),!0}}catch{}return Be=null,!1}finally{t.fence||Jt(t)}}function rh(e,t,r,n,a=!1){let o,l=!0;try{if(i.activeTexture(i.TEXTURE0),a&&!r){if(gn||(gn=Rf(i.RGBA8,1,1,!0)),o=gn,!o)return!1;l=!1,i.bindFramebuffer(i.FRAMEBUFFER,o.fb)}else if(o=Rf(r?i.RGB10_A2:i.RGBA8,1,1,!0),!o)return!1;i.bindTexture(i.TEXTURE_2D,Te),i.bindTexture(i.TEXTURE_2D_ARRAY,ur);for(let u=1;u<=5;u++)i.activeTexture(i.TEXTURE0+u),i.bindTexture(i.TEXTURE_2D,Te);if(i.bindVertexArray(ba),i.disable(i.SCISSOR_TEST),r){i.disable(i.BLEND);const u=e.postMode===3||e.postMode===7?new Float32Array(36):null;return e.postMode===3?u.set([0,1,1,-1,0,0,1,1]):e.postMode===7&&(u[1]=1,u[16]=1),qe({t:Te,w:1,h:1},1,1,o,1,1,e.postMode,1,1,0,!1,u)}i.enable(i.BLEND),i.viewport(0,0,1,1);const s=new Float32Array(D);s.set([0,0,1,1,0,xu(e.kind)?6:e.kind,0,1,1,1,1,1]),s.set([0,0,1,1],16),st!==t.p&&(Zt(t.p),st=t.p),ph(s);const c=t.u;i.uniform2f(c.u_vp,1,1),i.uniform1f(c.u_scale,1),i.uniform1f(c.u_top,1);try{n&&i.enable(i.RASTERIZER_DISCARD),i.drawArraysInstanced(i.TRIANGLES,0,6,1)}finally{n&&i.disable(i.RASTERIZER_DISCARD),i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,mn||Te)}return!0}finally{o&&l&&(i.deleteFramebuffer(o.fb),i.deleteTexture(o.t)),ec(),i.bindTexture(i.TEXTURE_2D,null),ra()}}function Xs(){return bt=!0,rt=!0,nh(Q,Xr),!1}function nh(e,t){if(V||St)return;const r=e===0?typeof requestAnimationFrame=="function"?requestAnimationFrame:null:a=>J[e]&&!J[e].closed&&typeof J[e].win.requestAnimationFrame=="function"?J[e].win.requestAnimationFrame(a):0;if(!r)return;const n=r(()=>{let a=!1;Me(e,()=>{if(!(V||Xr!==t||St!==n)){if(St=0,!i||!Jr||i.isContextLost&&i.isContextLost()){e===0&&Jt(Be),Yt=0,$i=0,Ea=!1,bt=!1,a=!0;return}Bd(!0)&&Nu(),!St&&!bt&&(a=!0)}}),a&&oa()});St=n}function Pt(e,t,r){if(wa)return;const n=a=>{Me(e,()=>{Xr===t&&(wa=0,di=!1,Hx(e,t,a))})};r>0?typeof setTimeout=="function"&&(di=!1,wa=setTimeout(n,r)):typeof requestIdleCallback=="function"?(di=!0,wa=requestIdleCallback(n,{timeout:Fx})):typeof setTimeout=="function"&&(di=!1,wa=setTimeout(n,ao))}function wn(){Fe&&(Fe.nonKhrEligible=!1),ye&&ye.drawFence&&sl(ye.drawFence,!0),ye=null,Ot=0,of(gn,i),oa(!0)}function Cu(){for(const e of Uc)if(vt[Ko[e]]&&!vt[e]&&!At[e])return e;return-1}function Uu(e,t){return Fe.cursor<t||e&&Cu()>=0}function mf(){of(gn,i),ui=!1}function Hx(e,t,r){if(V||!i||!Fe||Xr!==t||!Du()||i.isContextLost&&i.isContextLost()){ol();return}const n=!Dr();if(n){if(!Zp(e)){wn();return}if(St||bt){ui=!1;return}}else if(St){Pt(e,t,wu);return}const a=n?Math.min(Fe.items.length,Bp):Fe.items.length;if(ye&&ye.phase!=="draw"){if(ye.phase==="drawWait"){const d=ye.drawFence;let m=!1;try{m=Lu(d)}catch{wn(),ol();return}if(!d||d.failed){wn();return}if(!m){if(++Ot>=zp){wn();return}Pt(e,t,Ot>=Gp?Op:ao);return}ye=null,Ot=0,Uu(n,a)?(ya=typeof requestIdleCallback=="function",Pt(e,t,bu)):mf(),oa(!0);return}const u=ye.type==="kind"?At[ye.idx]:ye.type==="post"?_n[ye.mode]:ye.peak?kr:Mr;if(u&&u===ye.pend&&!u.done){let d=!1;try{d=Jp(u)}catch{wn(),ol();return}if(n&&(!u.fence||u.fence.failed)){wn();return}if(!d){if(++Ot>=zp){n&&wn();return}Pt(e,t,Ot>=Gp?Op:ao);return}if(n&&ye.type==="kind"&&!vt[ye.idx]){ye.phase="draw",Ot=0,ya=typeof requestIdleCallback=="function",Pt(e,t,0);return}}else if(n&&ye.pend?.fence?.failed){wn();return}ye=null,Ot=0,Uu(n,a)?(ya=typeof requestIdleCallback=="function",Pt(e,t,bu)):n&&mf(),oa(!0);return}if(ya&&(ya=!1,typeof requestIdleCallback=="function")){Pt(e,t,0);return}const o=u=>{if((Fe.retries=(Fe.retries||0)+1)>=kx){ui=!1,Fe.retries=0;return}Pt(e,t,u)};if(n){if(!r||typeof r.timeRemaining!="function"){Pt(e,t,0);return}if(cl()||r.didTimeout||r.timeRemaining()<Mx){o(yi);return}}const l=typeof performance<"u"&&performance.now?performance.now():0;if(!n&&!Fe.checked){try{if(qp.test(v.renderInfo()))return}catch{return}Fe.checked=!0}if(ut.size||l<Fe.wheelUntil){n?o(yi):Pt(e,t,yi);return}const s=l-ks;if(n&&s<yi){o(Math.ceil(yi-Math.max(0,s)));return}if(!n&&s>0&&s<wu){Pt(e,t,Math.ceil(wu-s));return}if(n&&ye&&ye.phase==="draw"){if(ea){o(yi);return}const{idx:u,pend:d}=ye;if(vt[u]||!At[u]||At[u]!==d){ye=null,Ot=0,Uu(n,a)?(ya=typeof requestIdleCallback=="function",Pt(e,t,bu)):mf(),oa(!0);return}try{const m=ff(u);if(!i||i.isContextLost()){wn();return}if(m&&ba&&Yo&&Te&&rh(d,m,!1,!1,!0)&&!i.isContextLost()){const h=Fu();if(!h.failed&&h.sync){ye.phase="drawWait",ye.drawFence=h,Ot=0,Fe.retries=0,Pt(e,t,ao);return}}}catch{}wn();return}const c=()=>{if(!n&&typeof i.flush=="function")try{i.flush()}catch{}};for(;;){const u=Fe.cursor<a?-1:n?Cu():-1;if(Fe.cursor>=a&&u<0)break;const d=u>=0?{type:"kind",idx:u}:Fe.items[Fe.cursor++];if(d.type==="kind"){let m=d.idx;if(u<0&&m===16&&(!vt[ci]||vt[0]||At[0]||vt[16]||At[16])&&(m=0),vt[m]||At[m])continue;const h=yu(m);if(At[m]=h,n){if(Qp([h]),!h.fence||h.fence.failed||!h.fence.sync){wn();return}Fe.retries=0}else c();ye={type:"kind",idx:m,pend:h},Ot=0,Pt(e,t,ao);return}else if(d.type==="post"){if(va[d.mode]||_n[d.mode])continue;const m=Eu(d.mode);_n[d.mode]=m,c(),ye={type:"post",mode:d.mode,pend:m},Ot=0,Pt(e,t,ao);return}else{if(d.peak?Jn||kr:Qn||Mr)continue;const m=d.peak?kr=qt(ka(),hu,"ad_peak"):Mr=qt(ka(),_u,"adaptive");c(),ye={type:"ad",peak:d.peak,pend:m},Ot=0,Pt(e,t,ao);return}}n&&mf()}function Nu(){V||!Qi||!Fe||ui||!Du()||!Dr()&&(!Zp(Q)||St||bt||Fe.cursor>=Bp&&!ye&&Cu()<0)||(ui=!0,Pt(Q,Xr,yi))}let _r=null;function Iu(e){_r&&_r.u.u_img_mips&&i.uniform1i(_r.u.u_img_mips,e>0?e:1)}function Ks(e,t){let r=Math.max(e,t)|0,n=1;for(;r>1&&n<16;)r>>=1,n++;return n}function pf(){return Ne&&Ye&&Se&&Ye===Se[0].fb?Z[1]:0}function ah(){return Ye!=null&&(gr.includes(Ye)||Se&&Ye===Se[0].fb)?1:0}function fl(e){const t=ff(e);if(!t)return;_r=t;const r=t.gen!==Tt,n=!!t.u.u_ad_cur&&t.adCurSent!==Zr;if(st===t.p&&!r&&!n)return;if(st!==t.p&&(st=t.p,Zt(t.p)),!r){n&&(t.adCurSent=Zr,i.uniform1i(t.u.u_ad_cur,Zr));return}t.gen=Tt;const a=t.u,o=vn(),l=bn(),s=Wn();if(a.u_vp&&i.uniform2f(a.u_vp,Ti>0?Ti:o/s,Ri>0?Ri:l/s),a.u_origin&&i.uniform2f(a.u_origin,oo,lo),a.u_scale&&i.uniform1f(a.u_scale,s),a.u_blur_layer&&i.uniform1i(a.u_blur_layer,ah()),a.u_gamut){const c=Ke?1:0;i.uniform1f(a.u_gamut,c),t.gamutSent=c}a.u_top&&i.uniform1f(a.u_top,Ai>0?Ai:l-pf()),a.u_map&&i.uniform4fv(a.u_map,Mt),a.u_uvc&&i.uniform4fv(a.u_uvc,lt),a.u_gb&&i.uniform4fv(a.u_gb,$s),a.u_shape&&i.uniform4fv(a.u_shape,Ou),a.u_rad&&i.uniform4fv(a.u_rad,Gu),a.u_n&&i.uniform1i(a.u_n,Qs),a.u_through&&i.uniform1f(a.u_through,jn),a.u_glight&&i.uniform2f(a.u_glight,Math.cos(en),Math.sin(en)),a.u_ad_box&&i.uniform4fv(a.u_ad_box,Zn),a.u_ad_n&&i.uniform1i(a.u_ad_n,wl),a.u_ad_cur&&(t.adCurSent=Zr,i.uniform1i(a.u_ad_cur,Zr))}let Bu=0;function ih(){Bu||typeof setTimeout!="function"||(Bu=setTimeout(()=>{Bu=0,Em()},B1))}function hf(e,t){Va(e);const r=e.createTexture();if(!r)return null;e.bindTexture(e.TEXTURE_2D_ARRAY,r),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,e.RGBA8,4096,4096,Math.max(1,t));let n=e.isContextLost()===!0;for(let a=0;a<8&&!n;a++){const o=e.getError();if(typeof o!="number"||o===e.NO_ERROR)break;n=!0}return n?(e.deleteTexture(r),Va(e),ih(),null):(e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r)}function Ei(){if(i=dp(j).getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0}),!i)throw new Error("WebGL2 is required to run this application.");gu(),Ms=i.getExtension("KHR_parallel_shader_compile"),Fe={items:Up,cursor:0,checked:!1,wheelUntil:0},Y0=i.getParameter(i.MAX_ARRAY_TEXTURE_LAYERS)|0||256,pe=null,Ze=null,ft=!1,br=!1,vt=new Array(Gn).fill(null),va=new Array(un+1).fill(null),$o=!1,fi=null,ws=null,tc=-1,rc=-1,xa=null,ys=Es=Ts=Rs=null,Qn=null,Jn=null,jo=null,V0=null,_r=null,au={},$r={},Ua={},zn=nf(i.VERTEX_SHADER,kp),hn=qt(zn,pu,"rect"),pn=qt(zn,mu,"flat"),ee=bf(),Tt++,st=null,El(),As=null,La=i.getParameter(i.MAX_TEXTURE_SIZE)|0||2048,ba=i.createVertexArray(),i.bindVertexArray(ba),Nc=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,Nc),i.bufferData(i.ARRAY_BUFFER,new Float32Array([0,0,0,1,0,1,0,1,2,0,1,3,1,0,4,1,1,5]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,12,0),i.vertexAttribDivisor(0,0),mn=null,Vo=0,Yo=uh(16,1),i.activeTexture(i.TEXTURE0),ur=hf(i,dr),Te=i.createTexture(),i.bindTexture(i.TEXTURE_2D,Te),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,1,1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),Xi=!1,Wi=!1,Ke=0,Oo()}let ae=null,Sa=0,Fa=0,ot=null,dt=null,yn=0,En=0,oo=0,lo=0,Ti=0,Ri=0,Ai=0;const _f=4,oh=8,Vx=64;function Yx(e,t){const r=Math.min(t-1,e+oh+1);for(let n=e+1;n<=r;n++){const a=Math.round(f[n*D+5]);if(a===15)return n>e+1;if(a!==0||f[n*D+20]!==0)return!1}return!1}function lh(e){if(!(f[e+18]<f[e+16]||f[e+19]<f[e+17]))return!1;for(let t=16;t<20;t++)if(!Number.isFinite(f[e+t]))return!1;for(let t=40;t<D;t++)if(f[e+t]!==0)return!1;return!0}function sh(e,t,r=!1){const n=Math.min(t-1,e+(r?Vx:oh)+1);for(let a=e+1;a<=n;a++){const o=a*D,l=Math.round(f[o+5]);if(l===15){if(r){for(let c=40;c<60;c++)if(f[o+c]!==0)return-1}return a}if(!(l===0||l===2||r&&(l===1||l===3||l===11||l===16))||f[o+20]!==0)return-1}return-1}let Yr=[null,null,null,null],gr=[null,null,null,null],Hs=0,Vs=0,Se=null,Tn=0,Rn=0,xr=null;function ch(e,t){if(t<=e+1)return null;for(let r=e+1;r<t;r++){const n=r*D;if(f[n+5]!==0&&f[n+5]!==2||f[n+23]!==0||f[n+32]!==0||f[n+35]!==0)return null}return new Uint32Array(f.buffer,f.byteOffset+(e+1)*D*4,(t-e-1)*D)}function fh(e,t,r,n,a){const o=r/a,l=n/a,s=Math.fround(a);if(e.length!==t.length||t.length%D!==0)return!1;const c=new Float32Array(e.buffer,e.byteOffset,e.length),u=new Float32Array(t.buffer,t.byteOffset,t.length),d=1e-4;for(let m=0;m<t.length;m+=D){const h=u[m+60]!==0||u[m+61]!==0||u[m+62]!==0||u[m+63]!==0,p=c[m+60]!==0||c[m+61]!==0||c[m+62]!==0||c[m+63]!==0,_=u[m+44]!==0||u[m+45]!==0||u[m+46]!==0||u[m+47]!==0,E=c[m+44]!==0||c[m+45]!==0||c[m+46]!==0||c[m+47]!==0;if(h!==p||_!==E)return!1;for(let x=0;x<D;x++){const g=c[m+x],w=u[m+x];if(Number.isNaN(g)||Number.isNaN(w))return!1;if(x===0){if(!(Math.abs(w-(g+o))<=d))return!1}else if(x===1){if(!(Math.abs(w-(g+l))<=d))return!1}else if(x>=16&&x<=19){const b=x&1?l:o;if(Math.abs(g)>=1e8){if(t[m+x]!==e[m+x])return!1}else{if(!(Math.abs(w-(g+b))<=d))return!1;const y=x&1?n:r,R=g*a,T=w*a,A=x<18,k=A?Math.ceil:Math.floor;if(k(T-.5)-k(R-.5)!==y)return!1;const F=Math.round(R-.5);if(Math.abs(R-(F+.5))<.001||Math.abs(T-(Math.floor(T)+.5))<.001)for(let L=-1;L<=1;L++){const N=Math.fround((F+L+.5)/s),$=Math.fround((F+y+L+.5)/s);if((A?N>=g:N<=g)!=(A?$>=w:$<=w))return!1}}}else if(x>=40&&x<=43){const b=x&1?l:o;if(_){if(Math.abs(g)>=1e8){if(t[m+x]!==e[m+x])return!1}else if(!(Math.abs(w-(g+b))<=d))return!1}else if(t[m+x]!==e[m+x]&&!(Math.abs(w-(g+b))<=d))return!1}else if(x>=60&&x<=63){if(h){const b=x&1?l:o;if(Math.abs(g)>=1e8){if(t[m+x]!==e[m+x])return!1}else if(!(Math.abs(w-(g+b))<=d))return!1}}else if(x===33||x===34){const b=x===33?o:l;if(t[m+x]!==e[m+x]&&!(Math.abs(w-(g+b))<=d))return!1}else if(x===52||x===54||x===56||x===58){const b=x===56||x===58?o:l;if(u[m+x+1]!==0||c[m+x+1]!==0){if(!(Math.abs(w-(g+b))<=d))return!1}else if(t[m+x]!==e[m+x])return!1}else if(t[m+x]!==e[m+x])return!1}}return!0}function jx(e,t,r,n){const a=xr;if(!a||a.gamutP3!==(Ke?1:0)||a.tw!==t||a.th!==r||a.sc!==n||a.sigma!==e.sigma||a.w!==e.w||a.h!==e.h||a.blPyW!==Tn||a.blPyH!==Rn||!Se?.[a.k]?.t||a.k!==ll(e.sigma*n,3,!1).k||a.bits.length!==e.bits.length)return!1;if(a.px0===e.px0&&a.py0===e.py0&&a.pb0===e.pb0){for(let c=0;c<a.bits.length;c++)if(a.bits[c]!==e.bits[c])return!1;return!Ef()}if(v.env("INVAR_BLUR_SHIFT")==="0"||!(n>0))return!1;const o=e.px0-a.px0,l=e.py0-a.py0;return e.pb0-a.pb0!==-l?!1:fh(a.bits,e.bits,o,l,n)&&!Ef()}let La=2048;function uh(e,t){const r=i.createTexture();return i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA32F,e,t),r}const dh=new WeakMap;function Zt(e){i.useProgram(e),As=e}function mh(e){const t=As;if(!t)return;let r=dh.get(t);if(!r){const n=i.getUniformLocation(t,"u_inst");n&&i.uniform1i(n,6),r={loc:i.getUniformLocation(t,"u_base_inst"),sent:-1},dh.set(t,r)}r.loc&&r.sent!==e&&(i.uniform1i(r.loc,e),r.sent=e)}function ph(e){i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,Yo),i.texSubImage2D(i.TEXTURE_2D,0,0,0,16,1,i.RGBA,i.FLOAT,e,0),mh(0)}const Ve=new Float32Array(D);function gf(e,t){if(!(Se&&Tn>=e&&Rn>=t)){if(xr=null,Se&&i)for(const r of Se)i.deleteTexture(r.t),i.deleteFramebuffer(r.fb);Tn=Math.min(Math.max(vn(),e),Math.ceil(Math.max(e,Tn)/256)*256),Rn=Math.min(Math.max(bn(),t),Math.ceil(Math.max(t,Rn)/256)*256),Se=[];for(let r=0;r<4;r++)Se.push(An(i.RGBA8,Tn+(1<<r)-1>>r,Rn+(1<<r)-1>>r));Se.push(An(i.RGBA8,Tn,Rn));for(let r=1;r<4;r++)Se.push(An(i.RGBA8,Se[r].w,Se[r].h));i.bindFramebuffer(i.FRAMEBUFFER,null)}}function $x(e){return e>0?Se[4+e]:Se[4]}function Qx(e,t,r){if(Hs!==t||Vs!==r){if(i)for(let n=0;n<_f;n++)Yr[n]&&(i.deleteTexture(Yr[n]),Yr[n]=null),gr[n]&&(i.deleteFramebuffer(gr[n]),gr[n]=null);else Yr=[null,null,null,null],gr=[null,null,null,null];Hs=t,Vs=r}if(!Yr[e]){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,Math.max(1,t),Math.max(1,r)),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const a=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),Yr[e]=n,gr[e]=a}}let mt=H0(),ul=0,jr=new Int32Array(256),wt=new Int32Array(64);const Da=[0,0,0,0];let Pa=0,Ca=0,dl=0;const hh=new Float32Array(32),_h=new Float32Array(32),Jx=new Float32Array(36),Ys=new Float32Array(36);let js=0;const Mt=new Float32Array(4),lt=new Float32Array(4),$s=new Float32Array(4),Ou=new Float32Array(32),Gu=new Float32Array(32);let Qs=0,jn=0,xf=!1;function An(e,t,r){const n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texStorage2D(i.TEXTURE_2D,1,e,Math.max(1,t),Math.max(1,r)),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const a=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,a),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),{t:n,fb:a,w:Math.max(1,t),h:Math.max(1,r),format:e}}const zu=180,Js=1.5,qu=3.5,gh=32768,Wu=1.45,pt=16,vf=32,Zx=.42,ev=64,$n=32,xh=.09,vh=.5;function Xu(){const e=[];for(let t=0;t<pt;t++)e.push({active:!1,cx:0,cy:0,hx:0,hy:0,isDark:0,isInverting:0,through:0,tintA:0,lastBd:null,settleLeft:0,updatedSerial:0,seenSerial:0});return e}let Qn=null,$r={},Jn=null,Ua={},Na=[null,null],Ia=[null,null],Ba=null,so=null,co=0,Ge=Xu(),ml=0,Qr=0,Oa=!1,Mi=0,pl=0,vr=1,hl=0,_l=!1,gl=!1;function bf(){const e=[];for(let t=0;t<$n;t++)e.push({who:0,isNew:!1,seen:0,updated:0,settleLeft:0,cx:0,cy:0,hx:0,hy:0});return{prog:null,pending:null,U:{},tex:[null,null],fb:[null,null],cur:0,slots:e}}let ee=bf();function tv(){for(const e of ee.slots)Object.assign(e,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0})}function rv(){if(!ee.tex[0]){for(let e=0;e<2;e++){const t=i.createTexture();i.bindTexture(i.TEXTURE_2D,t),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,$n,1),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);const r=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0),i.disable(i.SCISSOR_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),ee.tex[e]=t,ee.fb[e]=r}ee.cur=0}}function bh(){if(ee.prog)return;const e=ee.pending;ee.pending=null;const t=ro(e||qt(ka(),Cp,"veil"));if(t){ee.prog=t;for(const r of["u_bd","u_prev","u_map","u_uvc","u_box","u_ink","u_param"])ee.U[r]=i.getUniformLocation(t,r)}}function Ku(e,t){if(vr<0)return;if(vr===0){for(let n=0;n<e;n++){const a=n*D;if(f[a+23]>=0)continue;const o=Math.round(f[a+5]);if(o!==2&&o!==7||!(f[a+6]>0))continue;const l=ee.slots.findIndex(s=>s.who===f[a+6]);l>=0&&(f[a+6]=-(l+1),Ut=-1)}return}let r=!1;for(let n=0;n<e;n++){const a=n*D;if(f[a+23]>=0)continue;const o=Math.round(f[a+5]);if(o!==2&&o!==7||f[a+6]===0)continue;if(f[a+6]<0){const c=Math.round(-f[a+6])-1;c>=0&&c<$n&&(ee.slots[c].seen=t);continue}r=!0;const l=f[a+6];let s=ee.slots.findIndex(c=>c.who===l);if(s<0){let c=1/0;for(let u=0;u<$n;u++){const d=ee.slots[u];if(d.who===0){s=u;break}d.seen!==t&&d.seen<c&&(c=d.seen,s=u)}if(s<0)continue;Object.assign(ee.slots[s],{who:l,isNew:!0,seen:0,updated:0,settleLeft:0})}ee.slots[s].seen=t,f[a+6]=-(s+1),Ut=-1}r&&!ct()&&(!ee.prog&&!ee.pending&&(ee.pending=qt(ka(),Cp,"veil")),rv())}function nv(e,t,r,n,a,o,l=null){if(vr<=0||!ot||!ee.tex[0])return;const s=f[e*D+20];let c=!1,u=!1;for(let d=t;d<r;d++){const m=d*D,h=Math.round(f[m+5]);if((h===5||h===6)&&f[m+20]<0&&f[m+20]!==s){if(!l)break;u=!0;continue}if(h!==7||f[m+23]>=0||f[m+6]>=0)continue;const p=l?l[d]:0;if(u?p!==(s|0):p<0)continue;const _=Math.round(-f[m+6])-1;if(_<0||_>=$n)continue;const E=ee.slots[_];if(E.updated===o)continue;if(!c){if(!ee.prog&&(bh(),!ee.prog))return;i.disable(i.BLEND),i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.READ_FRAMEBUFFER,ee.fb[ee.cur]),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.fb[1-ee.cur]),i.blitFramebuffer(0,0,$n,1,0,0,$n,1,i.COLOR_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,ee.fb[1-ee.cur]),i.viewport(0,0,$n,1),i.enable(i.SCISSOR_TEST),Zt(ee.prog),st=ee.prog,i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,ot),i.uniform1i(ee.U.u_bd,0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,ee.tex[ee.cur]),i.uniform1i(ee.U.u_prev,1),i.uniform4fv(ee.U.u_map,Mt),i.uniform4fv(ee.U.u_uvc,lt),c=!0}const[x,g,w,b]=Ho(f,m);i.scissor(_,0,1,1),i.uniform4f(ee.U.u_box,x,g,w,b),i.uniform4f(ee.U.u_ink,f[m+8],f[m+9],f[m+10],1),i.uniform4f(ee.U.u_param,E.isNew?1:0,a,_,xh),i.drawArrays(i.TRIANGLES,0,3),E.isNew?E.settleLeft=0:n?E.settleLeft=vh:E.settleLeft=Math.max(E.settleLeft-a,0),E.isNew=!1,E.updated=o,E.cx=x,E.cy=g,E.hx=w,E.hy=b}return c&&(ee.cur=1-ee.cur),c}function av(e,t){let r=!1;for(let n=0;n<$n;n++){const a=ee.slots[n];if(a.who!==0){if(e&&a.seen!==t){Object.assign(a,{who:0,isNew:!1,seen:0,updated:0,settleLeft:0});continue}a.settleLeft>0&&(r=!0)}}return r}let ki=0,xl=0,vl=0,bl=0,Jr=!1;const Zn=new Float32Array(pt*4);let wl=0,Zr=0,yl=0,Si=!1;function iv(){for(let e=0;e<pt;e++){const t=Ge[e];t.active=!1,t.settleLeft=0,t.updatedSerial=0,t.seenSerial=0,t.lastBd=null}ml=0,Oa=!1,wl=0,Zr=0}function ov(){if(!Na[0]){for(let e=0;e<2;e++){const t=i.createTexture();i.bindTexture(i.TEXTURE_2D,t),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,pt,1),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const r=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,t,0),Na[e]=t,Ia[e]=r}co=0}}function lv(){if(Ba)return;const e=i.createTexture();i.bindTexture(i.TEXTURE_2D,e),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,vf,pt),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const t=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,t),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0),Ba=e,so=t}function Hu(){if(vr<0){wl=0;return}let e=0;for(let t=0;t<pt;t++){const r=Ge[t];r.active?(Zn[t*4]=r.cx,Zn[t*4+1]=r.cy,Zn[t*4+2]=r.hx,Zn[t*4+3]=r.hy,e=t+1):(Zn[t*4]=-1e9,Zn[t*4+1]=-1e9,Zn[t*4+2]=-1e9,Zn[t*4+3]=-1e9)}wl=e}function wh(e,t,r,n,a,o,l,s=!1,c=null){if(vr<=0||o<0)return[];const u=e*D;if(Math.round(f[u+5])!==6)return[];const m=f[u+23]>0,h=[];if(m){const E=f[u+7]<=.1&&f[u+11]<.12;if(f[u+14]<-.5&&!E){const g=.2126*f[u+8]+.7152*f[u+9]+.0722*f[u+10];h.push({cx:(r.gb[0]+r.gb[2])*.5,cy:(r.gb[1]+r.gb[3])*.5,hx:Math.max((r.gb[2]-r.gb[0])*.5,1),hy:Math.max((r.gb[3]-r.gb[1])*.5,1),isDark:f[u+11]>=.05&&g<.35?f[u+11]>.42?2:1:0,isInverting:f[u+6]<0?1:0,tintA:Math.min(Math.max(f[u+11],0),1)})}}else{const E=f[u+20];for(let x=e;x<t&&h.length<pt;x++){const g=x*D;if(f[g+20]!==E||Math.round(f[g+5])!==6||f[g+23]>0)continue;const w=f[g+7]<=.1&&f[g+11]<.12;if(!(f[g+14]<-.5)||w)continue;const y=.2126*f[g+8]+.7152*f[g+9]+.0722*f[g+10];h.push({cx:f[g]+f[g+2]*.5,cy:f[g+1]+f[g+3]*.5,hx:Math.max(f[g+2]*.5,1),hy:Math.max(f[g+3]*.5,1),isDark:f[g+11]>=.05&&y<.35?f[g+11]>.42?2:1:0,isInverting:f[g+6]<0?1:0,tintA:Math.min(Math.max(f[g+11],0),1)})}}const p=r&&r.through?1:0,_=[];for(const E of h){let x=-1,g=0,w=!1;for(let T=0;T<pt;T++){const A=Ge[T];if(A.active&&A.seenSerial===l&&A.isDark>0==E.isDark>0&&Math.hypot(E.cx-A.cx,E.cy-A.cy)<=2){x=T,(A.isDark!==E.isDark||A.isInverting!==E.isInverting||Math.abs(A.tintA-E.tintA)>.002||A.through!==p)&&(A.isDark=E.isDark,A.isInverting=E.isInverting,A.tintA=E.tintA,A.through=p,w=!0);break}}if(x<0){let T=ev+.001;for(let k=0;k<pt;k++){const F=Ge[k];if(!F.active||F.seenSerial===l||F.isDark>0!=E.isDark>0)continue;const L=Math.hypot(E.cx-F.cx,E.cy-F.cy);L<=T&&(T=L,x=k)}if(x<0){for(let F=0;F<pt;F++)if(!Ge[F].active){x=F;break}if(x<0){let F=1/0;for(let L=0;L<pt;L++)Ge[L].seenSerial!==l&&Ge[L].seenSerial<F&&(F=Ge[L].seenSerial,x=L);x<0&&(x=0)}g=1;const k=Ge[x];k.active=!0,k.isDark=E.isDark,k.isInverting=E.isInverting,k.through=p,k.tintA=E.tintA,k.lastBd=null,k.settleLeft=0,k.updatedSerial=0}else(Ge[x].isDark!==E.isDark||Ge[x].isInverting!==E.isInverting||Math.abs(Ge[x].tintA-E.tintA)>.002||Ge[x].through!==p)&&(Ge[x].isDark=E.isDark,Ge[x].isInverting=E.isInverting,Ge[x].through=p,Ge[x].tintA=E.tintA,w=!0);const A=Ge[x];A.cx=E.cx,A.cy=E.cy,A.hx=E.hx,A.hy=E.hy,A.seenSerial=l}const b=Ge[x];if(!g&&!w&&b.updatedSerial===l)continue;const y=c&&b.lastKey?c!==b.lastKey:b.lastBd!==a,R=n||w||!s&&y;b.lastKey=c,(g||R||b.settleLeft>0)&&(g||b.tintA>=.88?b.settleLeft=0:R?b.settleLeft=Zx:b.settleLeft=Math.max(0,b.settleLeft-o),b.lastBd=a,b.updatedSerial=l,_.push({sid:x,isNew:g,isDark:b.isDark,isInverting:b.isInverting,through:b.through,tintA:b.tintA,cx:b.cx,cy:b.cy,hx:b.hx,hy:b.hy}))}return _}function yh(e,t,r,n,a){let o=a?0:Zr;if(vr>=0&&e<t){const l=e*D;if(Math.round(f[l+5])===6){const s=f[l+23]>0,c=s?e+1:t;for(let u=e;u<c;u++){const d=u*D;if(Math.round(f[d+5])!==6||!s&&f[d+23]>0)continue;const m=f[d+7]<=.1&&f[d+11]<.12;if(f[d+14]>=-.5||m)continue;const h=.2126*f[d+8]+.7152*f[d+9]+.0722*f[d+10],p=f[d+11]>=.05&&h<.35?f[d+11]>.42?2:1:0,_=s?(r[0]+r[2])*.5:f[d]+f[d+2]*.5,E=s?(r[1]+r[3])*.5:f[d+1]+f[d+3]*.5;let x=-1;for(let g=0;g<pt;g++){const w=Ge[g];if(w.active&&(vr===0||w.seenSerial===n)&&w.isDark>0==p>0&&Math.hypot(_-w.cx,E-w.cy)<=2){x=g;break}}if(x>=0){for(let g=0;g<pt;g++)o&1<<g&&Ge[g].active&&Math.hypot(_-Ge[g].cx,E-Ge[g].cy)<=2&&(o&=~(1<<g));o|=1<<x}}}}return o!==Zr?(Zr=o,!0):!1}function sv(e,t){if(!e.length||!ot||!Kp())return;ov();const r=co,n=1-r,a=e.some(l=>l.isDark>0);i.disable(i.BLEND),i.disable(i.SCISSOR_TEST);let o=!1;if(a&&Hp()){lv(),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,Te),i.bindFramebuffer(i.FRAMEBUFFER,so),i.viewport(0,0,vf,pt),i.enable(i.SCISSOR_TEST),Zt(Jn),st=Jn,i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,ot),i.uniform1i(Ua.u_bd,0),i.uniform4fv(Ua.u_map,Mt),i.uniform4fv(Ua.u_uvc,lt);for(const l of e)l.isDark<=0||(i.scissor(0,l.sid,vf,1),i.uniform4f(Ua.u_box,l.cx,l.cy,l.hx,l.hy),i.drawArrays(i.TRIANGLES,0,3));i.disable(i.SCISSOR_TEST),o=!0}i.bindFramebuffer(i.READ_FRAMEBUFFER,Ia[r]),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ia[n]),i.blitFramebuffer(0,0,pt,1,0,0,pt,1,i.COLOR_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,Ia[n]),i.viewport(0,0,pt,1),i.enable(i.SCISSOR_TEST),Zt(Qn),st=Qn,i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,ot),i.uniform1i($r.u_bd,0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Na[r]),i.uniform1i($r.u_prev,1),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,o&&Ba?Ba:Te),i.uniform1i($r.u_peak,2),i.uniform4fv($r.u_map,Mt),i.uniform4fv($r.u_uvc,lt);for(const l of e)i.scissor(l.sid,0,1,1),i.uniform4f($r.u_box,l.cx,l.cy,l.hx,l.hy),i.uniform4f($r.u_param,l.isDark>0?l.isDark+l.tintA:-l.tintA,l.isNew+(l.through?2:0)+(l.isInverting?4:0),t,l.sid),i.drawArrays(i.TRIANGLES,0,3);i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,Te),i.activeTexture(i.TEXTURE0),co=n}function Vu(){if(it>=0)return 1/60;const e=performance.now()/1e3,t=ml>0?Math.min(Math.max(e-ml,0),.1):1/60;return ml=e,t}function Yu(e){if(Mi||it>=0||ea)return;Mi=(e===0?requestAnimationFrame:r=>J[e]&&!J[e].closed?J[e].win.requestAnimationFrame(r):0)(()=>{Me(e,()=>{if(Mi=0,!(V||!Oa&&!a0()||ki<=0)&&!(St||bt)){if(e===0?Kn:J[e]?.pending){Yu(e);return}Wt=!0,rt=!1,Ct=[],ct()?ge.backend.presentFromCache():Bd(!0)}})})}function ju(e,t){let r=!1;for(let n=0;n<pt;n++){const a=Ge[n];if(a.active){if(e&&a.seenSerial!==t){a.active=!1,a.settleLeft=0,a.lastBd=null;continue}a.settleLeft>0&&(r=!0)}}av(e,t)&&(r=!0),Oa=r,r&&Yu(Q)}function wf(){for(const e of mt)e.valid=!1,e.refs=null;if(Re&&Re.glassSlots)for(let e=0;e<Re.glassSlots.length;e++)Re.glassSlots[e].valid=!1,Re.glassSlots[e].refs=null}function fo(e,t){if(!e||!e.valid||!e.under||!e.picked)return!1;const r=e.under;for(let n=0;n<e.picked;n++)if(r[n*D+20]===t)return!0;return!1}function uo(e){const t=Math.fround(e);for(let r=0;r<Wr;r++)fo(mt[r],t)&&(mt[r].valid=!1,mt[r].refs=null);if(Re&&Re.glassSlots)for(let r=0;r<Re.glassSlots.length;r++)fo(Re.glassSlots[r],t)&&(Re.glassSlots[r].valid=!1,Re.glassSlots[r].refs=null);if(Fr)for(let r=0;r<He;r++){const n=J[r];if(!(!n||r===Q)){if(n.glassSlots)for(let a=0;a<Wr;a++)fo(n.glassSlots[a],t)&&(n.glassSlots[a].valid=!1,n.glassSlots[a].refs=null);if(n.wgpuWin&&n.wgpuWin.glassSlots)for(let a=0;a<n.wgpuWin.glassSlots.length;a++)fo(n.wgpuWin.glassSlots[a],t)&&(n.wgpuWin.glassSlots[a].valid=!1,n.wgpuWin.glassSlots[a].refs=null)}}}function El(e=!1){ae=null,Sa=0,Fa=0,ot=null,dt=null,yn=0,En=0,oo=0,lo=0,Ti=0,Ri=0,Ai=0,Yr=[null,null,null,null],gr=[null,null,null,null],Hs=0,Vs=0,Se=null,Tn=0,Rn=0,xr=null;for(let t=0;t<Wr;t++){const r=mt[t];r.bt=null,r.bfb=null,r.bw=0,r.bh=0,r.bf=0,r.valid=!1,r.lastFrame=0}Na=[null,null],Ia=[null,null],Ba=null,so=null,co=0,wf(),iv(),e||(ee.tex=[null,null],ee.fb=[null,null],ee.cur=0,tv(),Jr=!1)}function Eh(e=!1){if(ae&&i)for(const t of ae)i.deleteTexture(t.t),i.deleteFramebuffer(t.fb);if(dt&&i)for(const t of dt)i.deleteTexture(t.t),i.deleteFramebuffer(t.fb);if(xr=null,Se&&i)for(const t of Se)i.deleteTexture(t.t),i.deleteFramebuffer(t.fb);if(i){for(let t=0;t<_f;t++)Yr[t]&&i.deleteTexture(Yr[t]),gr[t]&&i.deleteFramebuffer(gr[t]);for(let t=0;t<Wr;t++){const r=mt[t];r.bt&&(i.deleteFramebuffer(r.bfb),i.deleteTexture(r.bt)),r.under=null,r.underN=0,r.refs=null}for(let t=0;t<2;t++)Ia[t]&&i.deleteFramebuffer(Ia[t]),Na[t]&&i.deleteTexture(Na[t]),!e&&ee.fb[t]&&i.deleteFramebuffer(ee.fb[t]),!e&&ee.tex[t]&&i.deleteTexture(ee.tex[t]);so&&i.deleteFramebuffer(so),Ba&&i.deleteTexture(Ba)}El(e)}function yf(){if(js++,Si){if(Fe&&Fe.items!==vu&&(Fe.items=vu,Fe.cursor=0),yl=0,i)for(let e=0;e<Wr;e++){const t=mt[e];t.bt&&js-t.lastFrame>=zu&&(i.deleteFramebuffer(t.bfb),i.deleteTexture(t.bt),t.bt=null,t.bfb=null,t.bw=0,t.bh=0,t.bf=0,t.under=null,t.underN=0,t.refs=null,t.valid=!1,t.lastFrame=0)}}else yl<zu&&++yl===zu&&(ae||mt.some(e=>e.bt))&&Eh();Si=!1}function cv(){for(let e=0;e<He;e++){const t=J[e];!t||e!==0&&t.closed||Me(e,()=>{Eh(e===0&&Be&&bt&&Jr),yl=0,pe&&i&&(i.deleteTexture(pe.t),i.deleteFramebuffer(pe.fb)),Ze&&i&&(i.deleteTexture(Ze.t),i.deleteFramebuffer(Ze.fb)),pe=null,Ze=null,ft=!1,br=!1})}nr.length>D*8192&&(nr=new Float32Array(0)),jr.length>4096&&(jr=new Int32Array(256)),Le.kind.length>16384&&wv(),f.length>D*8192&&!(Q===0&&Be&&bt)&&(f=new Float32Array(D*4096))}function $u(){Be&&(Jt(Be),Me(0,()=>{zs(),Yt=0,Ea=!1}))}function Qu(){Me(0,()=>{Yt>0&&(Ea=!0)})}function Ju(){!Be||cl()||Me(0,()=>{!bt||!Jr||!i||i.isContextLost()||(Be.fence&&(Be.started=performance.now()),nh(0,Xr))})}document.addEventListener("visibilitychange",()=>{if(document.hidden)Qu(),$u(),cv();else{Ju();for(const e of xe.values())Mo(e)&&e.doc===document&&e.videoDirty&&vc(e)}}),document.addEventListener("freeze",()=>{nu=!0,Qu(),$u()}),document.addEventListener("resume",()=>{nu=!1,Ju()}),window.addEventListener("pagehide",e=>{ru=!0,Qu(),$u(),Be&&!e.persisted&&Me(0,()=>qs(gi))}),window.addEventListener("pageshow",()=>{ru=!1,Ju()});function Th(e,t){if(!(ae&&Sa>=e&&Fa>=t)){if(ae)for(const r of ae)i.deleteTexture(r.t),i.deleteFramebuffer(r.fb);Sa=Math.min(Math.max(vn(),e),Math.max(512,Math.ceil(Math.max(e,Sa)/256)*256)),Fa=Math.min(Math.max(bn(),t),Math.max(512,Math.ceil(Math.max(t,Fa)/256)*256)),ae=[];for(let r=0;r<4;r++)ae.push(An(r===0?i.RGBA8:i.RGB10_A2,Sa+(1<<r)-1>>r,Fa+(1<<r)-1>>r));ae.push(An(i.RGB10_A2,Sa,Fa));for(let r=1;r<4;r++)ae.push(An(i.RGB10_A2,ae[r].w,ae[r].h));i.bindFramebuffer(i.FRAMEBUFFER,null)}}function Zs(e){return e>0?ae[4+e]:ae[4]}function fv(e,t){return!e||e.fb==null||!i||typeof i.invalidateFramebuffer!="function"||Jm()?!1:t?!!(Se&&Se.includes(e)):!!(ae&&e!==ae[0]&&ae.includes(e))}function Rh(e,t){if(dt&&yn>=e&&En>=t)return;if(dt)for(const l of dt)i.deleteTexture(l.t),i.deleteFramebuffer(l.fb);const r=Math.max(vn(),2048),n=Math.max(bn(),2048),a=Math.max(e,Math.min(r,e+255&-256)),o=Math.max(t,Math.min(n,t+255&-256));yn=Math.max(a,yn),En=Math.max(o,En),dt=[An(i.RGBA8,yn,En),An(i.RGBA8,yn+1>>1,En+1>>1),An(i.RGBA8,yn+3>>2,En+3>>2),An(i.RGBA8,yn,En)],i.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(e,t,r,n,a,o,l,s,c,u,d=!1,m=null,h=0,p=0){const _=Ru(l);if(!_)return!1;st!==_.p&&(st=_.p,Zt(_.p));const E=_.u;return i.bindFramebuffer(i.FRAMEBUFFER,n.fb),fv(n,d)&&i.invalidateFramebuffer(i.FRAMEBUFFER,[i.COLOR_ATTACHMENT0]),d&&(i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),i.viewport(0,0,a,o),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,e.t),E.u_a&&i.uniform4f(E.u_a,1/e.w,1/e.h,l,s),E.u_b&&(l===1||l===8?i.uniform4f(E.u_b,(h+t-.5)/e.w,(p+r-.5)/e.h,h/e.w,p/e.h):i.uniform4f(E.u_b,(t-.5)/e.w,(r-.5)/e.h,c,u)),m&&E.u_c&&i.uniform4fv(E.u_c,m),i.drawArrays(i.TRIANGLES,0,3),!0}function ec(){i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,null),i.activeTexture(i.TEXTURE0)}let pe=null,Ze=null,ft=!1,Ye=null,tc=-1,rc=-1,ea=!1,Ct=[],rt=!1,Wt=!1,Mn=!1,er=!1,Ne=!1,br=!1,mo=0,po=0,Tl=0,Rl=0,ho=0,_o=0;const Z=[0,0,0,0];let en=0;function Zu(e=!1){if(Re&&(Re.cvOk=!1,Re.swapOk=!1),e)for(const t of Object.values(J))t&&t.wgpuWin&&(t.wgpuWin.cvOk=!1,t.wgpuWin.swapOk=!1)}function Ah(e){const t=Number.isFinite(e)&&e!==0?e:0;t!==en&&(en=t,Tt++,ft=!1,Zu(!1))}function Mh(e,t,r,n){Wt=!0,r<0||n<0?rt=!0:r>0&&n>0&&Ct.push([e,t,r,n])}function kh(e,t,r,n,a,o){const l=a|0,s=o|0;if(!(l===0&&s===0)){if(Wt=!0,br){rt=!0,br=!1;return}br=!0,mo=e,po=t,Tl=r,Rl=n,ho=l,_o=s}}function uv(){const e=j.width,t=j.height,r=e*4,n=new Uint8Array(r*t),a=new Uint8Array(r*t);i.readPixels(0,0,e,t,i.RGBA,i.UNSIGNED_BYTE,n);for(let o=0;o<t;o++)a.set(n.subarray((t-1-o)*r,(t-o)*r),o*r);return{w:e,h:t,px:a}}function dv(){const e=i.getExtension("WEBGL_debug_renderer_info");return e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)}function mv(e){return e===11?ds:e!==10||(us=i.getExtension("WEBGL_lose_context"),!us)?!1:(ds=!1,us.loseContext(),!0)}function Ef(){return!i||typeof i.isContextLost=="function"&&i.isContextLost()}const Tf={kind:"webgl2",info:dv,readCanvasRgba:uv,drive:mv,present:eb,canPresentQuiet:O_,renderDirty:Mh,renderScrollShift:kh,glassLightAngle:Ah,isLost:Ef};let et=Tf;v.backendKind=()=>te,v.backendInfo=()=>{let e="";if(te==="webgpu"||te==="webgl2"&&i)try{e=String(et.info()??"")}catch{e=""}return{backend:te,requested:Oc(),fallbackReason:Pe,renderer:e}},v.glassLightAngle=e=>et.glassLightAngle(e),v.renderDirty=(e,t,r,n)=>et.renderDirty(e,t,r,n),v.renderScrollShift=(e,t,r,n,a,o)=>et.renderScrollShift(e,t,r,n,a,o);function Sh(e,t,r){const n=Wt,a=rt,o=Ct;if(Wt=!1,rt=!1,Ct=[],!n||a||!e||Mn)return null;const l=j.width,s=j.height,c=[];for(let u=0;u<o.length;u++){const[d,m,h,p]=o[u];if(d*oe>=l||m*oe>=s||(d+h)*oe<=0||(m+p)*oe<=0)continue;const _=Math.max(0,Math.floor(d*oe)-1),E=Math.max(0,Math.floor(m*oe)-1),x=Math.min(l,Math.ceil((d+h)*oe)+1),g=Math.min(s,Math.ceil((m+p)*oe)+1);x>_&&g>E&&(c.push([_,s-g,x-_,g-E]),t&&u>=r&&t.push([_,s-g,x,s-E]))}return c}function Rf(e,t,r,n){let a,o;try{if(a=i.createTexture(),!a)return null;if(i.bindTexture(i.TEXTURE_2D,a),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texStorage2D(i.TEXTURE_2D,1,e,t,r),o=i.createFramebuffer(),o&&(i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,a,0),!n||i.checkFramebufferStatus(i.FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE))return{t:a,fb:o,w:t,h:r}}catch(l){if(!n)throw l}return o&&i.deleteFramebuffer(o),a&&i.deleteTexture(a),null}function pv(e=!1){const t=j.width,r=j.height;if(pe&&pe.w===t&&pe.h===r||(pe&&(i.deleteTexture(pe.t),i.deleteFramebuffer(pe.fb)),Ze&&(i.deleteTexture(Ze.t),i.deleteFramebuffer(Ze.fb),Ze=null),pe=null,ft=!1,!(t>0&&r>0)))return;const n=Q===0&&Be;if(n&&n.failedCanvas){if(n.failedCanvas.w===t&&n.failedCanvas.h===r)return;n.failedCanvas=null}pe=Rf(i.RGBA8,t,r,e),e&&!pe&&(n.failedCanvas={w:t,h:r})}function Fh(){const e=j.width,t=j.height;Ze&&Ze.w===e&&Ze.h===t||(Ze&&(i.deleteTexture(Ze.t),i.deleteFramebuffer(Ze.fb)),Ze=null,e>0&&t>0&&(Ze=Rf(i.RGBA8,e,t,!0)))}function Af(){return!(jt>0)||!(Dt>0)||!(oe>0)||Math.abs(jt*oe-j.width)>=.5||Math.abs(Dt*oe-j.height)>=.5}function nc(e,t,r,n,a,o,l){let s=!0;for(;s&&r>e&&n>t;){s=!1;for(let c=0;c<l.length&&r>e&&n>t;c++){const u=l[c];u[0]<=e&&u[2]>=r&&(u[1]<=t&&u[3]>t&&(t=u[3],s=!0),u[3]>=n&&u[1]<n&&(n=u[1],s=!0)),n>t&&u[1]<=t&&u[3]>=n&&(u[0]<=e&&u[2]>e&&(e=u[2],s=!0),u[2]>=r&&u[0]<r&&(r=u[0],s=!0))}}r>e&&n>t&&i.blitFramebuffer(e+a,t+o,r+a,n+o,e,t,r,n,i.COLOR_BUFFER_BIT,i.NEAREST)}const hv=3,_v=8,gv=32;function Lh(e,t,r){if(!t)return e&&{...e,parts:Dh(e.parts.concat(r))};const n=j.width,a=j.height,o=Math.max(0,Math.ceil(mo*oe-1e-6)),l=Math.min(n,Math.floor((mo+Tl)*oe+1e-6)),s=a-Math.max(0,Math.ceil(po*oe-1e-6)),c=a-Math.min(a,Math.floor((po+Rl)*oe+1e-6)),u=ho,d=-_o;if(!e)return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:u,dy:d,parts:r,spent:0};const m=Ph(r);if(e.bx0!==o||e.bx1!==l||e.by0Gl!==c||e.by1Gl!==s)return null;const h=[],p=(E,x,g,w)=>{g>E&&w>x&&h.push([E,x,g-E,w-x])};for(const[E,x,g,w]of e.parts){const b=E+g,y=x+w,R=Math.max(E,o),T=Math.max(x,c),A=Math.min(b,l),k=Math.min(y,s);if(A<=R||k<=T){p(E,x,b,y);continue}p(Math.max(o,R+u),Math.max(c,T+d),Math.min(l,A+u),Math.min(s,k+d)),p(E,x,b,T),p(E,k,b,y),p(E,T,R,k),p(A,T,b,k)}const _=Dh(h.concat(r));return{bx0:o,by0Gl:c,bx1:l,by1Gl:s,dx:e.dx+u,dy:e.dy+d,parts:_,spent:e.spent+hv*Math.max(0,Ph(_)-m)}}function Dh(e){if(e.length>gv)return e;for(let t=0;t<e.length;t++)for(let r=t+1;r<e.length;r++){const n=e[t],a=e[r],o=Math.min(n[0],a[0]),l=Math.min(n[1],a[1]),s=Math.max(n[0]+n[2],a[0]+a[2])-o,c=Math.max(n[1]+n[3],a[1]+a[3])-l;if(!(s*c>n[2]*n[3]+a[2]*a[3]+4096)){e[t]=[o,l,s,c],e.splice(r,1),t=-1;break}}return e}const Ph=e=>e.reduce((t,r)=>t+r[2]*r[3],0);function Ch(e,t){return t.length<=_v&&e.spent<=j.width*j.height&&cn===null&&!ea&&it<0}function xv(e,t,r,n){const a=j.width,o=j.height;if(!(a>0&&o>0)||Af())return!1;const{bx0:l,by0Gl:s,bx1:c,by1Gl:u,dx:d,dy:m}=n,h=c-l,p=u-s;if(h<=0||p<=0||Math.abs(d)>=h||Math.abs(m)>=p)return!1;const _=[];for(let b=0;b<r.length;b++){const y=r[b],R=Math.max(0,y[0]),T=Math.max(0,y[1]),A=Math.min(a,y[0]+y[2]),k=Math.min(o,y[1]+y[3]);A>R&&k>T&&_.push([R,T,A,k])}i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.READ_FRAMEBUFFER,e),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,t),s>0&&nc(0,0,a,s,0,0,_),u<o&&nc(0,u,a,o,0,0,_),l>0&&nc(0,s,l,u,0,0,_),c<a&&nc(c,s,a,u,0,0,_);const E=Math.max(l,l+d),x=Math.min(c,c+d),g=Math.max(s,s+m),w=Math.min(u,u+m);return x>E&&w>g&&nc(E,g,x,w,-d,-m,_),i.bindFramebuffer(i.FRAMEBUFFER,t),!0}function go(e,t,r,n=null,a=!1,o=xf){const l=e*D,s=Math.round(f[l+5]),c=Wn(),u=Vp(l,s,c),{isContained:d,isProgressive:m,blur:h,dualW:p,isDual:_,dualWsp:E,sp:x,k:g,sg:w}=u,b=s===6&&f[l+23]>0,y=s===6&&!b,R=s===6&&Math.abs(f[l+7])<.01&&f[l+11]>.005&&f[l+11]<.31?2.2:1;let T=d||m?0:3*h+(s===6?f[l+21]*R*(1+Math.abs(f[l+22]))+Math.max(f[l+23],0):0)+2,A=1e9,k=1e9,F=-1e9,L=-1e9,N=0;a||(hh.fill(0),_h.fill(0));const $=hh,z=_h;for(let P=e;P<t;P++){const S=P*D;let I=Math.max(f[S],f[S+16]),Y=Math.max(f[S+1],f[S+17]),le=Math.min(f[S]+f[S+2],f[S+18]),he=Math.min(f[S+1]+f[S+3],f[S+19]);if(s===6){const ie=Math.max(y?f[S+23]:f[l+23],0)+(y&&f[S+23]<=-2.5?13:y&&f[S+23]<-.5?8:0);if(I=f[S]-ie,Y=f[S+1]-ie,le=f[S]+f[S+2]+ie,he=f[S+1]+f[S+3]+ie,!a&&b&&N<8){for(let be=0;be<4;be++)$[N*4+be]=f[S+be];if(Math.max(Math.abs(f[S+36]),Math.abs(f[S+37]),Math.abs(f[S+38]),Math.abs(f[S+39]))>0)for(let be=0;be<4;be++)z[N*4+be]=f[S+36+be];else for(let be=0;be<4;be++)z[N*4+be]=f[S+4];N++}if(y){const be=3*h+f[S+21]*R*(1+Math.abs(f[S+22]))+Math.max(f[S+23],0)+2;be>T&&(T=be)}}else if(s===5&&f[S+21]===0&&f[S+22]===0&&f[S+23]<-.5){const ie=f[S+23]<=-2.5?13:8;I=Math.max(f[S]-ie,f[S+16]),Y=Math.max(f[S+1]-ie,f[S+17]),le=Math.min(f[S]+f[S+2]+ie,f[S+18]),he=Math.min(f[S+1]+f[S+3]+ie,f[S+19])}A=Math.min(A,I),k=Math.min(k,Y),F=Math.max(F,le),L=Math.max(L,he)}const X=Al(r),G=(s===5||y)&&f[l+20]<0?X.tidAt.get(f[l+20]):null;for(let P=0;G&&P<G.length;P++){const S=G[P];if(S<t)continue;const I=S*D;if(y){const Y=Math.max(f[I+23],0)+(f[I+23]<=-2.5?13:f[I+23]<-.5?8:0);A=Math.min(A,f[I]-Y),k=Math.min(k,f[I+1]-Y),F=Math.max(F,f[I]+f[I+2]+Y),L=Math.max(L,f[I+1]+f[I+3]+Y);{const le=3*h+f[I+21]*R*(1+Math.abs(f[I+22]))+Math.max(f[I+23],0)+2;le>T&&(T=le)}}else{const Y=f[I+21]===0&&f[I+22]===0&&f[I+23]<-.5?f[I+23]<=-2.5?13:8:0;A=Math.min(A,Math.max(f[I]-Y,f[I+16])),k=Math.min(k,Math.max(f[I+1]-Y,f[I+17])),F=Math.max(F,Math.min(f[I]+f[I+2]+Y,f[I+18])),L=Math.max(L,Math.min(f[I+1]+f[I+3]+Y,f[I+19]))}}let W=A,q=k,H=F,O=L;m&&([W,q,H,O]=Gx(l,h,[W,q,H,O]));for(let P=t;P<r;){const S=P*D,I=Math.round(f[S+5]);if(I===8){let Y=Math.round(f[S+12]);Y<0&&(Y=0),P+1+Y>r&&(Y=r-P-1),P+=1+Y;continue}if((I===5||I===6)&&f[S+20]<0&&f[S+20]!==f[l+20])break;if((I===2||I===7||I===10||I===11||I===18)&&f[S+23]<0&&(!n||n[P]>=0)){let Y,le,he,ie;I===2||I===7?[Y,le,he,ie]=Ho(f,S):I===10?(Y=f[S]+f[S+2]*.5,le=f[S+1]+f[S+3]*.5,he=ie=Math.max(-f[S+23]*.5,1)):(Y=f[S]+f[S+2]*.5+f[S+6],le=f[S+1]+f[S+3]*.5+f[S+7],he=ie=Math.max(-f[S+23]*.5,1)),W=Math.min(W,Y-he),q=Math.min(q,le-ie),H=Math.max(H,Y+he),O=Math.max(O,le+ie)}P++}const K=vn(),re=bn(),ue=Math.max(0,Math.floor((W-T)*c)),ce=Math.min(K,Math.ceil((H+T)*c)),se=Math.max(0,re-Math.ceil((O+T)*c)),Ee=Math.min(re,re-Math.floor((q-T)*c));if(ce<=ue||Ee<=se||F<=A||L<=k)return null;if(a)return{px0:ue,pb0:se,w:ce-ue,h:Ee-se,top:re};if(Ne&&(ce<=Z[0]||Z[0]+Z[2]<=ue||Ee<=Z[1]||Z[1]+Z[3]<=se))return null;const _e=ce-ue,de=Ee-se,fe=(d||m)&&(f[l+4]!==0||[24,25,26,27,44,45,46,47].some(P=>f[l+P]>0));let me=null;if(fe){me=Jx,me.set([ue/c,(re-se)/c,1/c,-1/c],0),me.set([f[l],f[l+1],f[l]+f[l+2],f[l+1]+f[l+3]],4),m&&(me[4]=Math.min(me[4],W),me[5]=Math.min(me[5],q),me[6]=Math.max(me[6],H),me[7]=Math.max(me[7],O));for(let P=0;P<4;P++)me[8+P]=f[l+36+P],me[12+P]=f[l+(f[l+24]>0||f[l+25]>0||f[l+26]>0||f[l+27]>0?60:16)+P],me[16+P]=f[l+24+P],me[20+P]=f[l+28+P],me[24+P]=f[l+40+P],me[28+P]=f[l+44+P],me[32+P]=f[l+48+P]}const xt=m?[f[l+52],f[l+53],f[l+54],f[l+55]]:null,Ie=m?[f[l+56],f[l+57],f[l+58],f[l+59]]:null;let nt=0,sr=0,M=_e,C=de;if(m){let P=Math.floor(A*c)-ue-2,S=re-Math.ceil(L*c)-se-2,I=Math.ceil(F*c)-ue+2,Y=re-Math.floor(k*c)-se+2;P<0&&(P=0),S<0&&(S=0),I>_e&&(I=_e),Y>de&&(Y=de),I<=P&&(P=0,I=_e),Y<=S&&(S=0,Y=de),nt=P,sr=S,M=I-P,C=Y-S}let ne=s===6&&o;if(s===6){const P=W-T,S=q-T,I=H+T,Y=O+T;for(let le=0;le<X.holesN;le++){const he=X.holes[le];if(he>=e)break;if(X.kind[he]!==9)continue;const ie=he*D,be=Math.max(f[ie],f[ie+16]),Ue=Math.max(f[ie+1],f[ie+17]),ke=Math.min(f[ie]+f[ie+2],f[ie+18]),$e=Math.min(f[ie+1]+f[ie+3],f[ie+19]);if(be<ke&&Ue<$e&&be<I&&P<ke&&Ue<Y&&S<$e){ne=!0;break}}}return{px0:ue,pb0:se,w:_e,h:de,top:re,k:g,contained:fe,progressive:m,dualScale:_,dualW:p,dualWsp:E,n:N,through:ne,sg:w,sp:x,fade:xt,fadex:Ie,visX:nt,visY:sr,visW:M,visH:C,gb:[A-2,k-2,F+2,L+2],shape:$,rad:z,edge:me}}function ed(e,t){let r=Math.round(f[e*D+12]);return r<0&&(r=0),e+1+r>t&&(r=t-e-1),r}function td(e){return e===8||e===14||e===15}function rd(e,t){if(e[0]>=t[2]||t[0]>=e[2]||e[1]>=t[3]||t[1]>=e[3])return!1;const r=Math.max(e[2],t[2])-Math.min(e[0],t[0]),n=Math.max(e[3],t[3])-Math.min(e[1],t[1]);return r*n<=1.5*((e[2]-e[0])*(e[3]-e[1])+(t[2]-t[0])*(t[3]-t[1]))}function Uh(e){for(const t of e)for(const r of e)if(!((t[2]-t[0])*(t[3]-t[1])>=(r[2]-r[0])*(r[3]-r[1])||rd(t,r)))for(let n=0;n<2;n++){const a=1-n;r[a]>t[a]||r[a+2]<t[a+2]||(r[n]<=t[n]&&t[n]<r[n+2]&&r[n+2]<t[n+2]&&(t[n]=r[n+2]),t[n]<r[n]&&r[n]<t[n+2]&&t[n+2]<=r[n+2]&&(t[n+2]=r[n]))}}function nd(e,t,r,n,a=null,o=null,l=null){if(!e||!e.length||t<=0)return;const s=vn(),c=bn(),u=[],d=Ne;Ne=!1,tr.clear();const m=new Set;let h=t,p=0,_=0;for(;h>0&&Math.round(f[(h-1)*D+5])===12;)h--;for(let x=0;x<h;){const g=Math.round(f[x*D+5]),w=f[x*D+20]|0;if(g===12){x++;continue}if(td(g)&&(_=0),g===8){x+=1+ed(x,h);continue}if(g===14||g===15){g===14?p++:p&&p--,x++;continue}if(w>=0||w===_){x++;continue}const b=f[x*D+20];m.has(b)?tr.set(b,null):m.add(b);let y=x+1;for(;y<h&&(f[y*D+20]|0)===w&&Math.round(f[y*D+5])===g;)y++;_=w;const R=go(x,y,t,r,!0);if(R){a&&!p&&(g===5||g===6)&&a.set(x,{end:y,m:R});const T=[Math.max(0,R.px0-1),Math.max(0,R.pb0-1),Math.min(s,R.px0+R.w+1),Math.min(c,R.pb0+R.h+1)],A=n&&!p&&(g===5||g===6)&&!o?.some(k=>T[0]<k[2]&&T[2]>k[0]&&T[1]<k[3]&&T[3]>k[1]);u.push({start:x,end:y,box:T,probe:A,hit:!1})}x=y}for(const x of e)x[2]+=x[0],x[3]+=x[1];let E;do{E=!1;for(let x=0;x<2;x++){x===1&&Uh(e);for(const g of e)for(const w of u){const b=w.box;if(!(g[0]>=b[2]||g[2]<=b[0]||g[1]>=b[3]||g[3]<=b[1])){if(w.probe){w.probe=!1;const y=go(w.start,w.end,t,r),R=id(w.start,t,h,y,r)&&(l?l(y,n,w.start):Kh(y,n,w.start));R&&(l?R.tex:R.bt)&&(vo.has(R)||vo.size<Wr-Vh-1)?(vo.add(R),oc.set(w.start,R),lc(w.start,R),w.hit=!0):lc(w.start,null)}w.hit||g[0]<=b[0]&&g[1]<=b[1]&&g[2]>=b[2]&&g[3]>=b[3]||x===0&&!rd(g,b)||(g[0]=Math.min(g[0],b[0]),g[1]=Math.min(g[1],b[1]),g[2]=Math.max(g[2],b[2]),g[3]=Math.max(g[3],b[3]),E=!0)}}if(x===0&&E)break}for(let x=0;x<e.length;x++){const g=e[x];for(let w=x+1;w<e.length;){const b=e[w];rd(g,b)?(g[0]=Math.min(g[0],b[0]),g[1]=Math.min(g[1],b[1]),g[2]=Math.max(g[2],b[2]),g[3]=Math.max(g[3],b[3]),e.splice(w,1),E=!0):w++}}}while(E);for(const x of e)x[2]-=x[0],x[3]-=x[1];Ne=d}function ad(e){const t=[e.w],r=[e.h];for(let n=1;n<=3;n++)t[n]=t[n-1]+1>>1,r[n]=r[n-1]+1>>1;return[t,r]}function Nh(e){const t=e.k>0?.55:.3;return e.progressive||e.contained&&e.k===0?ae[4]:e.dualScale&&e.sg<=t?Zs(e.k):ae[e.k]}function vv(e,t,r,n){const[a,o]=ad(e),l=e.progressive?0:e.k,s=1<<l,c=Wn();for(let u=0;u<4;u++)$s[u]=e.gb[u];Ou.set(e.shape),Gu.set(e.rad),Qs=e.n,jn=e.through?1:0,ot=t,Mt[0]=c/s/r,Mt[1]=-c/s/n,Mt[2]=-e.px0/s/r,Mt[3]=(e.top-e.pb0)/s/n,e.progressive?(lt[0]=(e.visX+.5)/r,lt[1]=(e.visY+.5)/n,lt[2]=(e.visX+e.visW-.5)/r,lt[3]=(e.visY+e.visH-.5)/n):(lt[0]=.5/r,lt[1]=.5/n,lt[2]=(a[l]-.5)/r,lt[3]=(o[l]-.5)/n)}function Ih(e,t,r){r.fill(0);const n=-.5/(e*e);if(t){const a=Math.exp(n),o=Math.exp(4*n),l=Math.exp(9*n),s=.5+a,c=o+l,u=a/s,d=(2*o+3*l)/Math.max(c,1e-6),m=.5/(s+c);r[0]=-d,r[1]=-u,r[2]=u,r[3]=d,r[4]=c*m,r[5]=s*m,r[6]=s*m,r[7]=c*m,r[17]=1}else{const a=Math.ceil(e*3);let o=1;r[0]=0,r[1]=1;for(let l=1;l<=a&&o<7;l+=2,o++){const s=Math.exp(l*l*n),c=Math.exp((l+1)*(l+1)*n);r[o*2]=(l*s+(l+1)*c)/(s+c),r[o*2+1]=s+c}r[16]=o}}function bv(e){const t=e.w,r=e.h,n=e.k,a=e.contained,o=v.env("INVAR_BLUR_FUSED")!=="0"&&!(Be&&Q===0),l=!!(Ye&&pe&&Ye===pe.fb&&pe.t&&n>=1&&!e.progressive&&!a);Th(t,r),i.disable(i.BLEND),i.disable(i.SCISSOR_TEST),l||(i.bindFramebuffer(i.READ_FRAMEBUFFER,Ye),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae[0].fb),!Jm()&&typeof i.invalidateFramebuffer=="function"&&i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[i.COLOR_ATTACHMENT0]),i.blitFramebuffer(e.px0,e.pb0,e.px0+t,e.pb0+r,0,0,t,r,i.COLOR_BUFFER_BIT,i.NEAREST)),ec();const[s,c]=ad(e);if(e.dualScale){if(!qe(l?pe:ae[0],s[0],c[0],ae[1],s[1],c[1],1,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;const d=(e.dualWsp>0?e.dualWsp:14)*Wn()/8,m=.75*(1-1/64)/3+1/6,h=Math.sqrt(Math.max(d*d-m,0));if(n===1&&h>=Js&&o){if(!qe(ae[1],s[1],c[1],ae[3],s[3],c[3],8,0,0,0))return}else for(let b=2;b<=3;b++)if(!qe(ae[b-1],s[b-1],c[b-1],ae[b],s[b],c[b],1,0,0,0))return;if(h>.3){const b=Zs(3);if(!qe(ae[3],s[3],c[3],b,s[3],c[3],6,h,1,0)||!qe(b,s[3],c[3],ae[3],s[3],c[3],6,h,0,1))return}const p=Ys;p.fill(0);const _=1<<3-n,E=ae[3].w,x=ae[3].h;p[16]=(s[3]-.5)/E,p[17]=(c[3]-.5)/x,p[18]=1-e.dualW,p[19]=n>0?.277:0,p[20]=1/(_*E),p[21]=1/(_*x),p[22]=1/E,p[23]=1/x;const g=n>0?.55:.3,w=Zs(n);if(e.sg>g){if(!qe(ae[n],s[n],c[n],w,s[n],c[n],2,e.sg,1,0))return;i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,ae[3].t),qe(w,s[n],c[n],ae[n],s[n],c[n],5,e.sg,0,1,!1,p)}else i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,ae[3].t),qe(ae[n],s[n],c[n],w,s[n],c[n],5,0,0,0,!1,p);ec();return}if(e.progressive){if(a){if(!qe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))return;i.bindFramebuffer(i.READ_FRAMEBUFFER,ae[4].fb),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae[0].fb),i.blitFramebuffer(0,0,t,r,0,0,t,r,i.COLOR_BUFFER_BIT,i.NEAREST)}let u=0;for(let h=1;h<=n;h++){const p=Au(e.sp,h,n),_=u+.75*(1<<2*h-2),E=Math.max(p*p-_,0),x=Math.sqrt(E)/(1<<h),g=s[h]*c[h]<=gh,w=o&&x>.3&&(g?x<=qu:x<=Wu),b=Zs(h);if(w){if(!qe(ae[h-1],s[h-1],c[h-1],b,s[h],c[h],1,0,0,0)||(Ih(x,!g,Ys),!qe(b,s[h],c[h],ae[h],s[h],c[h],7,x,0,0,!1,Ys)))return}else if(!qe(ae[h-1],s[h-1],c[h-1],ae[h],s[h],c[h],1,0,0,0)||x>.3&&(!qe(ae[h],s[h],c[h],b,s[h],c[h],2,x,1,0)||!qe(b,s[h],c[h],ae[h],s[h],c[h],2,x,0,1)))return;u=Math.max(_,p*p)}const d=Wn(),m=Ys;m.fill(0),m[0]=e.px0/d,m[1]=(e.top-e.pb0)/d,m[2]=1/d,m[3]=-1/d;for(let h=0;h<4;h++)m[4+h]=e.fade[h],m[8+h]=e.fadex[h];m[12]=e.sp,m[13]=n;for(let h=0;h<4;h++){const p=1<<h,_=ae[h].w,E=ae[h].h;m[16+h*4+0]=1/(p*_),m[16+h*4+1]=1/(p*E),m[16+h*4+2]=(s[h]-.5)/_,m[16+h*4+3]=(c[h]-.5)/E}i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,ae[1].t),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ae[2].t),i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,ae[3].t),i.enable(i.SCISSOR_TEST),i.scissor(e.visX,e.visY,e.visW,e.visH),qe(ae[0],t,r,ae[4],t,r,4,0,0,0,!1,m),i.disable(i.SCISSOR_TEST),ec();return}if(!(a&&!qe(ae[0],t,r,ae[4],t,r,3,0,0,0,!1,e.edge))){if(n>=2&&!a&&e.sg>.3&&(n>=3||e.sg>=Js)&&o){if(!qe(l?pe:ae[0],s[0],c[0],ae[2],s[2],c[2],8,0,0,0,!1,null,l?e.px0:0,l?e.pb0:0))return;for(let u=3;u<=n;u++)if(!qe(ae[u-1],s[u-1],c[u-1],ae[u],s[u],c[u],1,0,0,0))return}else for(let u=1;u<=n;u++){const d=u===1&&l;if(!qe(d?pe:u===1&&a?ae[4]:ae[u-1],s[u-1],c[u-1],ae[u],s[u],c[u],1,0,0,0,!1,null,d?e.px0:0,d?e.pb0:0))return}if(e.sg>.3){const u=Nh(e),d=a&&n===0?ae[0]:Zs(n);if(!qe(u,s[n],c[n],d,s[n],c[n],2,e.sg,1,0))return;qe(d,s[n],c[n],u,s[n],c[n],2,e.sg,0,1)}}}function Bh(e,t,r,n){const a=e*D,o=Math.round(f[a+5]),l=o===17?0:f[a+32];if(l!==0&&o===6&&(f[a+23]>0||f[t*D+23]>0)){r[n]=-1/0,r[n+1]=-1/0,r[n+2]=1/0,r[n+3]=1/0;return}let s=o===2||o===14||o===15?Math.abs(f[a+7])*3+(o===2&&f[a+20]<=-2.5?14:2):1;const c=(o===0||o===5)&&f[a+21]===0&&f[a+22]===0&&f[a+23]<-.5;o===6?s=Math.max(f[a+23],f[t*D+23],0)+(f[a+23]<=-2.5?14:f[a+23]<-.5?9:2):c&&(s=f[a+23]<=-2.5?14:9),s+=1;const u=Math.min(f[a],f[a]+f[a+2])-s,d=Math.max(f[a],f[a]+f[a+2])+s,m=Math.min(f[a+1],f[a+1]+f[a+3])-s,h=Math.max(f[a+1],f[a+1]+f[a+3])+s;let p=u,_=d,E=m,x=h;if(l!==0){const g=Math.cos(l),w=Math.sin(l),b=f[a+33],y=f[a+34],R=u-b,T=d-b,A=m-y,k=h-y,F=b+g*R-w*A,L=y+w*R+g*A,N=b+g*T-w*A,$=y+w*T+g*A,z=b+g*R-w*k,X=y+w*R+g*k,G=b+g*T-w*k,W=y+w*T+g*k;p=Math.min(F,N,z,G)-1,_=Math.max(F,N,z,G)+1,E=Math.min(L,$,X,W)-1,x=Math.max(L,$,X,W)+1}if(o!==14&&o!==15&&(l===0||f[a+35]>.5)){const g=o===6&&(f[a+23]>0||f[t*D+23]>0)?t*D:a;if(f[g+16]>p&&(p=f[g+16]),f[g+17]>E&&(E=f[g+17]),f[g+18]<_&&(_=f[g+18]),f[g+19]<x&&(x=f[g+19]),(f[g+24]>0||f[g+25]>0||f[g+26]>0||f[g+27]>0)&&(f[g+60]-1>p&&(p=f[g+60]-1),f[g+61]-1>E&&(E=f[g+61]-1),f[g+62]+1<_&&(_=f[g+62]+1),f[g+63]+1<x&&(x=f[g+63]+1)),(f[g+44]>0||f[g+45]>0||f[g+46]>0||f[g+47]>0)&&(f[g+40]-1>p&&(p=f[g+40]-1),f[g+41]-1>E&&(E=f[g+41]-1),f[g+42]+1<_&&(_=f[g+42]+1),f[g+43]+1<x&&(x=f[g+43]+1)),_<=p||x<=E){r[n]=1e9,r[n+1]=1e9,r[n+2]=-1e9,r[n+3]=-1e9;return}}r[n]=p,r[n+1]=E,r[n+2]=_,r[n+3]=x}const ac=new Float64Array(4);function Oh(e,t,r){return Bh(e,t,ac,0),ac[2]>r[0]&&ac[0]<r[2]&&ac[3]>r[1]&&ac[1]<r[3]}let ta=0;const Le={f32:null,gen:-1,n:-1,sc:-1,kind:new Int32Array(0),box:new Float64Array(0),boxed:!1,wide:new Int32Array(0),wideN:0,holes:new Int32Array(0),holesN:0,tidAt:new Map,ext:new Map};function wv(){Le.f32=null,Le.gen=-1,Le.n=-1,Le.sc=-1,Le.kind=new Int32Array(0),Le.box=new Float64Array(0),Le.wide=new Int32Array(0),Le.holes=new Int32Array(0),Le.tidAt.clear(),Le.ext.clear()}function Al(e){if(Le.f32===f&&Le.gen===ta&&Le.n===e)return Le;if(Le.kind.length<e){const s=Math.max(e,Le.kind.length+(Le.kind.length>>1),256);Le.kind=new Int32Array(s),Le.box=new Float64Array(s*4),Le.wide=new Int32Array(s),Le.holes=new Int32Array(s)}const t=Le.kind,r=Le.wide,n=Le.holes,a=Le.tidAt;a.clear(),Le.ext.clear(),Le.boxed=!1;let o=0,l=0;for(let s=0;s<e;s++){const c=s*D,u=f[c+20],d=Math.round(f[c+5]);if(t[s]=d,u<0){const m=a.get(u);m?m.push(s):a.set(u,[s])}(u<0||d===8||d===7||(d===10||d===11||d===18)&&f[c+23]>0)&&(r[o++]=s),d===9&&(n[l++]=s)}return Le.wideN=o,Le.holesN=l,Le.f32=f,Le.gen=ta,Le.n=e,Le}function ic(e){if(e.boxed)return e.box;const t=e.box;let r=0;for(let n=0;n<e.n;n++)n>0&&f[n*D+20]!==f[(n-1)*D+20]&&(r=n),Bh(n,r,t,n*4);return e.boxed=!0,t}function xo(e,t,r){const n=t*4;return e[n+2]>r[0]&&e[n]<r[2]&&e[n+3]>r[1]&&e[n+1]<r[3]}function Gh(e,t,r,n,a){(e.sc!==n||e.donorOf!==a)&&(e.ext.clear(),e.sc=n,e.donorOf=a);const o=e.ext.get(t);if(o!==void 0)return o;const s=e.tidAt.get(t)[0];let c=s+1;for(;c<r&&f[c*D+20]===t;){const m=e.kind[c];if(m===8||m===14||m===15)break;c++}const u=go(s,c,r,a,!0),d=u?[u.px0/n,(u.top-(u.pb0+u.h))/n,(u.px0+u.w)/n,(u.top-u.pb0)/n]:null;return e.ext.set(t,d),d}function zh(e){const t=f[e*D+20]|0,r=ct();if(t>Xe){const n=ht.get(t-Xe);if(!n||!(r?n.wgpuView&&!(ge&&ge.pendingMipTex&&ge.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const a=J[Q],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}return!1}if(t>Er)return!0;if(t>0&&Math.round(f[e*D+5])!==9){const n=je.get(t);if(!n||!(r?n.wgpuView&&!(ge&&ge.pendingMipTex&&ge.pendingMipTex.has(n.wgpuTex)):n.tex))return!0;if(!r&&Q!==0){const a=J[Q],o=a&&a.texs.get(t);if(!o||!o.tex||o.pending)return!0}}return!1}function id(e,t,r,n,a=null){const o=Wn(),l=Da;l[0]=n.px0/o,l[1]=(n.top-(n.pb0+n.h))/o,l[2]=(n.px0+n.w)/o,l[3]=(n.top-n.pb0)/o;const s=Al(t),c=ic(s),u=s.kind,d=s.wide,m=[];let h=!1;for(let b=0;b<32;b++){let y=!1;const R=(b&1)===1;for(let T=R?0:s.wideN-1;R?T<s.wideN:T>=0;T+=R?1:-1){const A=d[T];if(A>=e||!xo(c,A,l))continue;const k=A*D,F=f[k+20];if(F<0){if(m.indexOf(F)>=0)continue;if(m.length>=32)return!1;m.push(F);const L=Gh(s,F,t,o,a);L&&(L[0]<l[0]&&(l[0]=L[0],y=!0),L[1]<l[1]&&(l[1]=L[1],y=!0),L[2]>l[2]&&(l[2]=L[2],y=!0),L[3]>l[3]&&(l[3]=L[3],y=!0))}else if(u[A]===8){let L=Math.round(f[k+12]);L<0&&(L=0),A+1+L>e&&(L=e-A-1);for(let N=A+1;N<=A+L;N++){const $=u[N],z=N*D;if($===7&&f[z+23]<0){const[X,G,W,q]=Ho(f,z);X-W<l[0]&&(l[0]=X-W,y=!0),G-q<l[1]&&(l[1]=G-q,y=!0),X+W>l[2]&&(l[2]=X+W,y=!0),G+q>l[3]&&(l[3]=G+q,y=!0)}else if($===7||($===10||$===11||$===18)&&f[z+23]>0){const X=f[z+23]+4;f[z+21]-X<l[0]&&(l[0]=f[z+21]-X,y=!0),f[z+22]-X<l[1]&&(l[1]=f[z+22]-X,y=!0),f[z+21]+X>l[2]&&(l[2]=f[z+21]+X,y=!0),f[z+22]+X>l[3]&&(l[3]=f[z+22]+X,y=!0)}}}else if(u[A]===7&&f[k+23]<0){const[L,N,$,z]=Ho(f,k);L-$<l[0]&&(l[0]=L-$,y=!0),N-z<l[1]&&(l[1]=N-z,y=!0),L+$>l[2]&&(l[2]=L+$,y=!0),N+z>l[3]&&(l[3]=N+z,y=!0)}else{const L=f[k+23]+4,N=f[k+21]-L,$=f[k+22]-L,z=f[k+21]+L,X=f[k+22]+L;N<l[0]&&(l[0]=N,y=!0),$<l[1]&&(l[1]=$,y=!0),z>l[2]&&(l[2]=z,y=!0),X>l[3]&&(l[3]=X,y=!0)}}if(!y){h=!0;break}}if(!h)return!1;jr.length<e&&(jr=new Int32Array(Math.max(e,jr.length*2)));const p=t-r;let _=0,E=!1,x=0,g=0,w=0;for(let b=0;b<e;b++){const y=u[b];if(y===8){let T=Math.round(f[b*D+12]);if(T<0&&(T=0),b+1+T>e&&(T=e-b-1),E||xo(c,b,l))for(let A=b;A<=b+T;A++){if(zh(A))return!1;jr[x++]=A,w+=D}b+=T;continue}y===14&&(_===0&&(E=xo(c,b,l)),_++);const R=E||xo(c,b,l);if(y===15&&_>0&&--_===0&&(E=!1),!!R){if(zh(b))return!1;jr[x++]=b,w+=D}}g=yv(g);for(let b=0;b<g;b+=2)w+=(wt[b+1]-wt[b])*D;return Pa=w,Ca=x,dl=g,!0}function qh(e,t){if(e.px0!==t.px0||e.pb0!==t.pb0||e.w!==t.w||e.h!==t.h||e.top!==t.top||e.k!==t.k||e.contained!==t.contained||e.progressive!==t.progressive||e.dualScale!==t.dualScale||e.dualW!==t.dualW||e.dualWsp!==t.dualWsp||e.n!==t.n||e.through!==t.through||e.visX!==t.visX||e.visY!==t.visY||e.visW!==t.visW||e.visH!==t.visH||e.sg!==t.sg||e.sp!==t.sp)return!1;for(let r=0;r<4;r++)if(e.gb[r]!==t.gb[r])return!1;for(let r=0;r<e.n*4;r++)if(e.shape[r]!==t.shape[r])return!1;for(let r=0;r<e.n*4;r++)if(e.rad[r]!==t.rad[r])return!1;if(e.contained){for(let r=0;r<36;r++)if(e.edge[r]!==t.edge[r])return!1}if(e.progressive){for(let r=0;r<4;r++)if(e.fade[r]!==t.fade[r]||e.fadex[r]!==t.fadex[r])return!1}return!0}function yv(e){if(e<=2)return e;let t=!0;for(let a=2;a<e;a+=2)if(wt[a]<=wt[a-1]){t=!1;break}if(t)return e;const r=[];for(let a=0;a<e;a+=2)r.push([wt[a],wt[a+1]]);r.sort((a,o)=>a[0]-o[0]||a[1]-o[1]);let n=0;for(const[a,o]of r)n>0&&a<=wt[n-1]?o>wt[n-1]&&(wt[n-1]=o):(wt[n++]=a,wt[n++]=o);return n}function Wh(e,t,r,n){if(v.env("INVAR_GLASS_SHIFT")==="0")return null;const a=e.grab;if(!a||a.contained||t.contained||a.progressive||t.progressive||a.w!==t.w||a.h!==t.h||a.top!==t.top||a.visX!==t.visX||a.visY!==t.visY||a.visW!==t.visW||a.visH!==t.visH||a.k!==t.k||a.dualScale!==t.dualScale||a.dualW!==t.dualW||a.dualWsp!==t.dualWsp||a.n!==t.n||a.through!==t.through||a.sg!==t.sg||a.sp!==t.sp)return null;const o=r*D;if(e.gkind!==f[o+5]||e.gw!==f[o+2]||e.gh!==f[o+3])return null;const l=f[o]-e.gx,s=f[o+1]-e.gy;if(l===0&&s===0||!(n>0))return null;const c=l*n,u=-s*n,d=Math.round(c),m=Math.round(u);if(Math.abs(c-d)>1/256||Math.abs(u-m)>1/256||t.px0-a.px0!==d||t.pb0-a.pb0!==m)return null;const h=1e-4;if(Math.abs(t.gb[0]-(a.gb[0]+l))>h||Math.abs(t.gb[2]-(a.gb[2]+l))>h||Math.abs(t.gb[1]-(a.gb[1]+s))>h||Math.abs(t.gb[3]-(a.gb[3]+s))>h)return null;for(let p=0;p<t.n;p++){const _=p*4;if(Math.abs(t.shape[_]-(a.shape[_]+l))>h||Math.abs(t.shape[_+1]-(a.shape[_+1]+s))>h||t.shape[_+2]!==a.shape[_+2]||t.shape[_+3]!==a.shape[_+3])return null;for(let E=0;E<4;E++)if(t.rad[_+E]!==a.rad[_+E])return null}return[l,s]}function Ev(e){const t=Math.round(f[e+5]);if(t===7)return!0;const r=f[e+23];return(t===10||t===11||t===18)&&r>0?!0:t===0&&r<0?!(f[e+21]===0&&f[e+22]===0&&r<-.5&&r>-2.5):!1}function Tv(e,t,r,n,a){if(Math.round(f[e+5])!==0||!(f[e+2]>=0&&f[e+3]>=0&&f[e+6]<=0&&f[e+11]>=1)||f[e+4]!==0||f[e+20]!==0||f[e+21]!==0||f[e+22]!==0||f[e+23]!==0||f[e+32]!==0||f[e+36]!==0||f[e+37]!==0||f[e+38]!==0||f[e+39]!==0||f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+24]<0||f[e+25]<0||f[e+26]<0||f[e+27]<0||f[e+44]<0||f[e+45]<0||f[e+46]<0||f[e+47]<0||f[e]>t||f[e+1]>r||f[e]+f[e+2]<n||f[e+1]+f[e+3]<a||f[e+16]>t||f[e+17]>r||f[e+18]<n||f[e+19]<a)return!1;if(f[e+60]!==0||f[e+61]!==0||f[e+62]!==0||f[e+63]!==0||f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0){const s=Math.max(f[e+24],f[e+25],f[e+26],f[e+27]),c=s>0?1.75*s+1:0;if(f[e+60]>t-c||f[e+61]>r-c||f[e+62]<n+c||f[e+63]<a+c)return!1}const l=Math.max(f[e+44],f[e+45],f[e+46],f[e+47]);if(l>0){const s=1.75*l+1;if(f[e+40]>t-s||f[e+41]>r-s||f[e+42]<n+s||f[e+43]<a+s)return!1}return!0}function od(e,t,r,n,a,o,l,s,c,u,d,m){let p=0;if(a>=0)for(let E=0;E<4;E++){const x=f[e+a+E],g=t[r+a+E];if(x!==g)return!1;x<0&&(m=!0),x>p&&(p=x)}const _=p>0?1.75*p+1:0;for(let E=0;E<4;E++){const x=f[e+n+E],g=t[r+n+E],w=E&1?l:o;if(Math.abs(g)>=1e8){if(x!==g)return!1;continue}if(Math.abs(x-(g+w))<=1e-4)continue;if(m||x!==g)return!1;const b=E===0?s:E===1?c:E===2?u:d;if(E<2?!(x<=b-_):!(x>=b+_))return!1}return!0}function Mf(e,t,r,n,a,o){const l=Math.fround(n),s=r>0?Math.fround(Math.ceil(Math.fround(3*r))+2):0,c=Math.fround(s*l),u=Math.fround(e[t]*l),d=Math.fround(e[t+1]*l),m=Math.fround(Math.fround(e[t+2]+s)*l),h=Math.fround(Math.fround(e[t+3]+s)*l),p=Math.max(0,Math.floor(u-c)),_=Math.max(0,Math.floor(d-c)),E=Math.min(a,Math.ceil(u+m)),x=Math.min(o,Math.ceil(d+h));return[p,_,E,x]}function Xh(e,t,r,n,a,o,l,s,c,u){const m=Math.min(o.px0/s,l.px0/s,Da[0],Da[0]-n),h=Math.min((o.top-o.pb0-o.h)/s,(l.top-l.pb0-l.h)/s,Da[1],Da[1]-a),p=Math.max((o.px0+o.w)/s,(l.px0+l.w)/s,Da[2],Da[2]-n),_=Math.max((o.top-o.pb0)/s,(l.top-l.pb0)/s,Da[3],Da[3]-a),E=o.px0-l.px0,x=l.pb0-o.pb0;let g=0,w=0;for(let b=0;b<Ca;b++){const y=jr[b]*D,R=f[y+20];if(t&&t[b]&&(!(R<0)||R===f[r*D+20]||tr.get(R)!==t[b]))return!1;let T=!0;for(let G=0;G<D;G++)if(!(G===20&&t&&t[b])&&e[w+G]!==f[y+G]){T=!1;break}const A=Math.round(f[y+5]);if(A===15&&g>0&&g--,T){if(g>0||!Tv(y,m,h,p,_))return!1;w+=D;continue}if(A===17)return!1;if(A===14){const G=Mf(f,y,Math.abs(f[y+7]),s,c,u),W=Mf(e,w,Math.abs(e[w+7]),s,c,u);if(G[0]-W[0]!==E||G[2]-W[2]!==E||G[1]-W[1]!==x||G[3]-W[3]!==x)return!1}const F=f[y+32]!==0&&f[y+35]<=.5||g>0||A===14,L=Ev(y),N=f[y+60]!==0||f[y+61]!==0||f[y+62]!==0||f[y+63]!==0,$=e[w+60]!==0||e[w+61]!==0||e[w+62]!==0||e[w+63]!==0,z=f[y+44]!==0||f[y+45]!==0||f[y+46]!==0||f[y+47]!==0,X=e[w+44]!==0||e[w+45]!==0||e[w+46]!==0||e[w+47]!==0;if(N!==$||z!==X)return!1;for(let G=0;G<D;G++){if(G===20&&t&&t[b])continue;const W=e[w+G],q=f[y+G];if(G===0){if(Math.abs(q-(W+n))>1e-4)return!1}else if(G===1){if(Math.abs(q-(W+a))>1e-4)return!1}else if(G===16){if(!od(y,e,w,16,-1,n,a,m,h,p,_,F))return!1}else{if(G===17||G===18||G===19)continue;if(G===40)if(z){if(!od(y,e,w,40,44,n,a,m,h,p,_,F))return!1}else for(let H=0;H<4;H++){const O=H&1?a:n;if(f[y+40+H]!==e[w+40+H]&&Math.abs(f[y+40+H]-(e[w+40+H]+O))>1e-4)return!1}else{if(G===41||G===42||G===43)continue;if(G===60){if(N&&!od(y,e,w,60,24,n,a,m,h,p,_,F))return!1}else{if(G===61||G===62||G===63)continue;if(G===33||G===34){const H=G===33?n:a;if(f[y+32]!==0){if(Math.abs(q-(W+H))>1e-4)return!1}else if(q!==W&&Math.abs(q-(W+H))>1e-4)return!1}else if(G===52||G===54||G===56||G===58){const H=G===56||G===58?n:a;if(f[y+G+1]!==0||e[w+G+1]!==0){if(Math.abs(q-(W+H))>1e-4)return!1}else if(q!==W)return!1}else if(L&&G===21){if(Math.abs(q-(W+n))>1e-4)return!1}else if(L&&G===22){if(Math.abs(q-(W+a))>1e-4)return!1}else if(q!==W)return!1}}}}A===14&&g++,w+=D}for(let b=0;b<dl;b+=2){const y=wt[b]*D,R=wt[b+1]*D;for(let T=y;T<R;T++)if(e[w++]!==f[T])return!1}return!0}function Kh(e,t,r){const n=Ke?1:0;for(let a=0;a<Wr;a++){const o=mt[a];if(!o.valid||o.gamutP3!==n||o.underN!==Pa||o.picked!==Ca)continue;let l=!0;for(let s=0;s<6;s++)if(o.key[s]!==t[s]){l=!1;break}if(!(!l||!qh(o.grab,e))&&Hh(o.under,o.refs,r))return o}for(let a=0;a<Wr;a++){const o=mt[a];if(!o.valid||o.gamutP3!==n||o.underN!==Pa||o.picked!==Ca)continue;let l=!0;for(let c=0;c<6;c++)if(o.key[c]!==t[c]){l=!1;break}if(!l)continue;const s=Wh(o,e,r,t[2]);if(s&&Xh(o.under,o.refs,r,s[0],s[1],e,o.grab,t[2],t[0],t[1]))return o}return null}function Hh(e,t,r){let n=0;for(let a=0;a<Ca;a++){const o=jr[a]*D,l=f[o+20];if(t&&t[a]){if(!(l<0)||l===f[r*D+20]||tr.get(l)!==t[a])return!1;for(let s=0;s<D;s++)if(s!==20&&e[n+s]!==f[o+s])return!1}else for(let s=0;s<D;s++)if(e[n+s]!==f[o+s])return!1;n+=D}for(let a=0;a<dl;a+=2){const o=wt[a]*D,l=wt[a+1]*D;for(let s=o;s<l;s++)if(e[n++]!==f[s])return!1}return!0}const Vh=16;let kn=new Int32Array(0);const Ga=new Set,kf=new Set,vo=new Set,oc=new Map,Ml=new Map;function ld(e,t){return e.px0+e.w+t<=Z[0]||e.px0>=Z[0]+Z[2]+t||e.pb0+e.h+t<=Z[1]||e.pb0>=Z[1]+Z[3]+t}let kl=0,Sl=!1,Sf=-1;function Ff(e,t,r,n){if(Ga.clear(),kl=0,e<=0)return 0;kn.length<e&&(kn=new Int32Array(e)),kn.fill(0,0,e);const a=new Map;let o=!1;for(let h=0;h<e;){const p=h*D,_=Math.round(f[p+5]);if(_===8){let x=Math.round(f[p+12]);x<0&&(x=0),h+1+x>e&&(x=e-h-1),h+=1+x;continue}const E=f[p+20]|0;E<0&&(a.set(E,(a.get(E)||0)+1),_===5&&f[p+22]<-.5&&(o=!0)),h++}if(!o)return 0;const l=[];let s=-1,c=0,u=0,d=0;const m=1/(n>0?n:1);for(let h=0;h<e;){const p=h*D,_=Math.round(f[p+5]);if(_===8){let x=Math.round(f[p+12]);x<0&&(x=0),h+1+x>e&&(x=e-h-1),h+=1+x;continue}const E=f[p+20]|0;if(E<0&&_===5&&f[p+22]<-.5&&l.length<Vh&&f[p+11]<=.001&&f[p+15]>=.999&&Math.abs(f[p+6]-1)<=.001&&f[p+12]===0&&f[p+13]===0&&f[p+14]===0&&f[p+32]===0&&f[p+24]===0&&f[p+25]===0&&f[p+26]===0&&f[p+27]===0&&f[p+44]===0&&f[p+45]===0&&f[p+46]===0&&f[p+47]===0&&f[p+4]===0&&f[p+36]===0&&f[p+37]===0&&f[p+38]===0&&f[p+39]===0){const x=Math.max(f[p],f[p+16]),g=Math.max(f[p+1],f[p+17]),w=Math.min(f[p]+f[p+2],f[p+18]),b=Math.min(f[p+1]+f[p+3],f[p+19]);w>x&&b>g&&a.get(E)===1&&(l.push({idx:h,tid:E,vx0:x,vy0:g,vx1:w,vy1:b}),Ga.add(E))}if((_===5||_===6)&&E<0){let x=0;if(_===6){const g=f[p+7]<0?0:Math.abs(f[p+7]),b=f[p+7]>=-.001&&f[p+7]<=.1&&f[p+11]<.12&&f[p+11]>.01&&g<.1?1.2:g,y=Math.abs(f[p+7])<.01&&f[p+11]>.005&&f[p+11]<.31?2.2:1;x=3*b+f[p+21]*y*(1+Math.abs(f[p+22]))+Math.max(f[p+23],0)+2}E!==u?(s=h,c=_,u=E,d=x):_===6&&x>d&&(d=x)}else if((_===2||_===7||_===10||_===11||_===18)&&f[p+23]<0&&f[p+32]===0&&c===6&&l.length>0){const x=Math.max(f[p],0),g=Math.max(f[p+1],0),w=Math.min(f[p]+f[p+2],t),b=Math.min(f[p+1]+f[p+3],r);if(w>x&&b>g){let y,R,T,A;_===2||_===7?[y,R,T,A]=Ho(f,p):_===10?(y=f[p]+f[p+2]*.5,R=f[p+1]+f[p+3]*.5,T=A=Math.max(-f[p+23]*.5,1)):(y=f[p]+f[p+2]*.5+f[p+6],R=f[p+1]+f[p+3]*.5+f[p+7],T=A=Math.max(-f[p+23]*.5,1));const k=[Math.max(y-.76*T-m,0),Math.max(R-.6*A-m,0),Math.min(y+.76*T+m,t),Math.min(R+.6*A+m,r)];if(k[2]>k[0]&&k[3]>k[1]){const F=Math.min(x,k[0]),L=Math.min(g,k[1]),N=Math.max(w,k[2]),$=Math.max(b,k[3]),z=[k[0]-d,k[1]-d,k[2]+d,k[3]+d];for(let X=l.length-1;X>=0;X--){const G=l[X];if(!(G.idx>=s)&&G.vx0<=F&&G.vy0<=L&&G.vx1>=N&&G.vy1>=$){let W=!1,q=G.idx+1,H=0,O=!1;for(let K=G.idx+1;K<s;){const re=K*D,ue=Math.round(f[re+5]);if(ue===12){O=!1,K++;continue}if(ue===8){let se=Math.round(f[re+12]);if(se<0&&(se=0),K+1+se>e&&(se=e-K-1),f[re+32]!==0){W=!0;break}const Ee=Math.max(f[re+7],0)*3+Math.max(f[re+14],0)+4;let _e=f[re],de=f[re+1],fe=f[re]+f[re+2],me=f[re+1]+f[re+3];for(let xt=K+1;xt<K+1+se;xt++){const Ie=xt*D;Math.round(f[Ie+5])===12||f[Ie+2]<=0||f[Ie+3]<=0||(f[Ie]<_e&&(_e=f[Ie]),f[Ie+1]<de&&(de=f[Ie+1]),f[Ie]+f[Ie+2]>fe&&(fe=f[Ie]+f[Ie+2]),f[Ie+1]+f[Ie+3]>me&&(me=f[Ie+1]+f[Ie+3]))}if(fe+Ee>z[0]&&_e-Ee<z[2]&&me+Ee>z[1]&&de-Ee<z[3]){W=!0;break}O=!1,K+=1+se;continue}if(ue===9){if(Oh(K,K,z)){W=!0;break}O=!1,K++;continue}const ce=f[re+20];if(ce<0?(!O||ce!==H)&&(q=K,H=ce,O=!0):(q=K,O=!1),Oh(K,q,z)){W=!0;break}K++}W||(kn[h]=G.tid,kl++);break}}}}}h++}return kl}function Rv(e,t){const r=Nh(e);let n=-1,a=-1,o=-1,l=-1,s=-1,c=-1;for(let m=0;m<Wr;m++){if(kf.has(m)||vo.has(mt[m]))continue;const h=mt[m];if((c<0||h.used<mt[c].used)&&(c=m),h.used>t)continue;const p=h.bt!==null,_=p&&h.bw===r.w&&h.bh===r.h&&h.bf===r.format;h.valid?_&&(o<0||h.used<mt[o].used)&&(o=m):_?n<0&&(n=m):p?l<0&&(l=m):a<0&&(a=m),(s<0||h.used<mt[s].used)&&(s=m)}const u=n>=0?n:a>=0?a:o>=0?o:l>=0?l:s>=0?s:c,d=mt[u];if(d.valid=!1,d.refs=null,d.bt&&d.bw===r.w&&d.bh===r.h&&d.bf===r.format){const m=d.bt,h=d.bfb;d.bt=r.t,d.bfb=r.fb,r.t=m,r.fb=h}else{d.bt&&(i.deleteFramebuffer(d.bfb),i.deleteTexture(d.bt)),d.bt=r.t,d.bfb=r.fb,d.bw=r.w,d.bh=r.h,d.bf=r.format;const m=An(d.bf,d.bw,d.bh);r.t=m.t,r.fb=m.fb}return d}function Av(e,t){t.used=++ul,t.lastFrame=js+1,vv(e,t.bt,t.bw,t.bh)}const tr=new Map;function lc(e,t){const r=f[e*D+20],n=t&&t.valid?t.key:null;tr.has(r)?tr.get(r)!==n&&tr.set(r,null):tr.set(r,n)}function Mv(e,t,r,n){(!e.under||e.under.length<Pa||e.under.length>Math.max(Pa*4,D*64))&&(e.under=new Float32Array(Math.max(Pa,D)));const a=e.under;let o=null,l=0;for(let c=0;c<Ca;c++){const u=jr[c]*D,d=f[u+20];if(d<0){const m=tr.get(d);if(!m||d===f[n*D+20])return;(o??=[])[c]=m}for(let m=0;m<D;m++)a[l+m]=f[u+m];l+=D}for(let c=0;c<dl;c+=2){const u=wt[c]*D,d=wt[c+1]*D;a.set(f.subarray(u,d),l),l+=d-u}e.underN=Pa,e.picked=Ca,e.grab={...t,shape:t.shape.slice(0,t.n*4),rad:t.rad.slice(0,t.n*4),edge:t.edge?t.edge.slice():null};const s=n*D;e.gx=f[s],e.gy=f[s+1],e.gw=f[s+2],e.gh=f[s+3],e.gkind=f[s+5],e.key=r,e.refs=o,e.gamutP3=Ke?1:0,e.valid=!0}function kv(e,t,r,n,a,o,l,s,c=null){Sf=-1;const u=go(e,t,r,c);if(!u)return lc(e,null),!1;const d=[vn(),bn(),Wn(),a,o,l];let m=Ye===pe?.fb?oc.get(e):null,h=m||id(e,r,n,u,c);!m&&h&&(m=Kh(u,d,e));let p=!1;if(!m){p=!0,bv(u),m=Rv(u,s);const w=!Ne||u.px0>=Z[0]&&u.px0+u.w<=Z[0]+Z[2]&&u.pb0>=Z[1]&&u.pb0+u.h<=Z[1]+Z[3];h&&!er&&w&&(Mv(m,u,d,e),m.valid||(h=!1))}lc(e,m),Sf=mt.indexOf(m),Av(u,m);const _=p&&(h||!_l),E=wh(e,r,u,_,ot,pl,Qr,p&&!_,m.valid?m.key:null),x=E.length>0;x&&sv(E,pl);const g=nv(e,t,r,_,pl,Qr,c);return Hu(),p||x||g?ra():(i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ot||Te),Tt++),!0}function ra(){i.bindFramebuffer(i.FRAMEBUFFER,Ye);const e=pf();i.viewport(0,0-e,vn(),bn()),Ne?(i.enable(i.SCISSOR_TEST),i.scissor(Z[0],Z[1]-e,Z[2],Z[3])):i.disable(i.SCISSOR_TEST),i.enable(i.BLEND),i.bindVertexArray(ba),i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,mn||Te),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D_ARRAY,ur),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ot||Te),i.activeTexture(i.TEXTURE4),i.bindTexture(i.TEXTURE_2D,Na[co]||Te),i.activeTexture(i.TEXTURE5),i.bindTexture(i.TEXTURE_2D,ee.tex[ee.cur]||Te),Tt++,st=null}const Fl=4096,Yh=16384,jh=2,Sv=8,$h=140,za=new Int32Array($h*5),Xt=new Int32Array($h*5),tn={x0:0,y0:0,x1:0,y1:0,r0:0,r1:0,r2:0,r3:0},rn={x0:0,y0:0,x1:0,y1:0},kt=new Float32Array(4),na=[0,0],nn=new Int32Array(11),an=new Int32Array(11),on=new Int32Array(11),ln=new Int32Array(11);function Qh(e,t,r,n){const a=e.x0+r,o=e.y0+r,l=e.x1-r,s=e.y1-r;if(t<o||t>s||l<=a)return!1;const c=t<(e.y0+e.y1)*.5,u=c?e.r0:e.r3,d=c?e.r1:e.r2,m=c?t-o:s-t;let h=0,p=0;const _=u-r;if(_>0&&m<_){const w=_-m;h=_-Math.sqrt(Math.max(_*_-w*w,0))}const E=d-r;if(E>0&&m<E){const w=E-m;p=E-Math.sqrt(Math.max(E*E-w*w,0))}const x=a+h,g=l-p;return na[n]=x,na[n+1]=g,x<g}function Fv(e,t,r,n){const a=Qh(e,t,n,0),o=na[0],l=na[1],s=Qh(e,r,n,0),c=na[0],u=na[1],d=Math.max(o,c),m=Math.min(l,u);return na[0]=d,na[1]=m,a&&s&&d<m}function sd(e,t,r,n,a){const o=f[e+2]*.5,l=f[e+3]*.5,s=Math.min(o,l);if(s<=r)return!1;for(let u=0;u<4;u++){const d=f[e+36+u];if(d<0){kt[u]=Math.min(-d,s)*n;continue}const m=Math.min(d,s);if(m<=0){kt[u]=0;continue}if(s-m<.25*m)return!1;kt[u]=Math.min(m*1.25,s)*n}const c=r*n;return a.x0=f[e]*n+c,a.y0=(f[e+1]-t)*n+c,a.x1=(f[e]+f[e+2])*n-c,a.y1=(f[e+1]-t+f[e+3])*n-c,a.r0=Math.max(kt[0]-c,0),a.r1=Math.max(kt[1]-c,0),a.r2=Math.max(kt[2]-c,0),a.r3=Math.max(kt[3]-c,0),a.x0<a.x1&&a.y0<a.y1}function Lv(e,t){for(let r=16;r<D;r++)if(!(r>=20&&r<24||r>=36&&r<40)&&f[e+r]!==f[t+r])return!1;return!0}function Jh(e,t,r,n,a,o,l){const s=t===2?f[e+7]*3+2:1;let c=Math.floor((f[e]-s)*r),u=Math.floor((f[e+1]-s)*r),d=Math.ceil((f[e]+f[e+2]+s)*r),m=Math.ceil((f[e+1]+f[e+3]+s)*r);f[e+35]<.5&&(c=Math.max(c,Math.floor(Math.max(f[e+16]*r,-1e8))),u=Math.max(u,Math.floor(Math.max(f[e+17]*r,-1e8))),d=Math.min(d,Math.ceil(Math.min(f[e+18]*r,1e8))),m=Math.min(m,Math.ceil(Math.min(f[e+19]*r,1e8))),(f[e+24]>0||f[e+25]>0||f[e+26]>0||f[e+27]>0)&&(c=Math.max(c,Math.floor(Math.max(f[e+60]*r,-1e8))-1),u=Math.max(u,Math.floor(Math.max(f[e+61]*r,-1e8))-1),d=Math.min(d,Math.ceil(Math.min(f[e+62]*r,1e8))+1),m=Math.min(m,Math.ceil(Math.min(f[e+63]*r,1e8))+1))),rn.x0=Math.max(c,n),rn.y0=Math.max(u,a),rn.x1=Math.min(d,o),rn.y1=Math.min(m,l)}function Dv(e,t,r,n,a,o,l,s){for(let H=0;H<4;H++)if(f[e+24+H]>0||f[e+44+H]!==0)return-1;if(f[e+53]!==0||f[e+55]!==0||f[e+57]!==0||f[e+59]!==0||f[e+35]>.5)return-1;Jh(e,0,t,r,n,a,o);const c=f[e+2]*.5,u=f[e+3]*.5,d=Math.min(c,u);for(let H=0;H<4;H++){const O=f[e+36+H];if(O<0){kt[H]=Math.min(-O,d)*t;continue}const K=Math.min(O,d);if(K<=0){kt[H]=0;continue}if(d-K<.25*K)return-1;kt[H]=Math.min(K*1.25,d)*t}const m=jh,h=f[e]*t,p=f[e+1]*t,_=(f[e]+f[e+2])*t,E=(f[e+1]+f[e+3])*t,x=Math.max(Math.ceil(f[e+16]*t)+1,r),g=Math.max(Math.ceil(f[e+17]*t)+1,n),w=Math.min(Math.floor(f[e+18]*t)-1,a),b=Math.min(Math.floor(f[e+19]*t)-1,o),y=rn.x0,R=rn.x1,T=rn.y0,A=rn.y1;let k=Math.ceil(h+m),F=Math.floor(_-m),L=Math.ceil(p+m),N=Math.floor(E-m);if(k<x&&(k=x),F>w&&(F=w),L<g&&(L=g),N>b&&(N=b),k<y||L<T||F>R||N>A||k>=F||L>=N)return-1;let $=Math.ceil(h+Math.max(kt[0],kt[3])),z=Math.floor(_-Math.max(kt[1],kt[2])),X=Math.ceil(p+Math.max(kt[0],kt[1])),G=Math.floor(E-Math.max(kt[3],kt[2]));if($<k&&($=k),z>F&&(z=F),X<L&&(X=L),G>N&&(G=N),$>z){const H=($+z)/2|0;$=z=H<k?k:H>F?F:H}if(X>G){const H=(X+G)/2|0;X=G=H<L?L:H>N?N:H}nn[0]=$,an[0]=L,on[0]=z,ln[0]=X,nn[1]=k,an[1]=X,on[1]=F,ln[1]=G,nn[2]=$,an[2]=G,on[2]=z,ln[2]=N,nn[3]=y,an[3]=T,on[3]=R,ln[3]=L,nn[4]=y,an[4]=L,on[4]=$,ln[4]=X,nn[5]=z,an[5]=L,on[5]=R,ln[5]=X,nn[6]=y,an[6]=X,on[6]=k,ln[6]=G,nn[7]=F,an[7]=X,on[7]=R,ln[7]=G,nn[8]=y,an[8]=G,on[8]=$,ln[8]=N,nn[9]=z,an[9]=G,on[9]=R,ln[9]=N,nn[10]=y,an[10]=N,on[10]=R,ln[10]=A;let W=0,q=0;for(let H=0;H<11;H++){const O=nn[H],K=an[H],re=on[H],ue=ln[H];if(re<=O||ue<=K)continue;const ce=q*5;l[ce]=O,l[ce+1]=K,l[ce+2]=re,l[ce+3]=ue,l[ce+4]=H<3?1:0,H<3&&(W+=(re-O)*(ue-K)),q++}return W<s||W<q*Yh?-1:q}function Pv(e){const t=Math.round(f[e*D+5]);return t===0||t===2}let Lf=!0,sc=!0;function Zh(e,t,r,n,a,o,l,s,c){if(!Lf)return-1;const u=e*D,d=Math.round(f[u+5]);if(f[u+32]!==0||f[u+20]!==0||f[u+23]<0)return-1;if(d===2){if(f[u+12]<-.5)return-1;if(f[u+12]>.5){if(!sd(u,f[u+13],0,r,tn))return-1}else{if(e+1>=t)return-1;const O=u+D;if(Math.round(f[O+5])!==0||f[O+20]!==0||f[O+11]!==1||f[O+22]>0||f[O+6]>0&&f[O+15]!==1||!Lv(u,O))return-1;for(let K=0;K<4;K++)if(f[O+24+K]>0||f[O+44+K]>0)return-1;if(f[O+53]!==0||f[O+55]!==0||f[O+57]!==0||f[O+59]!==0||!sd(O,0,0,r,tn))return-1}}else if(d===0){if(f[u+22]>0)return-1;if(f[u+11]>0&&f[u+6]<=0)return Math.abs(f[u+2])*Math.abs(f[u+3])*r*r<Yh?-1:Dv(u,r,n,a,o,l,s,c);if(f[u+11]!==0||f[u+6]<=0||!sd(u,0,f[u+6],r,tn))return-1}else return-1;Jh(u,d,r,n,a,o,l);const m=rn.x0,h=rn.y0,p=rn.x1,_=rn.y1,E=p>m&&_>h?(p-m)*(_-h):0;if(E<=Fl)return-1;const x=jh,g=h,w=_;let b=Math.ceil(tn.y0+x),y=Math.floor(tn.y1-x);const R=Math.max(tn.r0,tn.r1),T=Math.max(tn.r2,tn.r3),A=Math.max(m,Math.ceil(tn.x0+x)),k=Math.max(h,b),F=Math.min(p,Math.floor(tn.x1-x)),L=Math.min(_,y);if((F>A&&L>k?(F-A)*(L-k):0)<=2*Fl)return-1;let $=b+Math.ceil(R),z=y-Math.ceil(T);$>z&&($=z=($+z)/2|0);const X=O=>O<g?g:O>w?w:O;b=X(b),y=X(y),$=X($),z=X(z);let G=E+Fl,W=-1,q=-1;const H=Math.max($-b,y-z);for(let O=1;O<=32&&(O===1||(H/O|0)>=Sv);O*=2){let K=0,re=0;for(let ue=0;ue<2*O+3;ue++){let ce,se;if(b>=y){if(ue>0)break;ce=g,se=w}else if(ue===0)ce=g,se=b;else if(ue<=O)ce=b+(($-b)*(ue-1)/O|0),se=b+(($-b)*ue/O|0);else if(ue===O+1)ce=$,se=z;else if(ue<=2*O+1){const de=ue-O-2;ce=z+((y-z)*de/O|0),se=z+((y-z)*(de+1)/O|0)}else ce=y,se=w;if(ce>=se)continue;let Ee=0,_e=0;if(ce>=b&&se<=y&&Fv(tn,ce,se,x)&&(Ee=Math.max(m,Math.ceil(na[0])),_e=Math.min(p,Math.floor(na[1]))),Ee>=_e){if(p>m){const de=K*5;Xt[de]=m,Xt[de+1]=ce,Xt[de+2]=p,Xt[de+3]=se,Xt[de+4]=0,K++,re+=(p-m)*(se-ce)+Fl}}else{if(Ee>m){const de=K*5;Xt[de]=m,Xt[de+1]=ce,Xt[de+2]=Ee,Xt[de+3]=se,Xt[de+4]=0,K++,re+=(Ee-m)*(se-ce)+Fl}if(p>_e){const de=K*5;Xt[de]=_e,Xt[de+1]=ce,Xt[de+2]=p,Xt[de+3]=se,Xt[de+4]=0,K++,re+=(p-_e)*(se-ce)+Fl}}}if(re<G&&(G=re,q=K,s.set(Xt.subarray(0,K*5),0)),W>=0&&re>=W)break;W=re}return q}function aa(e,t){mh(e),i.drawArraysInstanced(i.TRIANGLES,0,6,t)}function cc(e){if(!sc)return!1;const t=e*D;return Math.round(f[t+5])===0&&f[t+6]<=0&&f[t+20]===0&&f[t+21]===0&&f[t+22]===0&&f[t+23]===0&&f[t+24]<=0&&f[t+25]<=0&&f[t+26]<=0&&f[t+27]<=0&&f[t+32]===0&&f[t+4]>=0&&f[t+36]===0&&f[t+37]===0&&f[t+38]===0&&f[t+39]===0&&f[t+44]===0&&f[t+45]===0&&f[t+46]===0&&f[t+47]===0&&f[t+53]===0&&f[t+55]===0&&f[t+57]===0&&f[t+59]===0}function cd(e,t,r,n,a,o){if(!(t>0&&r>0))return!1;const l=e*D;return Math.round(f[l+5])===0&&f[l+2]>0&&f[l+3]>0&&f[l+4]===0&&f[l+6]<=0&&f[l+20]===0&&f[l+21]===0&&f[l+22]===0&&f[l+23]===0&&f[l+24]<=0&&f[l+25]<=0&&f[l+26]<=0&&f[l+27]<=0&&f[l+32]===0&&f[l+36]===0&&f[l+37]===0&&f[l+38]===0&&f[l+39]===0&&f[l+44]===0&&f[l+45]===0&&f[l+46]===0&&f[l+47]===0&&f[l+53]===0&&f[l+55]===0&&f[l+57]===0&&f[l+59]===0&&f[l]<=0&&f[l+1]<=0&&f[l]+f[l+2]>=t&&f[l+1]+f[l+3]>=r&&f[l+16]<=0&&f[l+17]<=0&&f[l+18]>=t&&f[l+19]>=r&&Math.abs(f[l+11]-1)<=1e-6&&Math.abs(f[l+8]-n)<=1e-6&&Math.abs(f[l+9]-a)<=1e-6&&Math.abs(f[l+10]-o)<=1e-6}function Cv(e,t,r){const n=vn(),a=bn(),o=Wn(),l=pf(),s=Ne?Z[0]:0,c=Ne?a-(Z[1]+Z[3]):0,u=Ne?Z[0]+Z[2]:n,d=Ne?a-Z[1]:a,m=Be&&Q===0||v.env("INVAR_STRIPS")==="pieces"?0:1024*1024;let h=e;for(let p=e;p<t;p++){if(!Pv(p))continue;if(m){const w=p*D;if(Math.round(f[w+5])===0&&f[w+11]>0&&f[w+6]<=0&&(f[w+2]*f[w+3]*o*o<m||f[w+36]===0&&f[w+37]===0&&f[w+38]===0&&f[w+39]===0||f[w+22]!==0||f[w+23]!==0))continue}const _=Zh(p,r,o,s,c,u,d,za,m);if(_<0)continue;p>h&&aa(h,p-h),i.enable(i.SCISSOR_TEST);let E=!1;const x=n/o,g=a/o;for(let w=0;w<_;w++){const b=w*5,y=!!(za[b+4]&&Wp());(w===0||y!==E)&&(Zt(y?fi:st),y&&(tc!==x||rc!==g)&&(i.uniform2f(ws,x,g),tc=x,rc=g),E=y),i.scissor(za[b],a-za[b+3]-l,za[b+2]-za[b],za[b+3]-za[b+1]),aa(p,1)}E&&Zt(st),Ne?i.scissor(Z[0],Z[1]-l,Z[2],Z[3]):i.disable(i.SCISSOR_TEST),h=p+1}t>h&&aa(h,t-h)}const Xe=12582912,e_=1048576,t_=1572863,ht=new Map;let bo=new Float32Array(D*256);const Sn=new Map;let fc=null,Ll=null;const fd=new Float32Array(64),ud=new Float32Array(4);function wo(e){return e>Xe?ht.get(e-Xe):e>ql?xe.get(e-ql):e>Er?Ht.get(e-Er):e?je.get(e):null}function r_(e,t){for(let r=0;r<t;r++){const n=r*D,a=Math.round(e[n+5]);(e[n+20]|0)>Xe&&(a===4||a===17)&&(e[n+13]=1-e[n+13],e[n+15]=-e[n+15])}}v.layerSupported=()=>te==="webgpu"?ct()?1:0:fn()?1:0,v.layerRender=(e,t,r,n,a,o)=>{zd(a,o)&&(a=nr,o=Kt);const l=en;return Me(0,()=>{const s=en,c=l!==s;c&&(en=l,ct()||Tt++);try{if(ct())return iw(e,t,r,n,a,o);if(!i||e<=0||t<=0||r<=0||!(n>0)||o<0)return 0;let u=ht.get(e);if(!u||u.w!==t||u.h!==r||u.isF16||u.mipmaps){u&&(u.fb&&i.deleteFramebuffer(u.fb),u.tex&&i.deleteTexture(u.tex));const A=i.createTexture();i.bindTexture(i.TEXTURE_2D,A),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,t,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const k=i.createFramebuffer();if(i.bindFramebuffer(i.FRAMEBUFFER,k),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,A,0),!A||!k||i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)return k&&i.deleteFramebuffer(k),A&&i.deleteTexture(A),ht.delete(e),i.bindFramebuffer(i.FRAMEBUFFER,null),0;u={tex:A,fb:k,w:t,h:r,isF16:!1},ht.set(e,u)}const d=o*D;if(bo.length<d+D&&(bo=new Float32Array(d*2+D)),d>0){if(typeof a.subarray=="function")bo.set(a.subarray(0,d),0);else for(let A=0;A<d;A++)bo[A]=a[A];r_(bo,o)}bo.fill(0,d,d+D),ta++;const m=f,h=Ye,p=Kr,_=Hr,E=qn,x=Ne,g=Z[0],w=Z[1],b=Z[2],y=Z[3],R=er,T=vr;try{f=bo,Ye=u.fb;const A=T>=0&&e>=e_&&e<=t_&&Math.abs(n-E)<.001&&t===p&&r===_;vr=A?0:-1,A&&Ku(o,Qr),Ut=-1,r0(o),n0(o,0,0,0,!1,0,t,r,n,!1)}finally{Be?.turn?.pend.done&&!Be.fence&&Jt(Be),f=m,xn=-1,_i=0,Ye=h,vr=T,Ut=-1,Kr=p,Hr=_,qn=E,Ne=x,Z[0]=g,Z[1]=w,Z[2]=b,Z[3]=y,er=R,Tt++,i.bindFramebuffer(i.FRAMEBUFFER,null)}return u.gamutP3=Ke?1:0,ri(Xe+e),uo(Xe+e),ft=!1,1}finally{c&&(en=s,ct()||Tt++)}})||0},v.layerDestroy=e=>{Me(0,()=>{const t=ht.get(e);t&&(ht.delete(e),t.wgpuTex&&Fc(t.wgpuTex),i&&(t.fb&&i.deleteFramebuffer(t.fb),t.tex&&i.deleteTexture(t.tex)),ri(Xe+e),uo(Xe+e),ft=!1,Zu(!0))})},v.layerReadRgba=(e,t)=>Me(0,()=>{if(te==="webgpu"||!i||(e|0)<=0||!t||!t.byteLength)return 0;const r=ht.get(e|0);if(!r||!r.fb||r.w<=0||r.h<=0)return 0;const n=r.w|0,a=r.h|0,o=n*4,l=o*a;if(l<=0||t.byteLength<l)return 0;const s=i.getParameter(i.READ_FRAMEBUFFER_BINDING),c=i.getParameter(i.PACK_ALIGNMENT);try{if(Va(i),i.bindFramebuffer(i.READ_FRAMEBUFFER,r.fb),i.getError()!==i.NO_ERROR)return 0;if(i.pixelStorei(i.PACK_ALIGNMENT,1),r.isF16){const u=new Float32Array(l);if(i.readPixels(0,0,n,a,i.RGBA,i.FLOAT,u),i.getError()!==i.NO_ERROR)return 0;for(let d=0;d<a;d++){const m=(a-1-d)*o,h=d*o;for(let p=0;p<o;p++){const _=u[m+p];t[h+p]=_>0?_>=1?255:Math.round(_*255):0}}}else{const u=new Uint8Array(l);if(i.readPixels(0,0,n,a,i.RGBA,i.UNSIGNED_BYTE,u),i.getError()!==i.NO_ERROR)return 0;for(let d=0;d<a;d++){const m=(a-1-d)*o;t.set(u.subarray(m,m+o),d*o)}}return l}finally{i.pixelStorei(i.PACK_ALIGNMENT,c||4),i.bindFramebuffer(i.READ_FRAMEBUFFER,s)}})||0,v.layerUploadRgba=(e,t,r,n)=>Me(0,()=>{if(te==="webgpu")return ge&&ge.backend&&ge.backend.layerUploadRgba&&ge.backend.layerUploadRgba(e|0,t|0,r|0,n)?1:0;const a=t|0,o=r|0;if(!i||(e|0)<=0||a<=0||o<=0||a>16384||o>16384||!n)return 0;const l=a*4,s=l*o;if(n.byteLength<s)return 0;let c=ht.get(e|0);if(c&&c.isF16)return 0;const u=!!(c&&c.tex&&c.fb&&c.w===a&&c.h===o);if(!u){const F=i.getParameter(i.MAX_TEXTURE_SIZE)|0;if(F<=0||a>F||o>F)return 0}const d=new Uint8Array(s);for(let F=0;F<o;F++){const L=(o-1-F)*l;d.set(n.subarray(L,L+l),F*l)}const m=i.getParameter(i.ACTIVE_TEXTURE),h=i.getParameter(i.DRAW_FRAMEBUFFER_BINDING),p=i.getParameter(i.PIXEL_UNPACK_BUFFER_BINDING),_=i.getParameter(i.UNPACK_ALIGNMENT),E=i.getParameter(i.UNPACK_FLIP_Y_WEBGL),x=i.getParameter(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL),g=i.getParameter(i.UNPACK_ROW_LENGTH),w=i.getParameter(i.UNPACK_SKIP_ROWS),b=i.getParameter(i.UNPACK_SKIP_PIXELS);i.activeTexture(i.TEXTURE0);const y=i.getParameter(i.TEXTURE_BINDING_2D);let R=!0,T=null,A=null;try{if(!u)for(;i.getError()!==i.NO_ERROR;);if(i.bindBuffer(i.PIXEL_UNPACK_BUFFER,null),i.pixelStorei(i.UNPACK_ALIGNMENT,1),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),u?(i.bindTexture(i.TEXTURE_2D,c.tex),i.texSubImage2D(i.TEXTURE_2D,0,0,0,a,o,i.RGBA,i.UNSIGNED_BYTE,d),c.mipmaps&&i.generateMipmap(i.TEXTURE_2D)):(T=i.createTexture(),i.bindTexture(i.TEXTURE_2D,T),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,a,o),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texSubImage2D(i.TEXTURE_2D,0,0,0,a,o,i.RGBA,i.UNSIGNED_BYTE,d),A=i.createFramebuffer(),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,A),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0),R=!!T&&!!A&&i.checkFramebufferStatus(i.DRAW_FRAMEBUFFER)===i.FRAMEBUFFER_COMPLETE),!u&&i.getError()!==i.NO_ERROR)for(R=!1;i.getError()!==i.NO_ERROR;);}catch{R=!1}finally{i.pixelStorei(i.UNPACK_ALIGNMENT,_||4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!!E),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!x),i.pixelStorei(i.UNPACK_ROW_LENGTH,g|0),i.pixelStorei(i.UNPACK_SKIP_ROWS,w|0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,b|0),i.bindBuffer(i.PIXEL_UNPACK_BUFFER,p),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,h)}let k=y;return u||(R?(c&&(k===c.tex&&(k=null),c.fb&&i.deleteFramebuffer(c.fb),c.tex&&i.deleteTexture(c.tex)),c={tex:T,fb:A,w:a,h:o,isF16:!1,f16Oom:!1},ht.set(e|0,c)):(A&&i.deleteFramebuffer(A),T&&i.deleteTexture(T))),i.bindTexture(i.TEXTURE_2D,k),i.activeTexture(m),R?(c.gamutP3=Ke?1:0,ri(Xe+(e|0)),uo(Xe+(e|0)),ft=!1,1):0})||0;const wr=new Map;let Uv=1;function Df(e,t=!1){if(!wr.size)return;const r=[...wr.entries()];wr.clear();const n=[];for(const[o,l]of r)l.cancelled||(l.cancelled=!0,l.data=null,e&&!l.notified&&(l.notified=!0,n.push(o)));if(!n.length||V||!ve)return;const a=()=>{for(let o=0;o<n.length&&!(V||!ve);o++)ve(Gs,n[o],-1);V||v.requestFrame()};t?queueMicrotask(a):a()}v.layerReadStart=e=>{const t=e|0;if(t<=0||V)return 0;const r=ht.get(t);if(!r||!(r.w>0&&r.h>0))return 0;const n=r.w|0,a=r.h|0,o=Uv++;if(ct()){if(!r.wgpuTex)return 0;const u={layerId:t,layerGen:r.layerGen,deviceGen:Ft,cancelled:!1,notified:!1,data:null,w:n,h:a};return wr.set(o,u),wg(t).then(d=>{if(!(u.cancelled||u.notified||V||wr.get(o)!==u)){if(u.deviceGen!==Ft||!d||!d.px){wr.delete(o),u.notified=!0,ve&&ve(Gs,o,-1),v.requestFrame();return}u.data=d.px,u.notified=!0,ve&&ve(Gs,o,d.px.byteLength),v.requestFrame()}},()=>{u.cancelled||u.notified||V||wr.get(o)!==u||(wr.delete(o),u.notified=!0,ve&&ve(Gs,o,-1),v.requestFrame())}),o}const l=new Uint8Array(n*a*4);if(v.layerReadRgba(t,l)!==l.byteLength)return 0;const c={layerId:t,layerGen:0,deviceGen:Ft,cancelled:!1,notified:!1,data:l,w:n,h:a};return wr.set(o,c),queueMicrotask(()=>{c.cancelled||c.notified||V||wr.get(o)!==c||(c.notified=!0,ve&&ve(Gs,o,l.byteLength),v.requestFrame())}),o},v.layerReadTake=(e,t)=>{const r=e|0;if(r<=0||!t||!t.byteLength)return 0;const n=wr.get(r);if(!n||n.cancelled||!n.data)return 0;const a=n.data.byteLength;return t.byteLength<a?0:(t.set(n.data),n.data=null,wr.delete(r),a)},v.layerReadCancel=e=>{const t=e|0,r=wr.get(t);r&&(r.cancelled=!0,r.data=null,wr.delete(t))},v.layerReadRgbaAsync=async e=>{if(ct())return wg(e|0);const t=ht.get(e|0);if(!t||!(t.w>0)||!(t.h>0))return null;const r=new Uint8Array(t.w*t.h*4);return v.layerReadRgba(e|0,r)>0?{w:t.w,h:t.h,px:r}:null};const Nv=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? -3.0 : 1.0, 0.0, 1.0);
}`,Iv=`#version 300 es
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
`,Bv=`
out vec4 _invar_out;
void main() {
  vec2 uv = vec2(gl_FragCoord.x / invar_res.x, 1.0 - gl_FragCoord.y / invar_res.y);
  _invar_out = invar_frag(uv);
}`;function n_(e){if(!i||!e||!e.src)return!1;const t=i.createShader(i.VERTEX_SHADER);if(i.shaderSource(t,Nv),i.compileShader(t),!i.getShaderParameter(t,i.COMPILE_STATUS))return i.deleteShader(t),!1;const r=i.createShader(i.FRAGMENT_SHADER);if(i.shaderSource(r,Iv+e.src+Bv),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS))return console.error("invar custom shader compile failed:",i.getShaderInfoLog(r)),i.deleteShader(t),i.deleteShader(r),!1;const n=i.createProgram();return i.attachShader(n,t),i.attachShader(n,r),i.linkProgram(n),i.deleteShader(t),i.deleteShader(r),i.getProgramParameter(n,i.LINK_STATUS)?(e.prog&&i.deleteProgram(e.prog),e.prog=n,e.uRes=i.getUniformLocation(n,"invar_res"),e.uData=i.getUniformLocation(n,"u_data"),e.uFlip=i.getUniformLocation(n,"u_flip"),e.uTex=[i.getUniformLocation(n,"u_tex0"),i.getUniformLocation(n,"u_tex1"),i.getUniformLocation(n,"u_tex2"),i.getUniformLocation(n,"u_tex3")],!0):(console.error("invar custom shader link failed:",i.getProgramInfoLog(n)),i.deleteProgram(n),!1)}function dd(){const e=ge&&!ge.lost?ge.backend:null;return e&&typeof e.shaderCreate=="function"&&typeof e.shaderRun=="function"?e:null}function md(e){if(!e)return;i&&e.prog&&i.deleteProgram(e.prog),e.prog=null;const t=dd();e.wgpu&&t&&typeof t.shaderDestroy=="function"&&t.shaderDestroy(e),e.wgpu=null}v.shaderCreate=(e,t,r="")=>Me(0,()=>{if(V||!j||e<=0||typeof t!="string"||!t)return 0;const n={id:e,src:t,wgsl:typeof r=="string"?r:"",prog:null,uRes:null,uData:null,uFlip:null,uTex:[],wgpu:null};if(te==="webgpu"||te==="pending"){const a=te==="webgpu"?dd():null;if(n.wgsl&&(te==="pending"||a&&a.shaderCreate(n)))return md(Sn.get(e)),Sn.set(e,n),1;if(n.wgpu=null,!ha("wgpu-custom-shader",te==="webgpu"||Fs,!0))return 0}return!i||!n_(n)?0:(md(Sn.get(e)),Sn.set(e,n),1)})||0,v.shaderDestroy=e=>{Me(0,()=>{const t=Sn.get(e);t&&(Sn.delete(e),md(t))})},v.shaderRun=(e,t,r,n,a,o,l,s,c)=>Me(0,()=>{if(te==="webgpu"){const b=Sn.get(e);if(!b||e<=0||t<=0||r<=0||n<=0)return 0;const y=dd(),R=y&&b.wgsl?y.shaderRun(b,t,r,n,a,o,l,s,c):-1;if(R!==-1)return R?1:0;if(te==="webgpu"&&!ha("wgpu-custom-shader",!0,!0))return 0}if(te==="pending"||!i||e<=0||t<=0||r<=0||n<=0)return 0;const u=Math.min(4,Math.max(0,s|0)),d=Xe+t;for(let b=0;b<u;b++){const y=l[b]|0;if(y===d)return 0;if(y>=Xe){const R=ht.get(y-Xe);if(!R||!R.tex)return 0}}const m=Sn.get(e);if(!m||!m.prog&&!n_(m))return 0;Ll===null&&(Ll=!!i.getExtension("EXT_color_buffer_float"));let h=ht.get(t);const p=!h||h.w!==r||h.h!==n,_=!p&&!!h.f16Oom,E=(c&1)!==0&&Ll&&!_,x=(c&2)!==0;if(p||h.isF16!==E||!!h.mipmaps!==x){const b=x?32-Math.clz32(Math.max(r,n)):1;h&&(h.fb&&i.deleteFramebuffer(h.fb),h.tex&&i.deleteTexture(h.tex));let y=E,R=!1,T=null,A=null;if(y){Va(i),T=i.createTexture(),i.bindTexture(i.TEXTURE_2D,T),i.texStorage2D(i.TEXTURE_2D,b,i.RGBA16F,r,n);let k=!1,F=!1,L;for(;(L=i.getError())!==i.NO_ERROR;)L===i.OUT_OF_MEMORY?k=!0:F=!0;let N=i.FRAMEBUFFER_UNSUPPORTED;if(!k&&!F){for(i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,x?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),A=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0);(L=i.getError())!==i.NO_ERROR;)L===i.OUT_OF_MEMORY?k=!0:F=!0;!k&&!F&&(N=i.checkFramebufferStatus(i.FRAMEBUFFER))}if(k||F||N!==i.FRAMEBUFFER_COMPLETE)for(A&&i.deleteFramebuffer(A),T&&i.deleteTexture(T),T=null,A=null,y=!1,k&&!F?R=!0:Ll=!1;i.getError()!==i.NO_ERROR;);}if(!T&&(T=i.createTexture(),i.bindTexture(i.TEXTURE_2D,T),i.texStorage2D(i.TEXTURE_2D,b,i.RGBA8,r,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,x?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),A=i.createFramebuffer(),i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE))return i.deleteFramebuffer(A),i.deleteTexture(T),i.bindFramebuffer(i.FRAMEBUFFER,null),0;h={tex:T,fb:A,w:r,h:n,isF16:y,mipmaps:x,f16Oom:R},ht.set(t,h)}fc||(fc=i.createVertexArray()),fd.fill(0);const g=Math.min(64,Math.max(0,o|0));for(let b=0;b<g;b++)fd[b]=a[b];ud.fill(0);const w=[Te,Te,Te,Te];for(let b=0;b<u;b++){const y=l[b]|0;if(y<=0)continue;const R=wo(y);R&&R.tex&&(w[b]=R.tex,y>Xe&&(ud[b]=1))}i.bindFramebuffer(i.FRAMEBUFFER,h.fb),i.viewport(0,0,r,n),i.disable(i.SCISSOR_TEST),i.disable(i.BLEND),Zt(m.prog),m.uRes&&i.uniform2f(m.uRes,r,n),m.uData&&i.uniform4fv(m.uData,fd),m.uFlip&&i.uniform4fv(m.uFlip,ud);for(let b=0;b<4;b++)i.activeTexture(i.TEXTURE0+b),i.bindTexture(i.TEXTURE_2D,w[b]),m.uTex[b]&&i.uniform1i(m.uTex[b],b);i.bindVertexArray(fc),i.drawArrays(i.TRIANGLES,0,3),x&&(i.bindTexture(i.TEXTURE_2D,h.tex),i.generateMipmap(i.TEXTURE_2D));for(let b=0;b<4;b++)i.activeTexture(i.TEXTURE0+b),i.bindTexture(i.TEXTURE_2D,Te);return i.activeTexture(i.TEXTURE0),i.bindVertexArray(null),Zt(null),i.enable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,null),st=null,Tt++,h.gamutP3=void 0,ri(Xe+t),uo(Xe+t),ft=!1,1})||0;let pd=null,Dl=null,Pl=null,Cl=null,Ul=null,_t=null;function Ov(){if(pd===i&&Dl&&Pl&&Cl&&Ul)return!0;pd=null,Dl=null,Pl=null,Cl=null,Ul=null,_t=null;const e=`#version 300 es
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
}`,r=i.createShader(i.VERTEX_SHADER);if(i.shaderSource(r,e),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS))return i.deleteShader(r),!1;const n=i.createShader(i.FRAGMENT_SHADER);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))return i.deleteShader(r),i.deleteShader(n),!1;const a=i.createProgram();return i.attachShader(a,r),i.attachShader(a,n),i.linkProgram(a),i.deleteShader(r),i.deleteShader(n),i.getProgramParameter(a,i.LINK_STATUS)?(Dl=a,_t={view:i.getUniformLocation(a,"u_view"),sel1:i.getUniformLocation(a,"u_sel1"),sel2:i.getUniformLocation(a,"u_sel2"),tint:i.getUniformLocation(a,"u_tint"),params:i.getUniformLocation(a,"u_params"),flip:i.getUniformLocation(a,"u_flip"),t0:i.getUniformLocation(a,"u_t0"),t1:i.getUniformLocation(a,"u_t1")},Pl=i.createVertexArray(),Cl=i.createBuffer(),Ul=i.createBuffer(),pd=i,!0):(i.deleteProgram(a),!1)}function Fi(e){if(!Number.isFinite(e)||e<-16777216||e>16777216)return null;const t=e|0;return t===e?t:null}v.meshDrawBatch=(e,t,r,n,a,o,l,s,c,u)=>Me(0,()=>{if(te==="webgpu")return ge&&ge.backend&&ge.backend.meshDrawBatch(e,t,r,n,a,o,l,s,c,u)?1:0;if(!i||e<=0||t<=0||r<=0||o<0||s<0||u<0||o>0&&(!a||a.length<o*4)||s>0&&(!l||l.length<s)||u>0&&(!c||c.length<u*24))return 0;const d=Xe+e;for(let p=0;p<u;p++){const _=p*24,E=Fi(c[_]),x=Fi(c[_+1]),g=Fi(c[_+2]),w=Fi(c[_+3]),b=Fi(c[_+4]),y=Fi(c[_+5]),R=Fi(c[_+6]);if(E===null||x===null||g===null||w===null||b===null||y===null||R===null||w===d||b===d||y<0||y>6||R<0||R>2||x<3||E<0||x>s-E||g<0||g>=o)return 0;const T=o-g;for(let A=0;A<x;A++){const k=l[E+A];if(k<0||k>=T)return 0}}if(!Ov())return 0;let m=ht.get(e);if(m&&m.isF16)return 0;let h=!1;if(!m||m.w!==t||m.h!==r){h=!0,m&&(m.fb&&i.deleteFramebuffer(m.fb),m.tex&&i.deleteTexture(m.tex));const p=i.createTexture();i.bindTexture(i.TEXTURE_2D,p),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,t,r),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);const _=i.createFramebuffer();if(i.bindFramebuffer(i.FRAMEBUFFER,_),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,p,0),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)return i.deleteFramebuffer(_),i.deleteTexture(p),i.bindFramebuffer(i.FRAMEBUFFER,null),0;m={tex:p,fb:_,w:t,h:r,isF16:!1,f16Oom:!1},ht.set(e,m)}if(i.bindFramebuffer(i.FRAMEBUFFER,m.fb),i.viewport(0,0,t,r),i.disable(i.SCISSOR_TEST),i.disable(i.CULL_FACE),i.colorMask(!0,!0,!0,!0),(n||h)&&(i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)),u>0&&o>0&&s>0&&a&&l){i.enable(i.BLEND),Zt(Dl),i.bindVertexArray(Pl),i.bindBuffer(i.ARRAY_BUFFER,Cl),i.bufferData(i.ARRAY_BUFFER,a.subarray(0,o*4),i.STREAM_DRAW),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,Ul),i.bufferData(i.ELEMENT_ARRAY_BUFFER,l.subarray(0,s),i.STREAM_DRAW),i.enableVertexAttribArray(0),i.enableVertexAttribArray(1),_t.t0&&i.uniform1i(_t.t0,0),_t.t1&&i.uniform1i(_t.t1,1);let p=-1,_=-1;for(let E=0;E<u;E++){const x=E*24,g=c[x]|0,w=c[x+1]|0,b=c[x+2]|0;if(w<3||g<0||g+w>s||b<0||b>=o)continue;const y=c[x+3]|0,R=c[x+4]|0;let T=c[x+5]|0;if((T<0||T>6)&&(T=0),T!==p&&(T===0?(i.colorMask(!0,!0,!0,!0),i.blendEquationSeparate(i.FUNC_ADD,i.FUNC_ADD),i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA)):T===1?(i.colorMask(!0,!0,!0,!0),i.blendEquationSeparate(i.FUNC_ADD,i.FUNC_ADD),i.blendFuncSeparate(i.DST_COLOR,i.ZERO,i.ZERO,i.ONE)):T===2?(i.colorMask(!0,!0,!0,!0),i.blendEquationSeparate(i.FUNC_ADD,i.FUNC_ADD),i.blendFuncSeparate(i.ONE,i.ONE,i.ONE,i.ONE)):(i.colorMask(T===3,T===4,T===5,T===6),i.blendEquationSeparate(i.MAX,i.MAX),i.blendFuncSeparate(i.ONE,i.ONE,i.ONE,i.ONE)),p=T),b!==_){const F=b*16;i.vertexAttribPointer(0,2,i.FLOAT,!1,16,F),i.vertexAttribPointer(1,2,i.FLOAT,!1,16,F+8),_=b}_t.view&&i.uniform4f(_t.view,c[x+8],c[x+9],c[x+10],c[x+11]),_t.sel1&&i.uniform4f(_t.sel1,c[x+12],c[x+13],c[x+14],c[x+15]),_t.sel2&&i.uniform4f(_t.sel2,c[x+16],c[x+17],c[x+18],c[x+19]),_t.tint&&i.uniform4f(_t.tint,c[x+20],c[x+21],c[x+22],c[x+7]),_t.params&&i.uniform4f(_t.params,c[x+6],y>0?1:0,0,0),_t.flip&&i.uniform2f(_t.flip,y>Xe?1:0,R>Xe?1:0);const A=y>0?wo(y):null,k=R>0?wo(R):null;i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,A&&A.tex?A.tex:Te),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,k&&k.tex?k.tex:Te),i.drawElements(i.TRIANGLES,w,i.UNSIGNED_INT,g*4)}i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Te),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,Te),i.bindVertexArray(null),i.bindBuffer(i.ARRAY_BUFFER,null),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,null),Zt(null)}return i.colorMask(!0,!0,!0,!0),i.blendEquationSeparate(i.FUNC_ADD,i.FUNC_ADD),i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA),i.enable(i.BLEND),i.bindFramebuffer(i.FRAMEBUFFER,null),m.mipmaps&&(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,m.tex),i.generateMipmap(i.TEXTURE_2D),i.bindTexture(i.TEXTURE_2D,Te)),st=null,Tt++,m.gamutP3=void 0,ri(Xe+e),uo(Xe+e),ft=!1,1})||0;const Pr=512,Pf=16,a_=new Float64Array(Pr);let i_=0;for(let e=0;e<Pr;e++){const t=.5*(1-Math.cos(2*Math.PI*e/(Pr-1)));a_[e]=t,i_+=t*t}const Gv=.5*Math.sqrt(Pr*i_),Cf=new Float64Array(Pr),Uf=new Float64Array(Pr),o_=new Float32Array(Pr),hd=new Float64Array(Pf),l_=new Int32Array(Pf),s_=new Int32Array(Pf);let Fn=0,Nl=0,Nf=8,_d=0,gd=0,rr=0,If=null,Ln=null,Bf=null,uc=0,xd=0,vd=0,yo=null;const c_=16e3,Il=16e3,f_=new Int16Array(Il);let Bl=0,Of=0,Eo=0,Ol=0,dc=0,bd=!1,wd=0,yd=0,u_=0,d_=1,m_=0,p_=0,h_=0,__=0,g_=1,x_=0,v_=0,b_=0,w_=0,Gf=0,Ed=0,zf=0,Td=0,qf=0,Rd=0,Wf=0,Ad=0,mc=null,pc=null,Xf=null,hc=null;function zv(e,t){const r=e>=8e3&&e<=192e3?e:48e3;let n=85,a=Math.min(6400,r*.45);n>a*.5&&(n=a*.5);const o=(Pr>>1)-1,l=a/n,s=r/Pr;let c=0;for(let u=0;u<t;u++){const d=t-1-u;let m=u===0?1:c+1;m>o-d&&(m=o-d),m<1&&(m=1);const h=n*Math.pow(l,(u+1)/t);let p=Math.floor(h/s+.5);p<m&&(p=m),p>o-d&&(p=o-d),l_[u]=m,s_[u]=p,c=p}}function qv(e,t){const r=Pr;for(let n=1,a=0;n<r;n++){let o=r>>1;for(;a&o;o>>=1)a^=o;if(a^=o,n<a){const l=e[n];e[n]=e[a],e[a]=l;const s=t[n];t[n]=t[a],t[a]=s}}for(let n=2;n<=r;n<<=1){const a=-2*Math.PI/n,o=Math.cos(a),l=Math.sin(a),s=n>>1;for(let c=0;c<r;c+=n){let u=1,d=0;for(let m=0;m<s;m++){const h=c+m,p=h+s,_=e[p]*u-t[p]*d,E=e[p]*d+t[p]*u;e[p]=e[h]-_,t[p]=t[h]-E,e[h]+=_,t[h]+=E;const x=u*o-d*l;d=u*l+d*o,u=x}}}}function Md(){_d=0,gd=0,hd.fill(0),xd=0,vd=0,Bl=0,Of=0,Eo=0,Ol=0,dc=0,bd=!1,wd=0,yd=0,Gf=0,Ed=0,zf=0,Td=0,qf=0,Rd=0,Wf=0,Ad=0}function y_(e,t,r){const n=2*Math.PI*t/e,a=Math.cos(n),l=Math.sin(n)/(2*r),s=1+l;return[(1-a)*.5/s,(1-a)/s,(1-a)*.5/s,-2*a/s,(1-l)/s]}function E_(e,t){const r=t>=8e3&&t<=192e3?t:48e3,n=r>c_;if(n&&u_!==r){const o=Math.min(6500,r*.45);[d_,m_,p_,h_,__]=y_(r,o,.541196100146197),[g_,x_,v_,b_,w_]=y_(r,o,1.3065629648763766),u_=r}const a=c_/r;for(let o=0;o<e.length;o++){let l=e[o];Number.isFinite(l)?l>4?l=4:l<-4&&(l=-4):l=0;const s=l-wd+.995*yd;wd=l,yd=s;let c=s;if(n){const u=d_*c+m_*Gf+p_*Ed-h_*zf-__*Td;Ed=Gf,Gf=c,Td=zf,zf=u;const d=g_*u+x_*qf+v_*Rd-b_*Wf-w_*Ad;Rd=qf,qf=u,Ad=Wf,Wf=d,c=d}for(bd||(dc=c,bd=!0,Ol=0),Ol+=a;Ol>=1;){Ol-=1;let u=a>0?1-Ol/a:1;u<0?u=0:u>1&&(u=1);let d=dc+(c-dc)*u;d>1?d=1:d<-1&&(d=-1);let m=Math.floor(d*32767+.5);m>32767?m=32767:m<-32768&&(m=-32768),Eo>=Il&&(Bl=(Bl+1)%Il,Eo=Il-1),f_[Of]=m,Of=(Of+1)%Il,Eo++}dc=c}}function kd(){if(pc){try{pc.port.onmessage=null,pc.disconnect()}catch{}pc=null}if(Xf){try{URL.revokeObjectURL(Xf)}catch{}Xf=null}if(mc){try{mc.onaudioprocess=null,mc.disconnect()}catch{}mc=null}if(hc){try{hc.disconnect()}catch{}hc=null}if(yo&&(yo(),yo=null),uc&&(cancelAnimationFrame(uc),uc=0),If){for(const e of If.getTracks())try{e.stop()}catch{}If=null}if(Bf=null,Ln){const e=Ln;Ln=null;try{e.close().catch(()=>{})}catch{}}}function T_(){ve&&ve(mx,Fn,Nl),v.requestFrame()}function To(e){Fn=e,e!==2&&Md(),Nl++,T_()}function R_(e){if(V||e!==rr||Fn!==2||!Bf)return;Bf.getFloatTimeDomainData(o_);let t=0,r=0;for(let n=0;n<Pr;n++){let a=o_[n];Number.isFinite(a)?a>4?a=4:a<-4&&(a=-4):a=0;const o=a-xd+.995*vd;xd=a,vd=o,t+=o*o;const l=Math.abs(o);l>r&&(r=l),Cf[n]=o*a_[n],Uf[n]=0}_d=Math.min(1,Math.max(0,Math.sqrt(t/Pr))),gd=Math.min(1,Math.max(0,r)),qv(Cf,Uf);for(let n=0;n<Nf;n++){const a=l_[n],o=s_[n];let l=0;for(let s=a;s<=o;s++)l+=Cf[s]*Cf[s]+Uf[s]*Uf[s];hd[n]=Math.min(1,Math.max(0,l>0?Math.sqrt(l)/Gv:0))}Nl++,T_(),uc=requestAnimationFrame(()=>R_(e))}v.micStart=e=>{if(V)return 0;const t=Math.max(1,Math.min(Pf,e|0));rr++;const r=rr;kd(),Nf=t,Md(),Fn=1,Nl++;const n=typeof navigator<"u"?navigator.mediaDevices:null;return!n||typeof n.getUserMedia!="function"?(queueMicrotask(()=>{!V&&r===rr&&To(4)}),0):(n.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}).catch(o=>{if(V||r!==rr)throw o;if(o&&o.name==="OverconstrainedError")return n.getUserMedia({audio:!0});throw o}).then(o=>{if(V||r!==rr){for(const p of o.getTracks())try{p.stop()}catch{}return}const l=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:null;if(!l){for(const p of o.getTracks())try{p.stop()}catch{}To(4);return}const s=new l,c=s.createMediaStreamSource(o),u=s.createAnalyser();u.fftSize=Pr,u.smoothingTimeConstant=0,c.connect(u);const d=()=>{if(typeof s.createScriptProcessor!="function")return!1;try{const p=s.createScriptProcessor(2048,1,1),_=s.createGain();return _.gain.value=0,p.onaudioprocess=E=>{if(r!==rr||Fn!==2)return;const x=E.inputBuffer;x&&x.numberOfChannels>0&&E_(x.getChannelData(0),s.sampleRate||48e3)},c.connect(p),p.connect(_),_.connect(s.destination),mc=p,hc=_,!0}catch(p){return console.warn("invar: mic ScriptProcessor PCM capture failed",p),!1}};if(!!(s.audioWorklet&&typeof s.audioWorklet.addModule=="function"&&typeof AudioWorkletNode=="function"&&typeof Blob=="function"&&typeof URL<"u"&&typeof URL.createObjectURL=="function")){const p='class InvarMicPcm extends AudioWorkletProcessor{process(i){const chs=i[0];if(!chs||!chs.length)return true;const c0=chs[0];if(!c0||!c0.length)return true;if(chs.length===1){this.port.postMessage(c0);return true;}const n=c0.length,m=new Float32Array(n),inv=1/chs.length;for(let c=0;c<chs.length;c++){const s=chs[c];if(!s)continue;for(let k=0;k<n;k++)m[k]+=s[k]*inv;}this.port.postMessage(m);return true;}}registerProcessor("invar-mic-pcm",InvarMicPcm);',_=URL.createObjectURL(new Blob([p],{type:"application/javascript"}));Xf=_,s.audioWorklet.addModule(_).then(()=>{if(r!==rr||!Ln)return;const E=new AudioWorkletNode(s,"invar-mic-pcm"),x=s.createGain();x.gain.value=0,E.port.onmessage=g=>{r!==rr||Fn!==2||g.data&&g.data.length&&E_(g.data,s.sampleRate||48e3)},c.connect(E),E.connect(x),x.connect(s.destination),pc=E,hc=x}).catch(()=>{r!==rr||!Ln||d()||console.warn("invar: mic PCM capture unavailable (AudioWorklet and ScriptProcessor failed)")})}else d()||console.warn("invar: mic PCM capture unavailable in this browser context");If=o,Ln=s,Bf=u,zv(s.sampleRate||48e3,Nf);for(const p of o.getAudioTracks())p.addEventListener("ended",()=>{r===rr&&(Fn===1||Fn===2)&&(kd(),To(5))},{once:!0});const h=()=>{V||r!==rr||Fn===2||!Ln||Ln.state!=="running"||(yo&&(yo(),yo=null),To(2),uc=requestAnimationFrame(()=>R_(r)))};if(s.state==="running")h();else{const p=()=>{r!==rr||!Ln||typeof Ln.resume=="function"&&Ln.resume().then(()=>h()).catch(()=>{})};if(typeof window<"u"&&typeof window.addEventListener=="function"){const _=()=>p();window.addEventListener("pointerdown",_,{passive:!0}),window.addEventListener("keydown",_,{passive:!0}),yo=()=>{window.removeEventListener("pointerdown",_),window.removeEventListener("keydown",_)}}p()}}).catch(o=>{if(V||r!==rr)return;const l=o&&o.name?o.name:"";To(l==="NotAllowedError"||l==="PermissionDeniedError"||l==="SecurityError"?3:l==="NotFoundError"||l==="DevicesNotFoundError"?4:5)}),1)},v.micStop=()=>{rr++,kd(),Fn=0,Md(),Nl++},v.micPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.min(Nf,Math.max(0,(t|0)-4));e[0]=Fn,e[1]=Nl,e[2]=_d,e[3]=gd;for(let n=0;n<r;n++)e[4+n]=hd[n];return 4+r},v.micReadPcm=(e,t)=>{if(!e||t<2||Eo<=0)return 0;const r=(t|0)>>1,n=Math.min(Eo,r);for(let a=0;a<n;a++){const o=f_[Bl]&65535;Bl=(Bl+1)%Il,e[a*2]=o&255,e[a*2+1]=o>>8&255}return Eo-=n,n*2};const Sd=Math.PI/180;let Ro=0,qa=0,Li=0,Fd=0,Ld=0,Dd=0,Kf=null,Hf=-1,_c=0;function Pd(){Fd=0,Ld=0,Dd=0}function A_(){if(_c){try{clearTimeout(_c)}catch{}_c=0}}function Vf(){if(A_(),Kf&&typeof window<"u"&&typeof window.removeEventListener=="function")try{window.removeEventListener("deviceorientation",Kf)}catch{}Kf=null,Hf=-1}function M_(){ve&&ve(px,qa,Li),v.requestFrame()}function Yf(e){qa=e,e!==2&&Pd(),Li++,M_()}function k_(e){const t=r=>{if(e!==Ro)return;A_();const n=r&&r.beta!=null?Number(r.beta):Number.NaN,a=r&&r.gamma!=null?Number(r.gamma):Number.NaN,o=r&&r.alpha!=null?Number(r.alpha):Number.NaN;if(!Number.isFinite(n)&&!Number.isFinite(a)&&!Number.isFinite(o)){Vf(),Yf(4);return}const l=typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();if(Hf>=0&&l-Hf<15)return;Hf=l,Fd=Number.isFinite(n)?n*Sd:0,Ld=Number.isFinite(a)?a*Sd:0;let s=Number.isFinite(o)?o:0;s=(s%360+360)%360,s>180&&(s-=360),Dd=s*Sd,qa=2,Li++,M_()};Kf=t,window.addEventListener("deviceorientation",t),typeof setTimeout=="function"&&(_c=setTimeout(()=>{_c=0,!(e!==Ro||qa!==1)&&(Vf(),Yf(4))},1e3))}v.tiltStart=()=>{Ro++;const e=Ro;Vf(),Pd();const t=typeof DeviceOrientationEvent<"u"?DeviceOrientationEvent:typeof window<"u"?window.DeviceOrientationEvent:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof window>"u"||typeof window.addEventListener!="function")return qa=4,Li++,0;if(qa=1,Li++,typeof t.requestPermission=="function"){try{Promise.resolve(t.requestPermission()).then(n=>{e===Ro&&(n==="granted"?k_(e):Yf(3))}).catch(()=>{e===Ro&&Yf(3)})}catch{return qa=3,Li++,0}return 1}return k_(e),1},v.tiltStop=()=>{Ro++,Vf(),qa=0,Pd(),Li++},v.tiltPoll=(e,t)=>!e||t<5?0:(e[0]=qa,e[1]=Li,e[2]=Fd,e[3]=Ld,e[4]=Dd,5);const Wv=512;let Di=0,sn=0,Wa=0,jf=0,Pi=null,$f="[]",Qf=0;const Ci=new Map;let Cr=[],Cd=!1;function Xv(e){return e<128||e>255?0:e<192?3:e<224?2:e<240?3:e===241||e===243?2:e===242?3:e===246||e===248||e===250||e===251||e===252||e===254||e===255?1:0}function gc(){Cd||(Cd=!0,Promise.resolve().then(()=>{Cd=!1,ve&&ve(hx,sn,Wa),v.requestFrame()}))}function S_(){const e=[],t=Pi&&Pi.inputs;return!t||typeof t.forEach!="function"||t.forEach(r=>{r&&r.state!=="disconnected"&&r.id!=null&&String(r.id)!==""&&e.push(r)}),e}function Ud(){return JSON.stringify(S_().map(e=>({id:String(e.id),name:String(e.name||"MIDI Input")})))}function F_(){Ci.forEach(t=>{try{t.port.removeEventListener("midimessage",t.listener)}catch{}});const e=new Set;if(Ci.forEach(t=>e.add(t.port)),e.forEach(t=>{try{const r=t.close&&t.close();r&&r.catch&&r.catch(()=>{})}catch{}}),Ci.clear(),Pi)try{Pi.onstatechange=null}catch{}Pi=null,$f="[]",Cr=[],jf=0}function Kv(e,t,r){if(t!==Di||sn!==1||!Ci.has(e))return;const n=r&&r.data;if(!n||n.length<1||n.length>3)return;const a=Xv(n[0]);if(a===0||a!==n.length)return;for(let s=1;s<a;s++)if(n[s]>=128)return;if(Cr.length>=Wv*3){jf++,gc();return}const o=a*16777216+n[0]*65536+(a>1?n[1]:0)*256+(a>2?n[2]:0),l=r&&Number.isFinite(r.timeStamp)&&r.timeStamp>0?r.timeStamp:v.now();Cr.push(e,o,l),gc()}v.midiStart=()=>{if(sn===1)return 1;Di++;const e=Di;F_();const t=typeof navigator<"u"?navigator:null;if(typeof window<"u"&&window.isSecureContext===!1||!t||typeof t.requestMIDIAccess!="function")return sn=2,Wa++,0;let n;try{n=t.requestMIDIAccess({sysex:!1})}catch{return sn=3,Wa++,0}return sn=1,Wa++,Promise.resolve(n).then(a=>{if(e===Di){Pi=a;try{a.onstatechange=()=>{if(e!==Di||sn!==1)return;const o=Ud();o!==$f&&($f=o,Wa++,gc())}}catch{}$f=Ud(),Wa++,gc()}},a=>{e===Di&&(sn=a&&a.name==="NotSupportedError"?2:3,Wa++,gc())}),1},v.midiStop=()=>{Di++,F_(),sn=0,Wa++},v.midiInputs=()=>sn===1&&Pi?Ud():"[]",v.midiOpen=e=>{if(sn!==1||!Pi)return 0;const t=S_().find(o=>String(o.id)===String(e));if(!t)return 0;Qf=Qf>=2147483646?1:Qf+1;const r=Qf,n=Di,a=o=>Kv(r,n,o);try{t.addEventListener("midimessage",a);const o=t.open&&t.open();o&&o.catch&&o.catch(()=>{})}catch{return 0}return Ci.set(r,{port:t,listener:a}),r},v.midiClose=e=>{const t=Ci.get(e);if(!t)return;Ci.delete(e);try{t.port.removeEventListener("midimessage",t.listener)}catch{}let r=!1;if(Ci.forEach(a=>{a.port===t.port&&(r=!0)}),!r)try{const a=t.port.close&&t.port.close();a&&a.catch&&a.catch(()=>{})}catch{}const n=[];for(let a=0;a<Cr.length;a+=3)Cr[a]!==e&&n.push(Cr[a],Cr[a+1],Cr[a+2]);Cr=n},v.midiPoll=(e,t)=>{if(!e||t<4)return 0;const r=Math.floor((t-4)/3),n=Math.min(r,Cr.length/3);e[0]=sn,e[1]=Wa,e[2]=jf,e[3]=n,jf=0;for(let a=0;a<n*3;a++)e[4+a]=Cr[a];return Cr=Cr.slice(n*3),4+n*3};function Jf(e){try{e()}catch(t){try{console.error(t)}catch{}}}function Hv(){const e=j0;if(j0=null,e&&Jf(e),Ss.size>0){const t=Array.from(Ss);Ss.clear();for(const r of t)Jf(r.fn)}Xa()}function Zf(){return et.isLost()?!1:(ks=typeof performance<"u"&&performance.now?performance.now():0,Qi||(Qi=!0,Q===0&&(Qo=!0,ia=null,Hv())),!0)}let ia=null;function Gl(e,t=-1,r=0){if(!(!ia||Q!==0||Qi))try{ia(e,t,r)}catch{}}const Vv={runtime:0,fetch:1,compile:2,font:3,start:4,graphics:5,firstFrame:6,shaders:7,draw:8,ready:9},xc={runtime:"Loading runtime\u2026",fetch:"Loading app\u2026",compile:"Loading & compiling app\u2026",font:"Loading font\u2026",start:"Starting app\u2026",graphics:"Preparing graphics\u2026",firstFrame:"Preparing first frame\u2026",shaders:"Compiling shaders\u2026",draw:"Drawing first frame\u2026"},Yv={runtime:null,fetch:.12,compile:.28,font:.42,start:.48,graphics:.56,firstFrame:.62,shaders:.65,draw:.95,ready:1};v.setBootStage=e=>{ia=typeof e=="function"?e:null},v.bootTracker=({bp:e,bs:t,bt:r,cfg:n}={})=>{const a=typeof n?.loading=="string"?n.loading.trim():"",o=typeof n?.starting=="string"?n.starting.trim():"",l=a!==""&&a!==xc.runtime,s=o!==""&&o!==xc.start;let c=!1,u=!1,d=-1,m=-1,h=-1,p=0,_=t&&t.textContent||(l?a:xc.runtime),E,x;r&&_&&r.setAttribute("aria-valuetext",_);const g=(b,y=-1,R=0)=>{if(c||u&&b!=="ready")return;const T=Vv[b];if(T===void 0||T<d)return;let A=Yv[b],k="";if(b==="shaders"&&y>=0&&R>0){if(R!==p)p=R,h=-1;else if(T===d&&y<h)return;const N=Math.min(y,R);h=Math.max(h,N),A=.65+N/R*.29,k=s?o:`Compiling shaders \xB7 ${N}/${R}`}else b!=="ready"&&(k=T<=3?l?a:xc[b]:s?o:xc[b]);const F=b!=="ready"&&A!=null;let L=A==null?null:Math.max(0,Math.min(100,Math.round(A*100)));L!==null&&(b!=="ready"&&L>=100&&(L=99),L<m&&(L=m),m=L),d=T,e&&(L===null?E!==null&&(e.className="ind",e.style.width="",r?.removeAttribute("aria-valuenow"),E=null,x=null):(L!==E||F!==x)&&(e.className=F?"run":"",e.style.width=L+"%",r?.setAttribute("aria-valuenow",""+L),E=L,x=F)),k&&k!==_&&(t&&(t.textContent=k),r?.setAttribute("aria-valuetext",k),_=k),b==="ready"&&(c=!0,ia===g&&(ia=null))},w=()=>{u=!0,ia===g&&(ia=null)};return v.setBootStage(g),{step:g,stop:w}},v.isShaderWaiting=()=>!V&&(St!==0||te==="pending"&&Gc()||te==="webgpu"&&(!Qo||Ic>0||ge?.glassAwaited?.())),v.setOnFirstPresented=e=>{Qo?typeof e=="function"&&Jf(e):j0=typeof e=="function"?e:null},v.addOnFirstPresented=e=>{if(typeof e!="function")return()=>{};if(Qo)return Jf(e),()=>{};const t={fn:e};return Ss.add(t),()=>{Ss.delete(t)}};function e0(){return hp||V||it>=0||typeof window<"u"&&(window.__done!==void 0||window.__shot!==void 0)}function t0(){if($c=!1,Zi){const e=Zi,t=Ns;Zi=0,Ns=!1;try{t&&typeof cancelIdleCallback=="function"?cancelIdleCallback(e):typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}if(Aa){try{document.removeEventListener("visibilitychange",Aa)}catch{}Aa=null}}function Nd(){if(tl){const e=tl;tl=0;try{typeof clearTimeout=="function"&&clearTimeout(e)}catch{}}}function jv(){tl||typeof setTimeout!="function"||(tl=setTimeout(()=>{tl=0,vi&&(vi=!1,zt=3,Yn=null,t0())},Jg))}function Id(){hp=!0,zt=3,Yn=null,vi=!1,Nd(),t0()}function Ao(){vi&&gt.size===0&&Br.size===0&&(vi=!1,Nd(),Xa())}function $v(){Aa||typeof document>"u"||typeof document.addEventListener!="function"||(Aa=()=>{if(!document.hidden){try{document.removeEventListener("visibilitychange",Aa)}catch{}Aa=null,Xa()}},document.addEventListener("visibilitychange",Aa))}function L_(e=!1){if(Vn||Kn||!e&&Q!==0||ut.size>0||St||bt||ye&&!Dr())return!0;if(!Fr)return!1;for(let t=0;t<He;t++){const r=J[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||r.shaderWaitRaf||r.shaderDeferred||r.prewarmInFlight&&!Su(r.extParallel)))return!0}return!1}function oa(e=!1){$c&&!L_(e)&&($c=!1,Xa())}function Qv(e){return!!(L_(!1)||e&&typeof e.timeRemaining=="function"&&e.timeRemaining()<4)}function Jv(){const e=new Float32Array(D*2);e[2]=8,e[3]=8,e[11]=1,e[16]=0,e[17]=0,e[18]=16,e[19]=16;const t=D;e[t+5]=13,e[t+12]=-1,e[t+14]=1;const r=f,n=Ne,a=nr,o=Kt,l=la,s=tr.size>0?Array.from(tr.entries()):null,c=kn,u=kl,d=Ga.size>0?Array.from(Ga):null;try{f=e,nr=new Float32Array(D*2),kn=new Int32Array(2),zd(e,2),Uh([[0,0,10,100],[0,20,100,80]]),nd([[0,0,8,8],[20,0,8,8]],1,null,null),ic({n:1,box:new Float64Array(4),boxed:!1}),Ff(1,16,16,1)}finally{if(f=r,Ne=n,nr=a,Kt=o,la=l,tr.clear(),s)for(let m=0;m<s.length;m++)tr.set(s[m][0],s[m][1]);if(kn=c,kl=u,Ga.clear(),d)for(let m=0;m<d.length;m++)Ga.add(d[m])}}function Xa(){if(!(!Qo||Zi||Aa||zt>=3)){if(e0()){Id();return}typeof requestIdleCallback=="function"?(Ns=!0,Zi=requestIdleCallback(D_)):typeof setTimeout=="function"&&(Ns=!1,Zi=setTimeout(D_,16))}}function D_(e){if(Zi=0,Ns=!1,e0()){Id();return}if(typeof document<"u"&&document.hidden){$v();return}if(Qv(e)){typeof requestIdleCallback=="function"?Xa():$c=!0;return}if(zt===0){if(zt=1,te==="webgl2"&&i&&!i.isContextLost()&&pe&&!Ze&&j&&j.width>0&&j.height>0&&Du())try{Fh()}finally{i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindTexture(i.TEXTURE_2D,null)}Xa();return}if(zt===1){zt=2,Jv(),Yn?Xa():zt=3;return}if(zt===2){const t=Yn;if(!t){zt=3;return}const r=su>=7;if(r){if(gt.size>0||Br.size>0){vi=!0,jv();return}if(ir.size===0){zt=3,Yn=null;return}}let n=0;r&&(Qc=!0);try{n=t(su++)}catch{n=0}finally{r&&(Qc=!1,te==="webgl2"&&i&&!i.isContextLost()&&i.bindTexture(i.TEXTURE_2D,null))}n&&!e0()?Xa():(zt=3,Yn=null)}}v.setIdlePrewarm=e=>{vi=!1,Nd(),t0(),su=0,Yn=typeof e=="function"?e:null,Yn&&!e0()&&zt>=3?zt=2:!Yn&&zt===2&&(zt=3),Yn&&Qo&&Xa()};function Bd(e=!1){return e&&!Jr?!1:z_(ki,()=>Zv(e))}function Zv(e){const t=ki,r=xl,n=vl,a=bl;Q===0&&Be===void 0&&t>0&&cn===null&&(Be=Wx());let o=Q===0&&Be,l=!1;if(o){if(i.isContextLost())return Jt(o),!1;if(!Pu()||typeof requestAnimationFrame!="function")Jt(o),o.fence?.draw&&(sl(o.fence,!0),o.fence=null),o.baseline=!1,o=null;else{if(cl())return Jt(o),bt=rt=!0,!1;if(o.fence){const k=o.fence.sync;if(Lu(o.fence))k&&!o.fence.failed&&(o.overdue=!1);else{if(!e||!o.overdue&&performance.now()-o.started<cf)return Xs();o.overdue=!0,sl(o.fence,!1)}o.fence.draw&&Jt(o),o.fence.failed?(l=!0,o=Be=null):(o.fence.draw&&!o.fence.vertexOnly&&(o.baseline=!0),o.fence=null)}}}vr=1,pl=Vu(),_l=(e||gl)&&hl===Ya,gl=!1,hl=Ya,(!o||!bt||xn!==ta||_i!==oe)&&(Qr++,Ku(t,Qr));const s=$p(t,oe,!!o);if(o&&i.isContextLost())return Jt(o),!1;o?.turn&&!s.includes(o.turn.pend)&&Jt(o);const c=Q===0&&!Qi&&ia!==null;if(t>0&&s.length>0&&!l&&Pu()&&!(i.isContextLost&&i.isContextLost())&&(Q===0?typeof requestAnimationFrame=="function":!!(J[Q]&&!J[Q].closed&&typeof J[Q].win.requestAnimationFrame=="function"))){Qp(s);const F=typeof performance<"u"&&performance.now?performance.now():0;let L=0,N;for(let $=0;$<s.length;$++){const z=s[$],X=o&&o.overdue&&!z.done&&z.fence?.sync;Jp(z)?(L++,X&&!z.fence.failed&&(o.overdue=!1)):N=z}if(o){if(s.some($=>$.fence?.failed))Jt(o),o=Be=null;else{if(N)return Jt(o),o.fence=N.fence,o.started=F,c&&Gl("shaders",-1,s.length),Xs();if(Kx(s,o))return Xs()}if(i.isContextLost())return!1;if(o=Be,o&&s.links)return Xs()}else if(L<s.length){c&&Gl("shaders",Dr()?L:-1,s.length),(!Yt||L>$i)&&(Yt=F||Number.MIN_VALUE,$i=L),Q===0&&cl()&&(Ea=!0);const $=Dr()?Lx:cf;if(!(Yt>0&&F>Yt&&F-Yt>=$))return Xs()}else c&&Dr()&&Gl("shaders",L,s.length);!o&&Q===0&&Be===null&&!l&&Yt>0&&!Ea&&!cl()&&L===s.length&&eh()&&!s.some($=>$.fence?.failed)&&F>Yt&&F-Yt>=Dx&&(Be=th())}zs(),Yt=0,$i=0,Ea=!1,s.links&&ku(s,!1),qx(s),c&&Gl("draw"),Ff(t,j.width/oe,j.height/oe,oe),Sl=!0;let u=br;br=!1;const d=!Wt||rt||Mn||bt;bt=!1,d&&(u=!1);const m=u&&!ft&&!Af();u&&!m&&(!ft||!pe||pe.w!==j.width||pe.h!==j.height||Af())&&(u=!1,rt=!0);const h=!d&&!rt&&Oa,p=Ct.length,_=h?[]:null;if(h){for(let k=0;k<pt;k++){const F=Ge[k];F.active&&F.settleLeft>0&&Ct.push([F.cx-F.hx-4,F.cy-F.hy-4,F.hx*2+8,F.hy*2+8])}for(const k of ee.slots)k.who!==0&&k.settleLeft>0&&Ct.push([k.cx-k.hx-2,k.cy-k.hy-2,k.hx*2+4,k.hy*2+4])}o&&o.baseline&&(o.baseline=!1,o.used=!0,rt=!0);const E=d||rt,x=!!(pe&&pe.w===j.width&&pe.h===j.height&&!i.isContextLost()&&cn===null&&!ea&&it<0),g=!!(E&&o&&o.used&&!i.isContextLost()),w=g||E&&x||m;if((!E||w)&&pv(g),!pe||E&&!w)return Wt=!1,rt=!1,Ct=[],ft=!1,Ye=null,r0(t),Si=!1,n0(t,r,n,a,!1,1,j.width,j.height,oe,!0),Sl=!1,Mn=er,ju(!0,Qr),yf(),Zf();let b=Sh(!E&&ft,_,p),y=null,R=!1;b&&(u||pe.ride)&&(y=Lh(pe.ride,u,b),b=y&&y.parts),pe.ride=null,vo.clear(),oc.clear(),Ml.clear(),Kr=j.width,Hr=j.height,qn=oe,b&&nd(b,t,t>0?kn:null,[Kr,Hr,oe,r,n,a],Ml,_);let T=!1;y&&(R=u&&!(o&&o.used)&&Ch(y,b),R?(i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)):Fh(),T=(R||!!Ze)&&xv(pe.fb,R?null:Ze.fb,b,y),R=R&&T),Ye=R?null:T?Ze.fb:pe.fb;const A=T||!y;if(r0(t),Si=!1,!b||!A)n0(t,r,n,a,!1,1,j.width,j.height,oe,!0),Mn=er;else if(b.length){let k=!1;for(const F of b){for(let L=0;L<4;L++)Z[L]=F[L];n0(t,r,n,a,!0,1,j.width,j.height,oe,!0),k=k||er}Mn=k}if(R)pe.ride=y;else if(T){const k=pe;pe=Ze,Ze=k}return Sl=!1,vo.clear(),oc.clear(),Ml.clear(),ju(!b||!A,Qr),yf(),ft=!Mn,Ye=null,R?(i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.FRAMEBUFFER,null),Zf()):(i.disable(i.SCISSOR_TEST),i.bindFramebuffer(i.READ_FRAMEBUFFER,pe.fb),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.blitFramebuffer(0,0,pe.w,pe.h,0,0,pe.w,pe.h,i.COLOR_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,null),Zf())}function eb(e,t,r,n,a){if(gl=B_(),ob())return gl=!1,Vu(),yf(),Nu(),"quiet";const o=t*D;if(f.length<o+D&&(f=new Float32Array(o*2+D)),typeof e.subarray=="function")f.set(e.subarray(0,o),0);else for(let l=0;l<o;l++)f[l]=e[l];return r_(f,t),f.fill(0,o,o+D),f[o]=-16,f[o+1]=-16,f[o+2]=jt+32,f[o+3]=Dt+32,f[o+8]=r,f[o+9]=n,f[o+10]=a,f[o+11]=1,f[o+16]=-1e9,f[o+17]=-1e9,f[o+18]=1e9,f[o+19]=1e9,ta++,Ut=-1,ki=t,xl=r,vl=n,bl=a,Jr=!0,Bd(!1)?(Nu(),"presented"):"deferred"}function Od(e,t){if(!e||!t)return;const r=document.createElement("canvas");r.width=t.w,r.height=t.h;const n=r.getContext("2d");if(!n)return;const a=n.createImageData(t.w,t.h);a.data.set(t.px),n.putImageData(a,0,0),window.__mbref||(window.__mbref={}),window.__mbref[e]=r.toDataURL("image/png")}function tb(e){if(e){if(et.kind==="webgpu"&&typeof et.readCanvasRgbaAsync=="function"){const t=Ft,r=Q;et.readCanvasRgbaAsync().then(n=>{!n||Ft!==t||V||r!==0&&(!J[r]||J[r].closed)||Od(e,n)}).catch(()=>{});return}Od(e,et.readCanvasRgba())}}function rb(){if(cn===null)return;const e=cn;cn=null,tb(e)}const zl=new Map;let nr=new Float32Array(0),Kt=0,la=0;const P_=8,yr=new Float32Array(20*P_);function Gd(e,t){if(e[t+32]!==0||e[t+20]!==0||e[t+23]!==0||e[t+53]!==0||e[t+55]!==0||e[t+57]!==0||e[t+59]!==0)return-1;switch(Math.trunc(Math.fround(e[t+5]+.5))){case 0:return e[t+21]!==0||e[t+22]!==0?-1:1;case 16:return 1;case 1:case 3:case 10:case 11:return 0;case 2:return Math.abs(e[t+7])*3+2;default:return-1}}function C_(e,t,r){const n=e[t+16],a=e[t+17],o=e[t+18],l=e[t+19];if(o<n||l<a)return!0;const s=e[t],c=e[t+1],u=e[t+2],d=e[t+3],m=s+u,h=c+d;let p=Math.max(Math.min(s,m)-r,n-2),_=Math.max(Math.min(c,h)-r,a-2),E=Math.min(Math.max(s,m)+r,Math.max(n,o)+2),x=Math.min(Math.max(c,h)+r,Math.max(a,l)+2);if(E<p||x<_)return!0;if(e[t+24]>0||e[t+25]>0||e[t+26]>0||e[t+27]>0){const g=e[t+60],w=e[t+61],b=e[t+62],y=e[t+63];if(p=Math.max(p,g-2),_=Math.max(_,w-2),E=Math.min(E,Math.max(g,b)+2),x=Math.min(x,Math.max(w,y)+2),E<p||x<_)return!0}if(e[t+44]>0||e[t+45]>0||e[t+46]>0||e[t+47]>0){const g=e[t+40],w=e[t+41],b=e[t+42],y=e[t+43];if(p=Math.max(p,g-2),_=Math.max(_,w-2),E=Math.min(E,Math.max(g,b)+2),x=Math.min(x,Math.max(w,y)+2),E<p||x<_)return!0}return!1}function nb(e){if(e.heads){e.allCullable=0,e.allUnclipped=0;return}const t=e.a,r=e.masks,n=e.n;let a=1/0,o=1/0,l=-1/0,s=-1/0,c=1;for(let u=0;u<n;u++){const d=u*D,m=Gd(t,d);if(m<0||!Number.isFinite(m)){e.allCullable=0,e.allUnclipped=0;return}const h=t[d],p=t[d+1],_=t[d+2],E=t[d+3],x=t[d+16],g=t[d+17],w=t[d+18],b=t[d+19];if(!Number.isFinite(h)||!Number.isFinite(p)||!Number.isFinite(_)||!Number.isFinite(E)||!Number.isFinite(x)||!Number.isFinite(g)||!Number.isFinite(w)||!Number.isFinite(b)){e.allCullable=0,e.allUnclipped=0;return}const y=h+_,R=p+E,T=Math.min(h,y)-m,A=Math.max(h,y)+m,k=Math.min(p,R)-m,F=Math.max(p,R)+m;if(T<a&&(a=T),A>l&&(l=A),k<o&&(o=k),F>s&&(s=F),c){const L=!(t[d+24]>0||t[d+25]>0||t[d+26]>0||t[d+27]>0)&&!(t[d+44]>0||t[d+45]>0||t[d+46]>0||t[d+47]>0),N=r[u]&15,$=N===15?x<=T&&w>=A&&g<=k&&b>=F:N===0&&x<=-1e5&&w>=1e5&&g<=-1e5&&b>=1e5;(!L||!$)&&(c=0)}}e.minX=a,e.minY=o,e.maxX=l,e.maxY=s,e.allCullable=1,e.allUnclipped=c&&a>=-1e5&&l<=1e5&&o>=-1e5&&s<=1e5?1:0}function ab(e){const t=e.a,r=e.n,n=new Uint32Array(t.buffer,t.byteOffset,r*D);for(let a=0;a<r;a++){const o=a*D;if(Math.round(t[o+5])===8)return 0;const l=Gd(t,o);if(l>=0&&C_(t,o,l))return 0;for(let s=o,c=o+D;s<c;s++){const u=n[s];if(u===2147483648||(u&2147483647)>2139095040)return 0}}return 1}v.groupSet=(e,t,r,n)=>{if(e<=0)return;if(!(n>0)||t.length<n*D||r.length<n){zl.delete(e);return}const a=new Float32Array(n*D),o=new Int32Array(n);a.set(t.length===a.length?t:t.subarray(0,a.length));for(let s=0;s<n;s++)o[s]=r[s];let l=!1;for(let s=0;s<n;s++)if(a[s*D+5]===13){l=!0;break}zl.set(e,{owner:Q,a,masks:o,n,heads:l,allCullable:-1,allUnclipped:0,minX:0,minY:0,maxX:0,maxY:0,copy:-1})};function U_(e,t,r,n,a,o){e[t+16]<r&&(e[t+16]=r),e[t+17]<n&&(e[t+17]=n),e[t+18]>a&&(e[t+18]=a),e[t+19]>o&&(e[t+19]=o)}function N_(e,t,r,n,a,o,l,s,c,u,d){const m=la?-1:Gd(e,t);if(m>=0&&d){const _=e[t],E=e[t+1],x=e[t+2],g=e[t+3];if(s<o||c<l||Math.max(_,_+x)+n+m<o-2||Math.min(_,_+x)+n-m>s+2||Math.max(E,E+g)+a+m<l-2||Math.min(E,E+g)+a-m>c+2)return}const h=Kt*D,p=nr;p.set(e.subarray(t,t+D),h),u&&(p[h]+=n,p[h+1]+=a,r!==0&&(r&15&&(r&1&&(p[h+16]+=n),r&2&&(p[h+17]+=a),r&4&&(p[h+18]+=n),r&8&&(p[h+19]+=a)),r&240&&(r&16&&(p[h+40]+=n),r&32&&(p[h+41]+=a),r&64&&(p[h+42]+=n),r&128&&(p[h+43]+=a)),r&245760&&(r&16384&&(p[h+60]+=n),r&32768&&(p[h+61]+=a),r&65536&&(p[h+62]+=n),r&131072&&(p[h+63]+=a))),m<0&&p[h+5]===17?(p[h+32]+=n,p[h+33]+=a,p[h+34]+=n,p[h+35]+=a,p[h+36]+=n,p[h+37]+=a,p[h+38]+=n,p[h+39]+=a):r&7936&&(r&256&&(p[h+33]+=n,p[h+34]+=a),r&512&&(p[h+52]+=a),r&1024&&(p[h+54]+=a),r&2048&&(p[h+56]+=n),r&4096&&(p[h+58]+=n)),d&&U_(p,h,o,l,s,c)),!(m>=0&&C_(p,h,m))&&(Kt++,la?la--:Math.round(p[h+5])===8&&(la=Math.max(0,Math.trunc(Math.fround(p[h+12]+.5)))))}function I_(e,t,r,n){const a=Math.min(r,Math.max(1,e[t+14]|0)),o=n<P_&&zl.get(e[t+12]|0),l=e[t+13]|0;let s=0;if(o&&o.owner===Q&&(o.heads||l>=0&&l<=o.n-a)){const u=e[t],d=e[t+1],m=e[t+16],h=e[t+17],p=e[t+18],_=e[t+19],E=!!(m||h||p||_);if(!o.heads&&!la){if((!n&&e[t+11]>=1||E)&&(o.allCullable<0&&nb(o),o.allCullable)){if(!n&&e[t+11]>=1)return a;if(E){if(p<m||_<h||o.maxX<=1e8&&o.minX>=-1e8&&o.maxY<=1e8&&o.minY>=-1e8&&u>=-1e8&&u<=1e8&&d>=-1e8&&d<=1e8&&(o.maxX+u<m-2.0001||o.minX+u>p+2.0001||o.maxY+d<h-2.0001||o.minY+d>_+2.0001))return a;if(o.allUnclipped&&o.minX+u>=m&&o.maxX+u<=p&&o.minY+d>=h&&o.maxY+d<=_&&o.minX+u>=-1e5&&o.maxX+u<=1e5&&o.minY+d>=-1e5&&o.maxY+d<=1e5){const w=Kt*D,b=nr,y=o.masks;b.set(l===0&&a===o.n?o.a:o.a.subarray(l*D,(l+a)*D),w);for(let R=0;R<a;R++){const T=w+R*D,A=y[l+R];b[T]+=u,b[T+1]+=d,A!==0&&(A&15&&(b[T+16]+=u,b[T+17]+=d,b[T+18]+=u,b[T+19]+=d),A&240&&(A&16&&(b[T+40]+=u),A&32&&(b[T+41]+=d),A&64&&(b[T+42]+=u),A&128&&(b[T+43]+=d)),A&245760&&(A&16384&&(b[T+60]+=u),A&32768&&(b[T+61]+=d),A&65536&&(b[T+62]+=u),A&131072&&(b[T+63]+=d)),A&7936&&(A&256&&(b[T+33]+=u,b[T+34]+=d),A&512&&(b[T+52]+=d),A&1024&&(b[T+54]+=d),A&2048&&(b[T+56]+=u),A&4096&&(b[T+58]+=u))),b[T+16]<m&&(b[T+16]=m),b[T+17]<h&&(b[T+17]=h),b[T+18]>p&&(b[T+18]=p),b[T+19]>_&&(b[T+19]=_)}return Kt+=a,a}}}if(!E&&u===0&&d===0&&(o.copy<0&&(o.copy=ab(o)),o.copy))return nr.set(l===0&&a===o.n?o.a:o.a.subarray(l*D,(l+a)*D),Kt*D),Kt+=a,a}const x=o.a,g=o.masks;for(let w=o.heads?0:l;w<o.n&&s<a;w++){const b=w*D;if(x[b+5]!==13){N_(x,b,g[w],u,d,m,h,p,_,!0,E),s++;continue}const y=n*20;yr.set(x.subarray(b,b+20),y),yr[y]+=u,yr[y+1]+=d,yr[y+15]+=e[t+15],E&&(yr[y+16]||yr[y+17]||yr[y+18]||yr[y+19]?U_(yr,y,m,h,p,_):(yr[y+16]=m,yr[y+17]=h,yr[y+18]=p,yr[y+19]=_)),s+=I_(yr,y,a-s,n+1)}}const c=Math.min(a-s,la);return c&&(nr.fill(0,Kt*D,(Kt+c)*D),Kt+=c,la-=c),a}function ib(e,t){const r=nr,n=1-t;let a=0;for(let o=e;o<Kt;o++){const l=o*D,s=r[l+5];if(s===14){a++;continue}s===15&&(a=Math.max(0,a-1)),!a&&(r[l+11]*=n,s===0||s===16?r[l+15]*=n:(s===1&&r[l+4]>.5||s===11&&r[l+23]===0&&(r[l+21]||r[l+22]))&&(r[l+39]*=n))}}function zd(e,t){let r=0;for(;r<t&&e[r*D+5]!==13;)r++;if(r>=t)return!1;nr.length<t*D&&(nr=new Float32Array(2*t*D)),Kt=la=0;for(let n=0;n<t;){const a=n*D;if(e[a+5]!==13)N_(e,a,0,0,0,0,0,0,0,!1,!1),n++;else{const o=Kt;n+=I_(e,a,t-n,0),e[a+11]&&ib(o,e[a+11])}}return!0}v.present=(e,t,r,n,a)=>{!(Wt&&et.canPresentQuiet?.())&&zd(e,t)&&(e=nr,t=Kt);const o=et.present(e,t,r,n,a);return o==="deferred"&&Q===0&&(J0=!0),cn!==null&&o==="presented"&&rb(),o};function B_(){return Wt&&!rt&&!br&&Ct.length===0&&!Mn&&!!pe&&ft&&pe.w===j.width&&pe.h===j.height}function O_(){return B_()&&!Oa&&!a0()&&it<0&&!ea&&cn===null}function ob(){return O_()?(Wt=!1,!0):!1}let Ut=-1;function r0(e){if(Ut===e)return;const t=e+1;let r=Math.max(1,Math.ceil(t/64));if(r>La&&(console.warn("invar: instances past "+La*64+" not drawn: "+t),r=La),!mn||r>Vo){let l=Vo||16;for(;l<r;)l*=2;l>La&&(l=r),mn&&i.deleteTexture(mn),mn=uh(Zm,l),Vo=l}i.activeTexture(i.TEXTURE6),i.bindTexture(i.TEXTURE_2D,mn);const n=Math.min(t,r*64),a=n>>6,o=n&63;a>0&&i.texSubImage2D(i.TEXTURE_2D,0,0,0,Zm,a,i.RGBA,i.FLOAT,f,0),o>0&&i.texSubImage2D(i.TEXTURE_2D,0,0,a,o*16,1,i.RGBA,i.FLOAT,f,a*64*D),i.activeTexture(i.TEXTURE0),Ut=e}function G_(e,t){let r=0,n=0,a=0;for(let o=e;o<t;){if(Math.round(f[o*D+5])===8){o+=1+ed(o,t);continue}const l=f[o*D+20]|0;let s=o+1;if(l<0){for(;s<t&&(f[s*D+20]|0)===l;)s++;if(l!==a){a=l;const c=Ne&&!kl&&Ml.get(o),u=c&&c.end===s?c.m:go(o,s,t);u&&(!Ne||!ld(u,0))&&(u.w>r&&(r=u.w),u.h>n&&(n=u.h))}}o=s}(r>Sa||n>Fa)&&(Th(r,n),ra())}function n0(e,t,r,n,a,o=1,l=j.width,s=j.height,c=oe,u=!1){const d=xf;xf=!!u&&o<.999;try{tr.clear();const m=e*D;Lf=v.env("INVAR_STRIPS")!=="0",sc=v.env("INVAR_FAST_RECT")!=="0",er=!1,Ne=a;const h=Ye,p=Ne,_=Z[0],E=Z[1],x=Z[2],g=Z[3];Kr=l,Hr=s,qn=c,i.bindFramebuffer(i.FRAMEBUFFER,Ye),i.viewport(0,0,l,s),a?(i.enable(i.SCISSOR_TEST),i.scissor(Z[0],Z[1],Z[2],Z[3])):i.disable(i.SCISSOR_TEST);let w=0;if(e&&o===1&&sc&&l<=4096&&s<=4096&&Number.isInteger(c)&&c>=1&&c<=4&&f[0]===0&&f[1]===0&&f[2]*c===l&&f[3]*c===s&&f[11]===1&&(f[8]===0||f[8]===1)&&(f[9]===0||f[9]===1)&&(f[10]===0||f[10]===1)&&cd(0,l/c,s/c,f[8],f[9],f[10]))for(i.clearColor(f[8],f[9],f[10],1),w=1;w<e&&cc(w);){const O=w*D;if(f[O+8]!==f[8]||f[O+9]!==f[9]||f[O+10]!==f[10]||f[O+11]!==1)break;w++}else i.clearColor(t,r,n,o);if(i.clear(i.COLOR_BUFFER_BIT),e===0){a&&(i.disable(i.SCISSOR_TEST),Ne=!1);return}const b=$p(e,c),y=io(16,ci,b),R=io(1,K0,b);ot=null,Mt.fill(0),lt.fill(0),$s.fill(0),Qs=0,jn=0,Zr=0,Hu(),i.bindVertexArray(ba),Ut!==e&&r0(e),ra();let T=e;for(;T>0&&Math.round(f[(T-1)*D+5])===12;)T--;Sl||Ff(e,l/c,s/c,c);const A=e>0?kn:null,k=new Map;kf.clear();let F=0,L=!1,N=!1,$=-1;if(!w&&o>=1&&c>0){const O=l/c,K=s/c;for(;w<T&&cd(w,O,K,t,r,n);)w++}const z=[];let X=0;const G=ul,W=2/(c>0?c:1),q=a?[Z[0]/c-W,(s-(Z[1]+Z[3]))/c-W,(Z[0]+Z[2])/c+W,(s-Z[1])/c+W]:null;let H=null;for(;w<e;){const O=f[w*D+20]|0,K=Math.round(f[w*D+5]);if(K===12){w++;continue}if(td(K)&&(F=0),K===14){if(z.length>=_f){X++,w++;continue}const S=w*D,I=Math.abs(f[S+7]),Y=I<=0&&f[S+6]>.5;if(Y&&w+1<e&&Math.round(f[S+D+5])===15){i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Te),w+=2;continue}const[le,he,ie,be]=Mf(f,S,I,c,l,s),Ue=ie-le,ke=be-he,$e=s-(he+ke);if(Ue<=0||ke<=0||!Y&&I<=0){z.push({px0:le,py0:he,pb0:$e,w:Ue,h:ke,sigma:Y?-1:I,active:!1}),w++;continue}if(a&&z.length===0&&(ie+2<=Z[0]||le>=Z[0]+Z[2]+2||$e+ke+2<=Z[1]||$e>=Z[1]+Z[3]+2)){const fr=sh(w,e,!0);if(fr>=0){!Y&&(!Se||Ue>Tn||ke>Rn)&&(i.activeTexture(i.TEXTURE2),gf(Ue,ke),ra()),w=fr+1;continue}}const De=z.length,cr={px0:le,py0:he,pb0:$e,w:Ue,h:ke,sigma:Y?-1:I,active:!0};if(!De&&!Y&&I>0&&Number.isFinite(I)&&Ue>0&&ke>0){const fr=sh(w,e);if(cr.bits=ch(w,fr),cr.bits&&jx(cr,l,s,c)){cr.cachedLevel=xr.k,z.push(cr),w=fr;continue}}const ga=De===0&&!Y&&le===0&&$e===0&&Yx(w,e);let Gr=De===0&&!Y&&le===0&&$e>0&&!!cr.bits&&!Ai&&!Ti&&!Ri&&!oo&&!lo&&f[S+5]===14;if(Gr){const fr=w+1+cr.bits.length/D;Gr=f[fr*D+5]===15;for(let zr=w+1;Gr&&zr<fr;zr++){const yt=zr*D;Gr=f[yt+5]===0&&f[yt+6]===0&&f[yt+21]===0&&f[yt+22]===0&&!(A&&A[zr])&&f[yt+53]===0&&f[yt+55]===0&&f[yt+57]===0&&f[yt+59]===0}}const In=ga||Gr;if(In?gf(Ue,ke):Qx(De,l,s),De===0&&w+1<e&&f[S+5]===14&&f[S+D+5]===15&&f[S+7]>0&&Number.isFinite(I)&&lh(S)&&lh(S+D)){gf(Ue,ke),ra(),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Te),w+=2;continue}!N&&$>=0&&(G_($,e),N=!0),cr.direct=In,z.push(cr),In&&(xr=null),Ye=In?Se[0].fb:gr[De],Ne=!0,Z[0]=le,Z[1]=$e,Z[2]=Ue,Z[3]=ke,i.bindFramebuffer(i.FRAMEBUFFER,Ye),i.disable(i.SCISSOR_TEST),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),ra(),w++;continue}if(K===15){if(X>0){X--,w++;continue}if(z.length===0){w++;continue}const S=z.pop();if(!S.active){w++;continue}const I=z.length,Y=S.sigma<0;let le=S.cachedLevel??0;if(!Y&&S.cachedLevel===void 0){xr=null,S.direct||gf(S.w,S.h);const ie=ll(S.sigma*c,3,!1);le=ie.k;const be=ie.sg,Ue=[S.w,0,0,0],ke=[S.h,0,0,0];for(let De=1;De<=3;De++)Ue[De]=Ue[De-1]+1>>1,ke[De]=ke[De-1]+1>>1;i.disable(i.BLEND),i.disable(i.SCISSOR_TEST),S.direct||(i.bindFramebuffer(i.FRAMEBUFFER,Se[0].fb),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.bindFramebuffer(i.READ_FRAMEBUFFER,gr[I]),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se[0].fb),i.blitFramebuffer(S.px0,S.pb0,S.px0+S.w,S.pb0+S.h,0,0,S.w,S.h,i.COLOR_BUFFER_BIT,i.NEAREST));let $e=!0;for(let De=1;De<=le&&$e;De++)$e=qe(Se[De-1],Ue[De-1],ke[De-1],Se[De],Ue[De],ke[De],1,0,0,0,!0);if($e&&be>.3){const De=$x(le);$e=qe(Se[le],Ue[le],ke[le],De,Ue[le],ke[le],2,be,1,0,!0)&&qe(De,Ue[le],ke[le],Se[le],Ue[le],ke[le],2,be,0,1,!0)}$e?S.bits&&Se[le]?.t&&!Ef()&&(xr={...S,tw:l,th:s,sc:c,blPyW:Tn,blPyH:Rn,k:le,gamutP3:Ke?1:0,bits:S.bits.slice()}):le=0}let he=z.length-1;for(;he>=0&&!z[he].active;)he--;if(he>=0){const ie=z[he];Ye=gr[he],Ne=!0,Z[0]=ie.px0,Z[1]=ie.pb0,Z[2]=ie.w,Z[3]=ie.h}else Ye=h,Ne=p,Z[0]=_,Z[1]=E,Z[2]=x,Z[3]=g;if(ra(),Ve.set(f.subarray(w*D,(w+1)*D)),Ve[0]=S.px0/c,Ve[1]=S.py0/c,Ve[2]=S.w/c,Ve[3]=S.h/c,Ve[4]=0,Ve[5]=4,Ve[6]=0,Ve[7]=0,Ve[8]=1,Ve[9]=1,Ve[10]=1,Y)Ve[12]=S.px0/l,Ve[13]=(S.pb0+S.h)/s,Ve[14]=S.w/l,Ve[15]=-S.h/s;else{const ie=1<<le,be=Se[le].w,Ue=Se[le].h;Ve[12]=0,Ve[13]=S.h/(ie*Ue),Ve[14]=S.w/(ie*be),Ve[15]=-S.h/(ie*Ue)}Ve[20]=Ve[21]=Ve[22]=Ve[23]=0,Ve.fill(0,32,40),fl(4),Fm(Ke?1:0),Iu(1),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Y?Yr[I]:Se[le].t),ph(Ve),i.drawArraysInstanced(i.TRIANGLES,0,6,1),i.bindTexture(i.TEXTURE_2D,mn||Te),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Te),w++;continue}if(K===8){let S=Math.round(f[w*D+12]);S<0&&(S=0),w+1+S>e&&(S=e-w-1);const I=w*D;if(S<=0||f[I+11]<=.001||f[I+2]<=0||f[I+3]<=0){w+=1+S;continue}Si=!0;const Y=Wn(),le=Math.max(f[I+7],0),he=Math.max(f[I+14],0),ie=le*3+he+4;let be=f[I],Ue=f[I+1],ke=f[I]+f[I+2],$e=f[I+1]+f[I+3],De=1e9,cr=1e9,ga=-1e9,Gr=-1e9,In=!1,fr=!1;for(let Qe=w+1;Qe<w+1+S;Qe++){const we=Qe*D,Wo=Math.round(f[we+5]);if(Wo===12||f[we+2]<=0||f[we+3]<=0)continue;Wo!==17&&f[we+32]!==0&&(In=!0);const li=Wo===0&&f[we+23]<-.5&&f[we+21]===0&&f[we+22]===0,Yi=Wo===2?Math.abs(f[we+7])*3+(f[we+20]<=-2.5?14:2):li?f[we+23]<=-2.5?14:9:1,Xo=f[we]-Yi,ji=f[we+1]-Yi,tt=f[we]+f[we+2]+Yi,z0=f[we+1]+f[we+3]+Yi;Xo<be&&(be=Xo),ji<Ue&&(Ue=ji),tt>ke&&(ke=tt),z0>$e&&($e=z0),Xo<De&&(De=Xo),ji<cr&&(cr=ji),tt>ga&&(ga=tt),z0>Gr&&(Gr=z0),fr=!0}if(!fr){w+=1+S;continue}let zr=f[I]-ie,yt=f[I+1]-ie,Bn=f[I]+f[I+2]+ie,Dc=f[I+1]+f[I+3]+ie;if(!In&&f[I+32]===0){const Qe=le*3+2;if(zr=Math.max(zr,De-Qe),yt=Math.max(yt,cr-Qe),Bn=Math.min(Bn,ga+Qe),Dc=Math.min(Dc,Gr+Qe),Bn<=zr||Dc<=yt){w+=1+S;continue}}else zr=be-ie,yt=Ue-ie,Bn=ke+ie,Dc=$e+ie;const Hm=Math.floor(zr*Y)/Y,Vm=Math.floor(yt*Y)/Y,ii=Math.min(Math.max(1,Math.ceil((Bn-Hm)*Y)),Math.max(vn(),2048)),On=Math.min(Math.max(1,Math.ceil((Dc-Vm)*Y)),Math.max(bn(),2048));if(q&&!z.length&&!xo(H||(H=ic(Al(e))),w,q)){for(let Qe=w+1;Qe<=w+S;Qe++){const we=f[Qe*D+20]|0;we>0&&we<=Er&&!je.get(we)?.tex&&(er=!0)}(!dt||ii>yn||On>En)&&(i.activeTexture(i.TEXTURE2),Rh(ii,On),ra()),w+=1+S;continue}Rh(ii,On);const ww=ot;i.bindFramebuffer(i.FRAMEBUFFER,dt[0].fb),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,Te),i.viewport(0,0,ii,On),i.enable(i.SCISSOR_TEST),i.scissor(0,0,ii,On),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.disable(i.SCISSOR_TEST),i.enable(i.BLEND),oo=Hm,lo=Vm,Ti=ii/Y,Ri=On/Y,Ai=On,Tt++;let oi=w+1,Dg=w+1+S;for(;oi<Dg;){const Qe=f[oi*D+20]|0,we=Math.round(f[oi*D+5]);if(we===5||we===6||we===8||we===9||we===12||we===14||we===15||Qe<0){oi++;continue}const Wo=no(we);let li=oi+1;for(;li<Dg&&(f[li*D+20]|0)===Qe;){const tt=Math.round(f[li*D+5]);if(tt===5||tt===6||tt===8||tt===9||tt===12||tt===14||tt===15||(Wo?tt!==we:no(tt)))break;li++}let Yi=Te,Xo=1,ji=null;if(Qe>Er){const tt=wo(Qe);if(!tt||!tt.tex){oi=li;continue}Yi=tt.tex,ji=tt}else if(Qe>0){const tt=je.get(Qe);tt&&tt.tex?(Yi=tt.tex,Xo=tt.mips||1,ji=tt):er=!0}i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,Yi),fl(Wo?we:qr),Fm(Z1(Qe,ji)),Iu(Xo),aa(oi,li-oi),oi=li}const zo=[ii,ii+1>>1,(ii+1>>1)+1>>1],qo=[On,On+1>>1,(On+1>>1)+1>>1],Pg=le*Y;let{k:Et,sg:Ym}=ll(Pg,2,!0);if(Pg>.25){i.disable(i.BLEND),ec();let Qe=!0;for(let we=1;we<=Et&&Qe;we++)Qe=qe(dt[we-1],zo[we-1],qo[we-1],dt[we],zo[we],qo[we],1,0,0,0);Qe&&Ym>.3&&(Qe=qe(dt[Et],zo[Et],qo[Et],dt[3],zo[Et],qo[Et],2,Ym,1,0)&&qe(dt[3],zo[Et],qo[Et],dt[Et],zo[Et],qo[Et],2,Ym,0,1)),Qe||(Et=0)}else Et=0;oo=0,lo=0,Ti=0,Ri=0,Ai=0,ot=dt[Et].t;const B0=dt[Et].w,O0=dt[Et].h,G0=1<<Et;Mt[0]=Y/G0/B0,Mt[1]=-Y/G0/O0,Mt[2]=-(Hm*Y)/G0/B0,Mt[3]=(On+Vm*Y)/G0/O0,lt[0]=.5/B0,lt[1]=.5/O0,lt[2]=(zo[Et]-.5)/B0,lt[3]=(qo[Et]-.5)/O0,ra(),fl(8),aa(w,1),ot=ww,i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ot||Te),w+=1+S;continue}const re=K===9,ue=O>=0&&K!==6&&no(K),ce=O===0&&K===0&&cc(w)&&Xp(),se=O===0&&!ce,Ee=se?Mu(K,w*D):K;let _e=Ee;se&&(Ee===16||Ee===1)&&Ws(w*D,c)&&(_e=Ee===16?y:R);const de=A&&O>=0?A[w]:0;let fe=w+1;for(;fe<e&&(f[fe*D+20]|0)===O;){const S=Math.round(f[fe*D+5]);if(S===8||S===14||S===15||S===9!==re||(O<0||ue?S!==K:!re&&no(S))||O===0&&K===0&&cc(fe)!==ce||se&&(K===0||K===11)&&Mu(K,fe*D)!==Ee||O>=0&&(A?A[fe]:0)!==de)break;_e!==Ee&&!Ws(fe*D,c)&&(_e=Ee),fe++}if(O<0){const S=O!==F;Si=!0,$<0&&($=w);const I=S&&a&&!z.length&&Ml.get(w);if(I&&I.end===fe&&!Ga.has(O)&&ld(I.m,2)){F=O,L=!1,w=fe;continue}if(N||(N=!0,G_($,e)),O!==F&&(L=kv(w,fe,e,T,t,r,n,G,A),F=O,L&&z.length===0&&Sf>=0&&Ga.has(O)&&(kf.add(Sf),k.set(O,{bt:ot,map:Float32Array.from(Mt),uvc:Float32Array.from(lt)}))),L){z.length===0&&yh(w,fe,$s,Qr,S);const Y=K===6&&f[w*D+23]>0,le=(he,ie,be)=>{if(be&&_r&&_r.u.u_through){const Ue=jn,ke=_r.u.u_through;for(let $e=0;$e<ie;$e++){const De=he+$e;jn=2,i.uniform1f(ke,2),i.blendFunc(i.ZERO,i.ONE_MINUS_SRC_ALPHA),aa(De,1),jn=Ue,i.uniform1f(ke,Ue),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA),aa(De,1)}return}aa(he,ie)};if(K===6&&!Y){let he=w;for(;he<fe;){const ie=sf(he*D);let be=he+1;for(;be<fe&&sf(be*D)===ie;)be++;fl(io(ie,Ko[ie],b)),le(he,be-he,jn>.5),he=be}}else{const he=K===6?6:no(K)?K:qr;fl(he),le(w,Y?1:fe-w,K===6&&jn>.5)}}w=fe;continue}const me=fe;if(ce){for(;w<fe&&f[w*D+11]===0;)w++;if(w===fe)continue;for(;f[(fe-1)*D+11]===0;)fe--}if(Ne&&q&&z.length===0&&!re&&K!==17&&(O===0||O>Er||je.get(O)?.tex)){const S=H||(H=ic(Al(e)));let I=!1;for(let Y=w;Y<fe;Y++)if(xo(S,Y,q)){I=!0;break}if(!I){w=me;continue}}let xt=!1,Ie=null,nt=null,sr=null;if(de<0){const S=k.get(de);S&&(Ie=ot,nt=Float32Array.from(Mt),sr=Float32Array.from(lt),ot=S.bt,Mt.set(S.map),lt.set(S.uvc),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ot||Te),Tt++,xt=!0)}const M=()=>{xt&&(ot=Ie,Mt.set(nt),lt.set(sr),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,ot||Te),Tt++)};ce?(st=xa,Zt(xa),i.uniform2f(ys,l/c,s/c),i.uniform1f(Es,c),i.uniform1f(Ts,s-pf()),i.uniform1i(Rs,ah())):(se&&ue&&(_e=io(_e,Ko[_e],b)),fl(ue?_e:qr));const C=re?null:wo(O),ne=Q===0||O>ql&&O<=Xe,P=!C||!C.tex?null:ne?C.tex:dw(J[Q],O,C);if(!re&&O>Er&&!P){O>Xe&&(er=!0),M(),w=me;continue}if(!re&&O>0&&O<=Er&&!P&&(er=!0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,P||Te),!ce){let S;if(!re&&!ne&&O>0&&O<=ql){const I=J[Q]&&J[Q].texs?J[Q].texs.get(O):null;I&&I.gamutP3!==void 0&&(S=I.gamutP3)}Fm(re?Ke?1:0:Z1(O,C,S)),Iu(P&&O>0&&O<=Er&&C&&C.mips?C.mips:1)}re?(i.enable(i.BLEND),i.blendFunc(i.ZERO,i.ONE_MINUS_SRC_ALPHA),aa(w,fe-w),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA)):O===0?Cv(w,fe,e):aa(w,fe-w),M(),w=me}kf.clear(),z.length>0&&(Ye=h,Ne=p,Z[0]=_,Z[1]=E,Z[2]=x,Z[3]=g,i.bindFramebuffer(i.FRAMEBUFFER,Ye)),(a||z.length>0)&&i.disable(i.SCISSOR_TEST),Ne=!1}finally{xf=d}}const xe=new Map,ql=8388608,Mo=e=>e.kind===1||e.kind===6;function Wl(e){e.inPicture&&!V&&Me(e.wid,()=>{Ut=xn=-1,rt=!0}),e.tex&&e.context.deleteTexture(e.tex),e.wgpuTex&&Fc(e.wgpuTex),e.tex=e.context=e.wgpuTex=e.wgpuView=null,e.videoRect=null,e.inPicture=e.videoValid=!1}function vc(e){e.videoDenied||(e.videoDirty=!0,e.videoRect&&!V&&!e.doc.hidden&&Me(e.wid,()=>Yu(e.wid)))}function a0(){for(const e of xe.values())if(e.wid===Q&&e.videoRect&&e.videoDirty&&!e.doc.hidden)return!0;return!1}function lb(e){const t=e.el,r=t.videoWidth,n=t.videoHeight;if(t.readyState<2||!r||!n||t.error||e.doc.hidden||e.videoDenied)return!1;const a=ct();if((a?e.wgpuView:e.tex&&e.context===i&&e.glGen===Xr)&&!e.videoDirty)return e.videoValid;try{if(a){if(!bg(e,t))return!1}else{if(!i||i.isContextLost()||r>La||n>La||(i.activeTexture(i.TEXTURE1),(!e.tex||e.context!==i||e.glGen!==Xr)&&(e.tex&&e.context.deleteTexture(e.tex),e.context=i,e.glGen=Xr,e.tex=Gm(),!e.tex)))return!1;i.bindTexture(i.TEXTURE_2D,e.tex),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,t),e.gamutP3=i.unpackColorSpace==="display-p3"?1:0}}catch(o){return o?.name==="SecurityError"&&(e.videoDenied=!0),!1}return Ya++,!0}function z_(e,t){if(!xe.size)return t();Kr=j.width,Hr=j.height,qn=oe;const r=Al(e),n=[],a=f;for(const o of xe.values())Mo(o)&&o.wid===Q&&(o.sampled=!1);for(let o=0;o<r.holesN;o++){const l=r.holes[o],s=l*D,c=xe.get(a[s+20]-ql);if(!c||!Mo(c)||c.wid!==Q||c.clip.style.display==="none")continue;const u=Math.max(0,a[s],a[s+16]),d=Math.max(0,a[s+1],a[s+17]),m=Math.min(Kr/oe,a[s]+a[s+2],a[s+18]),h=Math.min(Hr/oe,a[s+1]+a[s+3],a[s+19]);if(!(m<=u||h<=d))for(const[p,_]of r.tidAt){if(_[0]<=l||r.kind[_[0]]!==5&&r.kind[_[0]]!==6)continue;const E=Gh(r,p,e,oe,null);if(!E||m<=E[0]||u>=E[2]||h<=E[1]||d>=E[3])continue;const x=c.videoRect,g=!!c.inPicture;c.sampled=!0,c.videoRect=[u,d,m-u,h-d],c.inPicture=c.videoValid=lb(c),g!==c.inPicture&&(Ut=xn=-1,c.inPicture||Ya++),Wt&&!rt&&(g!==c.inPicture||c.inPicture&&c.videoDirty)&&(Ct.push(c.videoRect),x&&br&&Ct.push(x)),c.videoDirty=c.doc.hidden,c.inPicture&&n.push(l);break}}for(const o of xe.values())if(!(o.wid!==Q||!o.videoRect||o.sampled)){if(o.inPicture&&(Ut=xn=-1,Ya++),o.inPicture&&Wt&&!rt){const[l,s,c,u]=o.videoRect;Ct.push(o.videoRect),br&&Ct.push([l+ho/oe,s+_o/oe,c,u])}o.videoRect=null,o.inPicture=!1}if(!n.length)return t();for(const o of n)r.kind[o]=a[o*D+5]=4;try{return t()}finally{for(const o of n)a[o*D+5]=9,r.f32===a&&(r.kind[o]=9)}}function q_(e,t,r){t.frameGen=0,t.frameGoing=!1,t.frameRequest=null,t.frameRaf=null,t.frameStamp=null;const n=(o,l)=>{if(o!==t.frameGen)return;if(t.frameRequest=null,t.frameRaf=null,V||!xe.has(e)){t.frameGoing=!1;return}const s=l?l.presentedFrames:r.getVideoPlaybackQuality?.().totalVideoFrames??r.currentTime;s!==t.frameStamp&&(t.frameStamp=s,vc(t),fb(e,t)),Nt(e),!V&&!r.paused&&!r.ended&&xe.has(e)?a():t.frameGoing=!1},a=()=>{if(V){t.frameGoing=!1;return}const o=t.frameGen;r.videoWidth&&r.requestVideoFrameCallback?t.frameRequest=r.requestVideoFrameCallback((l,s)=>n(o,s)):t.frameRaf=requestAnimationFrame(()=>n(o))};r.addEventListener("playing",()=>{!V&&!t.frameGoing&&(t.frameGoing=!0,a())})}function W_(e){e.frameRequest!=null&&e.el.cancelVideoFrameCallback?.(e.frameRequest),e.frameRaf!=null&&cancelAnimationFrame(e.frameRaf),e.frameRequest=e.frameRaf=e.frameStamp=null,e.frameGoing=!1,e.frameGen++}const sb=-5,bc=-6;function X_(e){let t=[];try{t=e&&typeof e.getTracks=="function"?e.getTracks():[]}catch{t=[]}for(const r of t)try{r.stop()}catch{}}function cb(e){const t=e&&e.name;return t==="NotAllowedError"||t==="PermissionDeniedError"||t==="SecurityError"?sb:bc}const Xl=(e,t,r)=>!V&&xe.get(e)===t&&t.camGen===r;function i0(e){const t=e.stream;e.stream=null,e.lumaAsk=e.luma=null,X_(t),W_(e);try{e.el.pause?.()}catch{}e.el.srcObject=null,Wl(e)}function K_(e){e.el.style.transform=e.mirrored?"scaleX(-1)":"",e.placed&&Me(e.wid||0,()=>v.viewPlace(e.id,...e.placed))}function wc(e,t,r){i0(t),t.state=r,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,Ha(e,t,-1),Nt(e)}function fb(e,t){const r=t.lumaAsk,n=t.el;if(!r||!t.stream||!Xl(e,t,r.gen)||!(n.readyState>=2))return;const a=n.videoWidth|0,o=n.videoHeight|0;if(a<=0||o<=0)return;const l=r.max>0?Math.min(1,r.max/Math.max(a,o)):1,s=Math.max(1,Math.round(a*l)),c=Math.max(1,Math.round(o*l));try{const u=t.lumaCanvas||(t.lumaCanvas=document.createElement("canvas"));u.width!==s&&(u.width=s),u.height!==c&&(u.height=c);const d=u.getContext("2d",{willReadFrequently:!0});if(!d)return;d.drawImage(n,0,0,s,c);const m=d.getImageData(0,0,s,c).data,h=new Uint8Array(s*c);for(let p=0,_=0;p<h.length;p++,_+=4)h[p]=77*m[_]+150*m[_+1]+29*m[_+2]>>8;t.luma={data:h,w:s,h:c}}catch{return}t.lumaAsk=null,v.requestFrame()}function H_(e,t){const r=++t.camGen;i0(t),t.state=0,t.info[3]=t.info[4]=t.info[6]=t.info[7]=0,t.mirrored=t.front,K_(t),Nt(e);const n=Xn.navigator||(typeof navigator<"u"?navigator:null),a=n?n.mediaDevices:null;if(Xn.isSecureContext===!1||!a||typeof a.getUserMedia!="function"){wc(e,t,bc);return}const o=l=>{try{return Promise.resolve(a.getUserMedia(l))}catch(s){return Promise.reject(s)}};o({video:{facingMode:t.front?"user":"environment"},audio:!1}).catch(l=>{if(Xl(e,t,r)&&l&&(l.name==="OverconstrainedError"||l.name==="ConstraintNotSatisfiedError"))return o({video:!0,audio:!1});throw l}).then(l=>{if(!Xl(e,t,r)){X_(l);return}t.stream=l;try{for(const d of l.getTracks())d.addEventListener?.("ended",()=>{Xl(e,t,r)&&t.stream===l&&wc(e,t,bc)})}catch{}let s;try{s=l.getVideoTracks?.()[0]?.getSettings?.()?.facingMode}catch{s=void 0}t.mirrored=s==="user"?!0:s==="environment"?!1:t.front,t.info[7]=t.mirrored?1:-1,K_(t),t.el.srcObject=l;const c=()=>{Xl(e,t,r)&&t.stream===l&&wc(e,t,bc)};let u;try{u=t.el.play?.()}catch{c();return}u&&typeof u.catch=="function"&&u.catch(c),Nt(e)},l=>{Xl(e,t,r)&&wc(e,t,cb(l))})}let V_=0,ub=0,sa=null;function qd(){if(!sa){sa=Ce.createElement("div"),sa.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:0",Ce.body.insertBefore(sa,Ce.body.firstChild);const e=j||Ce.getElementById("c");e&&e.style&&(e.style.zIndex="1")}return sa}const db=e=>e.info||(e.info=[-1,0,0,0,0,0,0,0]),mb='<script>window.invarHost={post:function(t){parent.postMessage({invarSaid:String(t)},"*")}};addEventListener("message",function(e){if(e.source===parent&&e.data&&typeof e.data.invarScript==="string")(0,eval)(e.data.invarScript)});<\/script>',Wd=e=>{if(!(!e.there||!e.el.contentWindow)){for(const t of e.scripts)e.el.contentWindow.postMessage({invarScript:t},"*");e.scripts=[]}},Y_=e=>{if(!(!e.data||typeof e.data.invarSaid!="string"))for(const t of xe.values())t.kind!==2||e.source!==t.el.contentWindow||(t.said.push(JSON.stringify({said:e.data.invarSaid})),t.there=!0,Wd(t),v.requestFrame())};window.addEventListener("message",Y_);const o0=e=>`${v.siteName||"mbui"}-preview-${e}`,pb=e=>e.startsWith(o0("")),Xd=(e,t)=>{e.said.push(JSON.stringify(t)),v.requestFrame()},l0=(e,t)=>{e.bridged!==!1&&Xd(e,{said:JSON.stringify(t)})},hb=e=>{let t="";for(let r=0;r<e.length;r+=8192)t+=String.fromCharCode.apply(null,e.subarray(r,r+8192));return btoa(t)},_b=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0)),gb=(e,t)=>{t.type==="cancel"?(e.bodies.delete(t.id),Xd(e,{gone:t.id})):t.type==="socket"?l0(e,{p:"open",sid:t.sid,path:t.path,protocols:[].concat(t.protocols??[]).join(", ")}):t.type==="socket-send"?t.close?l0(e,{p:"close",sid:t.sid,code:t.close[0],reason:t.close[1]||""}):typeof t.text=="string"?l0(e,{p:"send",sid:t.sid,text:t.text}):t.binary&&l0(e,{p:"sendBinary",sid:t.sid,b64:hb(new Uint8Array(t.binary))}):typeof t.id=="number"&&(t.body&&e.bodies.set(t.id,t.body),Xd(e,{req:t.id,method:t.method,path:t.path,headers:t.headers||[],page:!1}))},ko=(e,t,r)=>{e.port&&e.port.postMessage(t,r||[])},s0=(e,t,r)=>{e.el.contentWindow&&e.el.contentWindow.postMessage({type:o0("nav"),action:t,path:r},e.origin)},j_=e=>{if(!(typeof e.data?.type!="string"||!pb(e.data.type)))for(const t of xe.values()){if(t.kind!==3||e.source!==t.el.contentWindow||e.origin!==t.origin||e.data.nonce!==t.nonce)continue;const r=e.data.type.slice(o0("").length);if(r==="ready"&&!t.port){const{port1:n,port2:a}=new MessageChannel;t.port=n,n.onmessage=o=>gb(t,o.data),e.source.postMessage({type:o0("port"),streams:!0},t.origin,[a])}else r==="at"&&(Object.assign(t.at,{path:e.data.path,back:!!e.data.back,forward:!!e.data.forward,loading:!1}),t.at={...t.at},v.requestFrame())}};window.addEventListener("message",j_);let Ka=null,Dn=[];const xb=e=>e.kind===3&&e.seen&&e.touch!=="through",Kd=()=>{if(!j||!cs)return;const e=[...xe.values()].filter(r=>(r.wid||0)===Q&&xb(r));j.style.pointerEvents=e.length?"none":"",e.length&&!Ka&&(Ka=Ce.createElement("div"),Ka.style.cssText="position:fixed;inset:0;z-index:0;touch-action:none",Ce.body.insertBefore(Ka,qd()),cs(Ka));const t=e.flatMap(r=>r.covers);for(;Dn.length>t.length;)Dn.pop().remove();t.forEach(([r,n,a,o],l)=>{Dn[l]||(Dn[l]=Ce.createElement("div"),Dn[l].style.cssText="position:fixed;z-index:2;touch-action:none",Ce.body.appendChild(Dn[l]),cs(Dn[l])),Object.assign(Dn[l].style,{left:r+"px",top:n+"px",width:a-r+"px",height:o-n+"px"})})},c0=e=>{(e===0||Ki(e))&&Me(e,Kd)};v.viewSiteNext=e=>{const t=xe.get(e);return t&&t.said&&t.said.length?t.said.shift():""},v.viewSiteBody=(e,t)=>{const r=xe.get(e),n=r&&r.bodies&&r.bodies.get(t);return n&&r.bodies.delete(t),n||new Uint8Array(0)},v.viewSiteHead=(e,t,r,n)=>{const a=xe.get(e);!a||a.kind!==3||ko(a,{id:t,head:{status:r,headers:JSON.parse(n)}})},v.viewSiteChunk=(e,t,r)=>{const n=xe.get(e);if(!n||n.kind!==3)return;const a=new Uint8Array(r);ko(n,{id:t,chunk:a},[a.buffer])},v.viewSiteEnd=(e,t,r)=>{const n=xe.get(e);!n||n.kind!==3||ko(n,r?{id:t,error:r}:{id:t,end:!0})},v.viewSiteState=e=>{const t=xe.get(e);return!t||t.kind!==3||t.atSaid===t.at?"":(t.atSaid=t.at,JSON.stringify(t.at))},v.viewSiteLoad=(e,t)=>{const r=xe.get(e);r&&r.kind===3&&s0(r,"go",t)},v.viewTell=(e,t,r)=>{const n=xe.get(e);if(n&&t===5){n.clip.style.zIndex=String(++V_);return}if(n&&n.kind===3){if(t===2)n.touch=r.split(" ")[0],n.el.style.pointerEvents=n.touch==="through"?"none":"auto",c0(n.wid||0);else if(t===4){const a=r?r.split(" ").map(Number):[];n.covers=[];for(let o=0;o+3<a.length;o+=4)n.covers.push(a.slice(o,o+4));c0(n.wid||0)}else if(t===7){const[a,o,l,s,c]=JSON.parse(r);if(o==="open")ko(n,{type:"socket-open",sid:a,protocol:l});else if(o==="text")ko(n,{type:"socket-message",sid:a,text:l});else if(o==="binary"){const u=_b(l);ko(n,{type:"socket-message",sid:a,binary:u},[u.buffer])}else o==="close"&&ko(n,{type:"socket-close",sid:a,code:l,reason:s,failed:c})}return}!n||n.kind!==2||t===1&&(n.scripts.push(r),Wd(n))};const Ha=(e,t,r)=>{t.ready||!xe.has(e)||(t.ready=!0,Oe(Ap,e,r))};v.viewOpen=(e,t)=>{if(e!==1&&e!==2&&e!==6&&!(e===3&&v.siteFrame)||e===6&&t!=="front"&&t!=="back")return 0;let r=!0;if(e===3&&t.indexOf(`
`)>=0){const s=t.indexOf(`
`),c=t.slice(s+1);let u=null;try{u=/[\u0000-\u001f\u007f]/.test(c)?null:JSON.parse(c)}catch{u=null}const d=u!==null&&typeof u=="object"&&!Array.isArray(u)&&Object.keys(u).every(m=>m==="media_ask"||m==="bridged")&&(!("media_ask"in u)||typeof u.media_ask=="boolean")&&(!("bridged"in u)||typeof u.bridged=="boolean");if(d&&u.bridged===!1&&(r=!1),t=t.slice(0,s),!d||/[\r\u0000]/.test(t))return 0}const n=++ub,a=s=>(Ce||document).createElement(s),o=a("div");o.style.cssText="position:absolute;overflow:hidden;display:none;background:"+(e===1||e===6?"#000":"#fff");const l={kind:e,clip:o,wid:Q,state:0,reads:[],waiting:new Map,nextRead:0,parts:[],have:0,total:-1};if(db(l),e===1){const s=a("video");s.playsInline=!0;for(const c of["loadeddata","seeked","emptied","error","resize"])s.addEventListener(c,()=>vc(l));s.style.cssText="position:absolute;object-fit:fill",s.addEventListener("loadedmetadata",()=>{l.state=1,l.info[0]=s.duration*1e3,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Nt(n)}),s.addEventListener("loadeddata",()=>{l.info[6]=1,Ha(n,l,1),Nt(n)}),s.addEventListener("error",()=>{l.state<0||(l.state=s.error?.code===4||s.error?.code===3?-4:-1,Ha(n,l,-1),Nt(n))});for(const c of["play","playing","waiting","pause","stalled","canplay","ended","seeking","progress","durationchange","ratechange"])s.addEventListener(c,()=>Nt(n));s.addEventListener("seeked",()=>{if(l.pendingSeek!==null){const c=l.pendingSeek;l.pendingSeek=null;const u=Math.max(0,c.ms/1e3);c.near&&typeof s.fastSeek=="function"?s.fastSeek(u):s.currentTime=u}Nt(n)}),q_(n,l,s),l.el=s,l.type=t,l.scrubbing=!1,l.pendingSeek=null,l.ask=c=>{const u={id:++l.nextRead,offset:c,length:4194304};l.reads.push(u),l.waiting.set(u.id,u),l.ready||Oe(Ap,n,0),v.requestFrame()},l.ask(0)}else if(e===6){const s=a("video");s.muted=!0,s.playsInline=!0,s.autoplay=!0,s.setAttribute("muted",""),s.setAttribute("playsinline",""),s.style.cssText="position:absolute;object-fit:cover";for(const d of["loadeddata","emptied","resize"])s.addEventListener(d,()=>vc(l));l.id=n,s.addEventListener("error",()=>{l.stream&&xe.get(n)===l&&wc(n,l,bc)});const c=()=>{!l.stream||!s.videoWidth||!s.videoHeight||(l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,Nt(n))};s.addEventListener("loadedmetadata",c),s.addEventListener("resize",c);const u=()=>{!l.stream||s.error||l.state===1||!(s.readyState>=2)||!(s.videoWidth>0)||!(s.videoHeight>0)||(l.state=1,l.info[3]=s.videoWidth,l.info[4]=s.videoHeight,l.info[6]=1,Ha(n,l,1),Nt(n))};s.addEventListener("loadeddata",u),s.addEventListener("playing",u),q_(n,l,s),l.el=s,l.front=t==="front",l.mirrored=l.front,l.camGen=0,l.stream=null}else if(e===3){const s=a("iframe");s.style.cssText="position:absolute;border:0;background:#fff;pointer-events:auto;transform-origin:0 0";const c=new URL(v.siteFrame,location.href);l.origin=c.origin,l.bridged=r,l.nonce=crypto.randomUUID(),l.said=[],l.bodies=new Map,l.covers=[],l.scale=1,l.at={path:t,back:!1,forward:!1,loading:!0,title:"",cookies:!1,frame:!0},c.searchParams.set("n",l.nonce),c.searchParams.set("path",t),s.src=c.href,s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ha(n,l,1),Nt(n)}),s.addEventListener("error",()=>{l.state=-1,Ha(n,l,-1),Nt(n)}),l.el=s}else{const s=a("iframe");s.setAttribute("sandbox","allow-scripts"),s.style.cssText="position:absolute;border:0;background:#fff",s.addEventListener("load",()=>{l.state=1,l.info[6]=1,Ha(n,l,1),l.there=!0,Wd(l),Nt(n)}),s.addEventListener("error",()=>{l.state=-1,Ha(n,l,-1),Nt(n)}),l.said=[],l.scripts=[],l.there=!1,s.srcdoc=mb+t,l.info[5]=new TextEncoder().encode(t).length,l.el=s}return o.appendChild(l.el),o.style.zIndex=String(++V_),l.layer=qd(),l.doc=Ce,l.layer.appendChild(o),xe.set(n,l),e===6&&H_(n,l),n},v.viewPlace=(e,t,r,n,a,o,l,s,c,u,d=0,m=0,h=0,p=0)=>{const _=xe.get(e);if(!_)return;const E=qd();if(_.layer!==E){const T=_.wid||0;if(Mo(_)&&Wl(_),_.wid=Q,_.layer=E,_.doc!==Ce)if(_.doc=Ce,_.kind===3){_.port&&(_.port.close(),_.port=null);try{const A=new URL(_.el.src,location.href);A.searchParams.set("path",_.at&&_.at.path||"/"),_.el.src=A.href}catch{}}else _.kind===2&&(_.there=!1);E.appendChild(_.clip),T!==Q&&c0(T)}Mo(_)&&!u&&_.inPicture&&vc(_),Object.assign(_.clip.style,{left:o+"px",top:l+"px",width:Math.max(0,s-o)+"px",height:Math.max(0,c-l)+"px",display:u?"block":"none"});const x=Math.max(0,Math.min(n,a)/2),g=1.5/(oe||1),w=T=>{const A=Math.min(Math.abs(T),x);if(!(A>0))return 0;const k=T<0?0:Math.min(Math.max((x-A)/(.25*A),0),1),F=2+.8284271247461903*k,L=Math.min(A*(1+.25*k),x),N=(Math.SQRT2*L*(1-2**(-1/F))*.995-g)/(Math.SQRT2-1);return Math.max(0,Math.min(N,A*(1-1.5*Math.sqrt(g/A))))},b=[d,m,h,p].map(w),y=b.some(T=>T>0);_.kind===6&&_.mirrored&&b.splice(0,4,b[1],b[0],b[3],b[2]);const R=_.scale||1;if(Object.assign(_.el.style,{left:t-o+"px",top:r-l+"px",width:n/R+"px",height:a/R+"px",borderRadius:y?b.map(T=>T/R+"px").join(" "):"",overflow:y?"hidden":""}),(_.kind===3||_.kind===6)&&(_.placed=[t,r,n,a,o,l,s,c,u,d,m,h,p]),_.kind===3&&(_.el.style.transform=R===1?"":`scale(${R})`,_.seen=u&&s>o&&c>l?[o,l,s,c]:null,Kd()),u&&v.log&&v.env("INVAR_DRAW_LOG")==="1"){const T=oe||1,A=_.el.getBoundingClientRect(),k=_.clip.getBoundingClientRect(),F=j||(Ce||document).querySelector("canvas"),L=F?F.getBoundingClientRect():{left:0,top:0},N=X=>X.toFixed(4),$=(Xn.getComputedStyle?Xn:window).getComputedStyle(_.el),z=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(X=>parseFloat($[X])||0);v.log(`VIEWAT ${e} ${N((A.left-L.left)*T)} ${N((A.top-L.top)*T)} ${N(A.width*T)} ${N(A.height*T)} ${N((k.left-L.left)*T)} ${N((k.top-L.top)*T)} ${N((k.right-L.left)*T)} ${N((k.bottom-L.top)*T)} ${N(Math.max(...z)*T)} ${z.map(X=>N(X*T)).join(" ")}`)}},v.viewClose=e=>{const t=xe.get(e);t&&(xe.delete(e),f0(t),t.kind===1&&(W_(t),Wl(t),t.el.pause(),t.url&&URL.revokeObjectURL(t.url)),t.kind===6&&(t.camGen++,i0(t)),t.kind===3&&t.port&&t.port.close(),t.clip.remove(),c0(t.wid||0))},v.viewControl=(e,t,r)=>{const n=xe.get(e);if(n&&n.kind===3){t===5?s0(n,"back"):t===6?s0(n,"forward"):t===7?s0(n,"reload"):t===8&&r>0&&r!==n.scale&&(n.scale=r,n.placed&&v.viewPlace(e,...n.placed));return}if(n&&n.kind===6){if(t===30){const o=r>0;o!==n.front&&(n.front=o,H_(e,n));return}if(t===31){n.luma=null,n.lumaAsk=n.state<0?null:{max:r>0?Math.min(2147483647,Math.max(1,Math.floor(r))):0,gen:n.camGen};return}if(t!==21&&t!==22&&t!==23)return}else if(!n||n.kind!==1)return;const a=(o,l)=>{const s=Math.max(0,o/1e3);l&&typeof n.el.fastSeek=="function"?n.el.fastSeek(s):n.el.currentTime=s};if(t===1)n.pendingSeek=null,n.el.play().catch(()=>{});else if(t===2)n.pendingSeek=null,n.el.pause();else if(t===9){if(n.scrubbing=r>0,!n.scrubbing&&n.pendingSeek!==null&&!n.el.seeking){const o=n.pendingSeek;n.pendingSeek=null,a(o.ms,o.near)}}else if(t===3||t===11){const o=t===11;n.scrubbing&&n.el.seeking?n.pendingSeek={ms:r,near:o}:(n.pendingSeek=null,a(r,o))}else t===4?n.el.playbackRate=r:t===10?n.el.volume=Math.max(0,Math.min(1,r)):t===21?(f0(n),$_(e,n,J_(n))):t===22?vb(e,n,r):t===23&&f0(n)};function $_(e,t,r){t.still=r&&r.length?r:null,t.grab=t.still?"2":"-1";const n=t.grabGen,a=t.still?1:-1;queueMicrotask(()=>{!V&&ve&&xe.get(e)===t&&t.grabGen===n&&ve(sx,e,a)})}function f0(e){e.grabGen=(e.grabGen||0)+1,e.grab=void 0,e.still=null}function vb(e,t,r){f0(t);const n=t.grabGen,a=l=>{!V&&xe.get(e)===t&&t.grabGen===n&&$_(e,t,l)},o=()=>a(null);try{const l=Q_(t,r);if(!l){o();return}l.toBlob(s=>{s?s.arrayBuffer().then(c=>a(new Uint8Array(c))).catch(o):o()},"image/jpeg",.9)}catch{o()}}v.viewText=(e,t)=>{const r=xe.get(e);if(!r||t!==2||r.grab===void 0)return"";const n=r.grab;return r.grab=void 0,n},v.viewStill=e=>{const t=xe.get(e);if(t&&t.still){const r=t.still;return t.still=null,r}return J_(t)},v.viewLuma=e=>{const t=xe.get(e),r=t&&t.luma||null;return r&&(t.luma=null),r};function Q_(e,t){if(!e||!e.el||typeof document>"u")return null;const r=e.el,n=(r.tagName||"").toUpperCase();if(n!=="VIDEO"&&n!=="CANVAS"||n==="VIDEO"&&typeof r.readyState=="number"&&r.readyState<2)return null;const a=n==="VIDEO"?r.videoWidth|0:r.width|0,o=n==="VIDEO"?r.videoHeight|0:r.height|0;if(a<=0||o<=0)return null;const l=t>0?Math.min(1,t/Math.max(a,o)):1,s=Math.max(1,Math.round(a*l)),c=Math.max(1,Math.round(o*l)),u=document.createElement("canvas");u.width=s,u.height=c;const d=u.getContext("2d");return d?(e.kind===6&&e.mirrored&&(d.translate(s,0),d.scale(-1,1)),d.drawImage(r,0,0,s,c),u):null}function J_(e){try{const t=Q_(e,0);if(!t)return new Uint8Array(0);const r=t.toDataURL("image/png"),n=r.indexOf(",");if(n<0)return new Uint8Array(0);const a=atob(r.slice(n+1)),o=new Uint8Array(a.length);for(let l=0;l<a.length;l++)o[l]=a.charCodeAt(l);return o}catch{return new Uint8Array(0)}}v.viewInfo=(e,t)=>{const r=xe.get(e);if(!r)return-1;if(r.kind===1){r.info[1]=r.el.currentTime*1e3,r.info[2]=r.el.paused||r.el.ended?0:1,r.info[7]=r.info[2]&&r.el.readyState<3?1:0;const n=r.el.buffered,a=r.el.currentTime;r.info[8]=0;for(let o=0;o<n.length;o++)n.start(o)<=a+.001&&(r.info[8]=Math.max(r.info[8],n.end(o)*1e3));r.info[9]=r.el.ended?1:0}for(let n=0;n<10;n++)t[n]=r.info[n]||0;return r.state};const Hd=new Float64Array(10);function Nt(e){const t=xe.get(e);if(!t)return;const r=v.viewInfo(e,Hd);t.stoodSaid&&r===t.stoodState&&t.stoodSaid.every((n,a)=>n===Hd[a])||(t.stoodState=r,t.stoodSaid=Array.from(Hd),Oe(ux,e,0))}v.viewReadNext=(e,t)=>{const r=xe.get(e),n=r&&r.reads.shift();return n?(t[0]=n.offset,t[1]=n.length,n.id):0},v.viewReadAnswer=(e,t,r,n,a)=>{const o=xe.get(e),l=o&&o.waiting.get(t);if(!l)return;if((!a||n===-2)&&o.waiting.delete(t),n===-2){o.state=-1,Ha(e,o,-1),Nt(e);return}const s=new Uint8Array(r);if(o.parts.push(s),o.have+=s.length,l.got=(l.got||0)+s.length,o.info[5]=o.have,Nt(e),n>=0&&(o.total=n),!a){if(l.got>0&&(o.total<0||o.have<o.total))return o.ask(o.have);o.videoDenied=!1,o.url=URL.createObjectURL(new Blob(o.parts,{type:o.type})),o.parts.length=0,o.el.src=o.url}};const je=new Map;let Vd=0;function bb(e){if(!ArrayBuffer.isView(e)||e.byteLength<8)return null;const t=e instanceof Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(t[0]!==77||t[1]!==66||t[2]!==82||t[3]!==65||t[4]!==87||t[5]!==80||t[6]!==82||t[7]!==69)return null;if(t.byteLength<16)return{ok:!1};const r=new DataView(t.buffer,t.byteOffset,16),n=r.getUint32(8,!0),a=r.getUint32(12,!0);return n<=0||a<=0||n>16384||a>16384||n*a*4!==t.byteLength-16?{ok:!1}:{ok:!0,w:n,h:a,pixels:new Uint8Array(t.buffer,t.byteOffset+16,n*a*4)}}function Z_(e,t,r,n,a,o,l,s){const c=t*r,u=c*2;for(let d=l;d<s;d++){const m=d*r,h=(d+1)*r,p=Math.floor(m/o),_=Math.floor((h-1)/o),E=d*a*4;for(let x=0;x<a;x++){const g=x*t,w=(x+1)*t,b=Math.floor(g/a),y=Math.floor((w-1)/a),R=b===y?t:(b+1)*a-g,T=b===y?0:w-y*a;let A=0,k=0,F=0,L=0;for(let W=p;W<=_;W++){const q=W*o>m?W*o:m,O=((W+1)*o<h?(W+1)*o:h)-q,K=W*t*4,re=K+b*4;let ue=e[re]*R,ce=e[re+1]*R,se=e[re+2]*R,Ee=e[re+3]*R;if(b+1<y){let _e=0,de=0,fe=0,me=0;for(let xt=b+1;xt<y;xt++){const Ie=K+xt*4;_e+=e[Ie],de+=e[Ie+1],fe+=e[Ie+2],me+=e[Ie+3]}ue+=_e*a,ce+=de*a,se+=fe*a,Ee+=me*a}if(y>b){const _e=K+y*4;ue+=e[_e]*T,ce+=e[_e+1]*T,se+=e[_e+2]*T,Ee+=e[_e+3]*T}A+=ue*O,k+=ce*O,F+=se*O,L+=Ee*O}let N=Math.floor((L*2+c)/u);N>255&&(N=255);let $=Math.floor((A*2+c)/u),z=Math.floor((k*2+c)/u),X=Math.floor((F*2+c)/u);$>N&&($=N),z>N&&(z=N),X>N&&(X=N);const G=E+x*4;n[G]=$,n[G+1]=z,n[G+2]=X,n[G+3]=N}}}function Tw(e,t,r,n,a){const o=new Uint8Array(n*a*4);if(n<=t&&a<=r)return Z_(e,t,r,o,n,a,0,a),o;const l=t/n,s=r/a;for(let c=0;c<a;c++){const u=(c+.5)*s-.5,d=u<0?0:u>=r?r-1:Math.floor(u),m=d+1<r?d+1:r-1,h=u<0||u>=r-1?0:u-d,p=1-h,_=d*t*4,E=m*t*4,x=c*n*4;for(let g=0;g<n;g++){const w=(g+.5)*l-.5,b=w<0?0:w>=t?t-1:Math.floor(w),y=b+1<t?b+1:t-1,R=w<0||w>=t-1?0:w-b,T=1-R,A=_+b*4,k=_+y*4,F=E+b*4,L=E+y*4,N=T*p,$=R*p,z=T*h,X=R*h;let G=Math.round(e[A+3]*N+e[k+3]*$+e[F+3]*z+e[L+3]*X);G<0?G=0:G>255&&(G=255);const W=x+g*4;for(let q=0;q<3;q++){let H=Math.round(e[A+q]*N+e[k+q]*$+e[F+q]*z+e[L+q]*X);H<0?H=0:H>G&&(H=G),o[W+q]=H}o[W+3]=G}}return o}async function Yd(e,t,r,n,a,o){const l=new Uint8Array(n*a*4),s=262144,c=Math.max(1,Math.ceil(r/a)),u=Math.max(1,t*c);if(u<=s){const _=Math.max(1,Math.min(a,Math.floor(s/u)));for(let E=0;E<a;E+=_){if(await new Promise(x=>setTimeout(x,0)),!o())return null;Z_(e,t,r,l,n,a,E,Math.min(a,E+_))}return l}const d=t*r,m=d*2,h=Math.max(1,Math.floor(s/Math.max(1,t))),p=new Float64Array(n*4);for(let _=0;_<a;_++){const E=_*r,x=(_+1)*r,g=Math.floor(E/a),w=Math.floor((x-1)/a);p.fill(0);for(let y=g;y<=w;y+=h){if(await new Promise(T=>setTimeout(T,0)),!o())return null;const R=Math.min(w,y+h-1);for(let T=y;T<=R;T++){const A=T*a>E?T*a:E,F=((T+1)*a<x?(T+1)*a:x)-A,L=T*t*4;for(let N=0;N<n;N++){const $=N*t,z=(N+1)*t,X=Math.floor($/n),G=Math.floor((z-1)/n),W=X===G?t:(X+1)*n-$,q=X===G?0:z-G*n,H=L+X*4;let O=e[H]*W,K=e[H+1]*W,re=e[H+2]*W,ue=e[H+3]*W;if(X+1<G){let se=0,Ee=0,_e=0,de=0;for(let fe=X+1;fe<G;fe++){const me=L+fe*4;se+=e[me],Ee+=e[me+1],_e+=e[me+2],de+=e[me+3]}O+=se*n,K+=Ee*n,re+=_e*n,ue+=de*n}if(G>X){const se=L+G*4;O+=e[se]*q,K+=e[se+1]*q,re+=e[se+2]*q,ue+=e[se+3]*q}const ce=N*4;p[ce]+=O*F,p[ce+1]+=K*F,p[ce+2]+=re*F,p[ce+3]+=ue*F}}}const b=_*n*4;for(let y=0;y<n;y++){const R=y*4;let T=Math.floor((p[R+3]*2+d)/m);T>255&&(T=255);let A=Math.floor((p[R]*2+d)/m),k=Math.floor((p[R+1]*2+d)/m),F=Math.floor((p[R+2]*2+d)/m);A>T&&(A=T),k>T&&(k=T),F>T&&(F=T);const L=b+y*4;l[L]=A,l[L+1]=k,l[L+2]=F,l[L+3]=T}}return l}function u0(e){const t=e&&typeof e.getParameter=="function"?e.getParameter(e.MAX_TEXTURE_SIZE):0;return typeof t=="number"&&t>0?t:4096}function Va(e){if(!e||typeof e.getError!="function")return;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0;for(let r=0;r<8;r++){const n=e.getError();if(typeof n!="number"||n===t)break}}function yc(e){if(!e||typeof e.getError!="function")return!1;const t=typeof e.NO_ERROR=="number"?e.NO_ERROR:0,r=e.getError();return typeof r=="number"&&r!==t}const wb=[/^<svg[\s>]/i,/^<\?xml[\s\S]*?<svg[\s>]/i,/^<!DOCTYPE\s+svg[\s>]/i];async function yb(e){if(e.type&&/svg/i.test(e.type))return!0;if(!(e.size>0&&e.size<=16*1024*1024))return!1;const t=(await e.slice(0,512).text()).replace(/^\uFEFF/,"").replace(/^\s+/,"");return wb.some(r=>r.test(t))}async function Eb(e,t){const r=(await e.slice(0,4096).text()).slice(0,4096),n=/viewBox\s*=\s*["']\s*([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)[\s,]+([-+.\deE]+)\s*["']/i.exec(r);if(n){const o=parseFloat(n[3]),l=parseFloat(n[4]);if(o>0&&l>0)return[o,l]}const a=t>0?Math.min(t,300):300;return[a,a]}async function e1(e,t){const r=await yb(e),n=r&&!/svg/i.test(e.type||"")?new Blob([e],{type:"image/svg+xml"}):e,a=URL.createObjectURL(n);try{const o=new Image;if(o.decoding="async",await new Promise((p,_)=>{o.onload=p,o.onerror=()=>_(new Error("image did not load")),o.src=a}),typeof o.decode=="function")try{await o.decode()}catch{}let l=o.naturalWidth||o.width||0,s=o.naturalHeight||o.height||0;if(!(l>0&&s>0)){if(!r)throw new Error("image has no size");[l,s]=await Eb(n,t)}const c=t>0?Math.min(1,t/Math.max(l,s)):1,u=Math.max(1,Math.round(l*c)),d=Math.max(1,Math.round(s*c)),m=document.createElement("canvas");return m.width=u,m.height=d,m.getContext("2d").drawImage(o,0,0,u,d),{bmp:await createImageBitmap(m),ow:Math.round(l),oh:Math.round(s),blob:n}}finally{URL.revokeObjectURL(a)}}async function d0(e,t,r){const n=je.get(e),a=ArrayBuffer.isView(t);if(a){const o=bb(t);if(o!==null){const l=n.gen=(n.gen||0)+1,s=()=>je.get(e)===n&&n.gen===l;if(await Promise.resolve(),!s())return;if(!o.ok){n.state=-1,Oe(Je,e,-1),v.requestFrame();return}n.bytes=t,n.blob=null,n.maxPx=r,n.lostRecoverable=!1;try{if(te==="pending"&&(await v.ready,!s()||V))return;if(te==="none"){n.state=-1,Oe(Je,e,-1),v.requestFrame();return}if(te==="webgpu"){if(!ct()){n.state=0,n.lostRecoverable=!0;return}const E=ge.device.limits&&ge.device.limits.maxTextureDimension2D||4096,x=r>0?Math.min(r,E):E;let g=o.w,w=o.h,b=o.pixels;if(Math.max(g,w)>x){const T=x/Math.max(g,w);if(g=Math.max(1,Math.min(x,Math.round(o.w*T))),w=Math.max(1,Math.min(x,Math.round(o.h*T))),b=await Yd(o.pixels,o.w,o.h,g,w,s),b===null||!s())return;if(!ct()){n.state=0,n.lostRecoverable=!0;return}}const y=b!==o.pixels;if(y){const T=Nm(n,b.byteLength);if(T==="fallback")return;if(T==="fail"){n.state=-1,Oe(Je,e,-1),v.requestFrame();return}}const R=vg(g,w,b);if(R?Object.assign(n,{state:1,tex:null,wgpuTex:R.tex,wgpuView:R.view,w:g,h:w,ow:o.w,oh:o.h,mips:R.mips,gamutP3:0,cpuPixels:b,cpuPixelsOwned:y,bytes:t,blob:null,maxPx:r,lostRecoverable:!1}):(y&&(Gt=Math.max(0,Gt-b.byteLength)),n.state=-1),!s())return;Oe(Je,e,n.state),v.requestFrame();return}let c=fn();if(!c||c.isContextLost&&c.isContextLost()){n.state=-1,n.lostRecoverable=!0,Oe(Je,e,-1),v.requestFrame();return}const u=u0(c),d=r>0?Math.min(r,u):u;let m=o.w,h=o.h,p=o.pixels;if(Math.max(m,h)>d){const E=d/Math.max(m,h);if(m=Math.max(1,Math.min(d,Math.round(o.w*E))),h=Math.max(1,Math.min(d,Math.round(o.h*E))),p=await Yd(o.pixels,o.w,o.h,m,h,s),p===null||!s())return;if(c=fn(),!c||c.isContextLost&&c.isContextLost()){n.state=0,n.lostRecoverable=!0;return}}Va(c);const _=c.createTexture();if(_){if(c.bindTexture(c.TEXTURE_2D,_),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,m,h,0,c.RGBA,c.UNSIGNED_BYTE,p),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),!!(c.isContextLost&&c.isContextLost())){c.deleteTexture(_),n.state=0,n.lostRecoverable=!0;return}yc(c)?(c.deleteTexture(_),n.state=-1):(Object.assign(n,{state:1,tex:_,w:m,h,ow:o.w,oh:o.h,mips:Ks(m,h),bytes:t,blob:null,maxPx:r,lostRecoverable:!1,gamutP3:0}),C0(e))}else{if(c.isContextLost&&c.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}}catch{if(!s())return;const u=fn();if(!u||u.isContextLost&&u.isContextLost()){n.state=0,n.lostRecoverable=!0;return}n.state=-1}if(!s())return;Oe(Je,e,n.state),v.requestFrame();return}}try{const o=a?new Blob([t]):t;let l,s,c,u=o;if(o.type&&/svg/i.test(o.type))({bmp:l,ow:s,oh:c,blob:u}=await e1(o,r));else{let h=null;try{h=await createImageBitmap(o)}catch{h=null}if(h){l=h,s=l.width,c=l.height;const p=Math.max(s,c),_=p<=4096&&r>0&&p<=r*2?1:r>0?Math.min(1,r/p):1;if(_<1){const E=await createImageBitmap(l,{resizeWidth:Math.max(1,Math.round(s*_)),resizeHeight:Math.max(1,Math.round(c*_)),resizeQuality:"high"});l.close(),l=E}}else({bmp:l,ow:s,oh:c,blob:u}=await e1(o,r))}if(!je.has(e)||te==="pending"&&(await v.ready,!je.has(e)||V))return l.close();if(te==="none"){l.close(),n.state=-1,Oe(Je,e,-1),v.requestFrame();return}if(te==="webgpu"){if(!ct()){l.close(),n.state=0,n.lostRecoverable=!0;return}const h=l.width*l.height*4;n.blob=u,n.maxPx=r;const p=Nm(n,h);if(p==="fallback"){l.close();return}if(p==="fail"){l.close(),n.state=-1,Oe(Je,e,-1),v.requestFrame();return}const _=tw(l),E=_?J2(l):null;l.close(),!_||!E?(Gt=Math.max(0,Gt-h),_&&_.tex&&Fc(_.tex),n.state=-1):Object.assign(n,{state:1,tex:null,wgpuTex:_.tex,wgpuView:_.view,w:_.w,h:_.h,ow:s,oh:c,mips:_.mips,gamutP3:_.gamutP3?1:0,cpuPixels:E,cpuPixelsOwned:!0,blob:u,maxPx:r,lostRecoverable:!1}),Oe(Je,e,n.state),v.requestFrame();return}const d=fn(),m=d.createTexture();d.bindTexture(d.TEXTURE_2D,m),d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);try{d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,l)}finally{d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1)}d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR_MIPMAP_LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.generateMipmap(d.TEXTURE_2D),Object.assign(n,{state:1,tex:m,w:l.width,h:l.height,ow:s,oh:c,mips:Ks(l.width,l.height),gamutP3:d.unpackColorSpace==="display-p3"?1:0,blob:u,maxPx:r}),C0(e),l.close()}catch{if(!je.has(e))return;n.state=-1}Oe(Je,e,n.state),v.requestFrame()}v.imageLoad=(e,t)=>{const r=++Vd;return je.set(r,{state:0}),fetch(e).then(n=>n.ok?n.blob():Promise.reject(n.status)).then(n=>d0(r,n,t)).catch(()=>{const n=je.get(r);!n||n.state!==0||(n.state=-1,Oe(Je,r,-1),v.requestFrame())}),r},v.imageLoadBytes=(e,t)=>{const r=++Vd;return je.set(r,{state:0}),d0(r,e,t),r},v.imageInfo=(e,t)=>{const r=je.get(e);return r?(r.state===1&&(t[0]=r.w,t[1]=r.h,t[2]=r.ow,t[3]=r.oh),r.state):-1},v.imagePixels=(e,t)=>{const r=je.get(e);if(!r||r.state!==1||t.length<r.w*r.h*4)return 0;if(r.cpuPixels){const s=r.w*r.h*4;if(r.cpuPixels.length<s)return 0;for(let c=0;c<s;c++)t[c]=r.cpuPixels[c];return 1}if(!r.tex)return 0;const n=fn();if(!n)return 0;const a=n.getParameter(n.FRAMEBUFFER_BINDING),o=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,o),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r.tex,0);let l=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;if(l){const s=new Uint8Array(r.w*r.h*4);n.readPixels(0,0,r.w,r.h,n.RGBA,n.UNSIGNED_BYTE,s);for(let c=0;c<s.length;c++)t[c]=s[c]}return n.bindFramebuffer(n.FRAMEBUFFER,a),n.deleteFramebuffer(o),l?1:0},v.imageFree=e=>{const t=je.get(e);if(t&&(t.wgpuTex&&(Fc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.cpuPixelsOwned&&t.cpuPixels&&(Gt=Math.max(0,Gt-t.cpuPixels.byteLength)),t.cpuPixels=null,t.cpuPixelsOwned=!1,t.tex)){const r=fn();r&&r.deleteTexture(t.tex)}je.delete(e),il.delete(Je+":"+e),ri(e)};const jd=4096,Kl=new Map;let Tb=0;v.pdfProvider=null;function t1(e){if(e.active||e.closed)return;let t=null;for(;e.queue.length>0;){const l=e.queue.pop(),s=je.get(l.id);if(s&&s.gen===l.gen){t=l;break}}if(!t)return;e.active=!0;const r=fn(),n=ct()?ge.device.limits&&ge.device.limits.maxTextureDimension2D||jd:r?u0(r):jd,a=t.maxPx>0?t.maxPx:1024,o=Math.max(1,Math.min(a,n,jd));Promise.resolve().then(()=>e.provider.render(e.handle,t.page,o)).then(async l=>{const s=je.get(t.id);if(!s||s.gen!==t.gen)return;if(e.closed||!l||!(l.w>0)||!(l.h>0)||!l.rgba||l.rgba.byteLength<l.w*l.h*4){s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}if(te==="pending"){await v.ready;const p=je.get(t.id);if(!p||p!==s||p.gen!==t.gen||e.closed||V)return}if(te==="none"){s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}if(te==="webgpu"){if(!ct()){s.state=0,s.lostRecoverable=!0;return}const p=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength),_=Nm(s,p.byteLength);if(_==="fallback")return;if(_==="fail"){s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}const E=vg(l.w,l.h,p);if(!E){Gt=Math.max(0,Gt-p.byteLength),s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}const x=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),g=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:null,wgpuTex:E.tex,wgpuView:E.view,w:l.w,h:l.h,ow:x,oh:g,mips:E.mips,gamutP3:0,cpuPixels:p,cpuPixelsOwned:!0,lostRecoverable:!1}),Oe(Je,t.id,1),v.requestFrame();return}const c=fn();if(!c||c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}Va(c);const u=c.createTexture();if(!u){if(c.isContextLost&&c.isContextLost()){s.state=0,s.lostRecoverable=!0;return}s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}const d=l.rgba instanceof Uint8Array?l.rgba:new Uint8Array(l.rgba.buffer,l.rgba.byteOffset,l.rgba.byteLength);if(c.bindTexture(c.TEXTURE_2D,u),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),c.pixelStorei(c.UNPACK_ALIGNMENT,4),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,l.w,l.h,0,c.RGBA,c.UNSIGNED_BYTE,d),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.generateMipmap(c.TEXTURE_2D),c.isContextLost&&c.isContextLost()){c.deleteTexture(u),s.state=0,s.lostRecoverable=!0;return}if(yc(c)){c.deleteTexture(u),s.state=-1,Oe(Je,t.id,-1),v.requestFrame();return}const m=Math.round(l.ow>0?l.ow:e.sizes[t.page*2]||l.w),h=Math.round(l.oh>0?l.oh:e.sizes[t.page*2+1]||l.h);Object.assign(s,{state:1,tex:u,w:l.w,h:l.h,ow:m,oh:h,mips:Ks(l.w,l.h),gamutP3:0,lostRecoverable:!1}),C0(t.id),Oe(Je,t.id,1),v.requestFrame()},()=>{const l=je.get(t.id);!l||l.gen!==t.gen||(l.state=-1,Oe(Je,t.id,-1),v.requestFrame())}).finally(()=>{e.active=!1,t1(e)})}function $d(e,t){const r=Kl.get(t.pdf.doc);if(!r||r.closed||r.state!==1||t.pdf.page<0||t.pdf.page>=r.pages){t.state=-1,Oe(Je,e,-1),v.requestFrame();return}r.queue.push({id:e,gen:t.gen,page:t.pdf.page,maxPx:t.maxPx}),t1(r)}v.pdfOpen=e=>{const t=v.pdfProvider;if(!t||typeof t.open!="function"||!e)return 0;const r=++Tb,n=typeof AbortController=="function"?new AbortController:null,a={state:0,provider:t,handle:null,pages:-2,sizes:null,closed:!1,abort:n,queue:[],active:!1};return Kl.set(r,a),Promise.resolve().then(()=>t.open(e,n?{signal:n.signal}:void 0)).then(o=>{if(a.closed){if(o&&o.handle!==void 0&&typeof t.close=="function")try{t.close(o.handle)}catch{}return}if(!o||!Number.isInteger(o.pages)||o.pages<0||!o.sizes||o.sizes.length<o.pages*2){a.state=-1,a.pages=-1,Oe(rf,r,-1),v.requestFrame();return}a.handle=o.handle!==void 0?o.handle:r,a.pages=o.pages,a.sizes=o.sizes,a.state=1,Oe(rf,r,1),v.requestFrame()},()=>{a.closed||(a.state=-1,a.pages=-1,Oe(rf,r,-1),v.requestFrame())}),r},v.pdfPages=e=>{const t=Kl.get(e);return!t||t.closed?-1:t.state===0?-2:t.state===1?t.pages:-1},v.pdfPageSize=(e,t,r)=>{r[0]=0,r[1]=0;const n=Kl.get(e);!n||n.closed||n.state!==1||t<0||t>=n.pages||(r[0]=n.sizes[t*2]||0,r[1]=n.sizes[t*2+1]||0)},v.pdfPageLoad=(e,t,r)=>{const n=++Vd,a={state:0,gen:1,pdf:{doc:e,page:t},maxPx:r,lostRecoverable:!1};return je.set(n,a),$d(n,a),n},v.pdfClose=e=>{const t=Kl.get(e);if(!t)return;t.closed=!0;const r=t.queue.splice(0);for(const n of r){const a=je.get(n.id);a&&a.gen===n.gen&&(a.state=-1,Oe(Je,n.id,-1))}if(Kl.delete(e),il.delete(rf+":"+e),t.abort)try{t.abort.abort()}catch{}if(t.handle!==null&&t.provider&&typeof t.provider.close=="function")try{t.provider.close(t.handle)}catch{}};const Er=4194304,Rb=5e3,Ab=2e3,Mb=.95,kb=60,Sb=.04,Fb=500,Lb=200,Db=10,Pb=180,Ht=new Map;let Cb=0,Ya=0;const Ub=1500;let m0=!1;const r1=(()=>{if(typeof VideoDecoder>"u"||typeof VideoDecoder.isConfigSupported!="function")return Promise.resolve();let e;try{e=VideoDecoder.isConfigSupported({codec:"avc1.64002A",codedWidth:1920,codedHeight:1080,optimizeForLatency:!0})}catch{return Promise.resolve()}return!e||typeof e.then!="function"?(m0=!!(e&&e.supported),Promise.resolve()):new Promise(t=>{let r=!1,n=null;const a=()=>{r||(r=!0,n!==null&&(typeof clearTimeout=="function"&&clearTimeout(n),n=null),t())};typeof setTimeout=="function"&&(n=setTimeout(()=>{n=null,a()},Ub));try{e.then(o=>{m0=!!(o&&o.supported),a()},()=>{a()})}catch{a()}})})();v.h264Here=()=>m0?1:0;const Pn=e=>String(e),n1=3;function ca(e,t){if(!e.closed){if(t==="b"){if(e.brokenPending)return;e.brokenPending=!0}e.events.push(t),v.requestFrame()}}function Nb(e,t,r){const n=r-t/1e3;let a=r-e.lastArrivalMs>=Lb;const o=e.samples.length?e.samples[e.samples.length-1]:null;o&&Math.abs(n-o.offset)>Fb&&(e.samples=[],e.lows=[],e.holdMs=0,a=!0);const l=e.samples.length?e.samples[e.samples.length-1].time:r,s={time:r,offset:n,late:0};for(e.samples.push(s);e.lows.length&&e.lows[e.lows.length-1].offset>=n;)e.lows.pop();for(e.lows.push(s);e.samples[0].time<r-Rb;)e.lows[0]===e.samples[0]&&e.lows.shift(),e.samples.shift();const c=e.lows[0].offset;s.late=n-c;const u=[];for(let m=e.samples.length-1;m>=0&&e.samples[m].time>=r-Ab;m--)u.push(e.samples[m].late);u.sort((m,h)=>m-h);const d=Math.min(kb,u[Math.floor(Mb*(u.length-1))]);return e.holdMs=d>=e.holdMs?d:Math.max(d,e.holdMs-(r-l)*Sb),e.lastArrivalMs=r,{base:c,immediate:a}}function Qd(e,t,r){return t.immediate?!0:t.ts/1e3+t.base+e.holdMs<=r+1e-6}function Ib(e,t){let r=0;for(;r<e.paced.length&&Qd(e,e.paced[r],t);)r++;return r}function a1(e,t){const r=t-e.arrived;return r>0?Math.min(4294967295,Math.round(r*1e3)):0}function Bb(e,t,r,n,a){return e<=2?"idle":e>Db||a>Pb?"overrun":e-t<=2?"idle":r<500||n<250?"backlog":"catchUp"}function i1(e,t,r=0){let n=Ib(e,t);const a=Bb(n,r,t-(e.backlogSince??t),t-e.lastCatchUp,e.paced.length?t-e.paced[0].arrived-e.holdMs:0);if(a==="idle"){e.backlogSince=null;return}if(e.backlogSince===null&&(e.backlogSince=t),a!=="backlog"){do{const o=e.paced.shift();o.frame.close(),n--;const l=a1(o,t);ca(e,l>0?`d ${Pn(o.ts)} ${l}`:`d ${Pn(o.ts)}`)}while(a==="overrun"&&n>2);n<=2&&(e.backlogSince=null),a==="catchUp"&&(e.lastCatchUp=t)}}function o1(e,t,r){e.decoded.push({ts:t.ts,frame:t.frame,w:t.w,h:t.h}),e.drawnThisFrame=!0;const n=a1(t,r);ca(e,n>0?`f ${Pn(t.ts)} ${t.w} ${t.h} ${n}`:`f ${Pn(t.ts)} ${t.w} ${t.h}`)}function l1(e){!e.paceRaf&&!e.closed&&(e.paceRaf=requestAnimationFrame(()=>Ob(e)))}function Ob(e){if(e.paceRaf=0,e.closed)return;e.drawnThisFrame=!1;const t=performance.now();i1(e,t,1);let r=!1;e.paced.length&&Qd(e,e.paced[0],t)&&(o1(e,e.paced.shift(),t),r=!0),(r||e.paced.length)&&l1(e)}function Gb(e,t){const r=performance.now(),n=!e.paced.length&&!e.drawnThisFrame;e.paced.push(t),i1(e,r),n&&e.paced.length&&Qd(e,e.paced[0],r)&&o1(e,e.paced.shift(),r),(e.paced.length||e.drawnThisFrame)&&l1(e)}function zb(e){e.paceRaf&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.paceRaf),e.paceRaf=0,e.drawnThisFrame=!1,e.backlogSince=null,e.lastCatchUp=-1/0,e.samples=[],e.lows=[],e.holdMs=0,e.lastArrivalMs=-1/0,e.arrivals.clear();for(const t of e.paced)t.frame.close();e.paced=[]}function Jd(e){const t=e.decodedSinceStart>0;if(Ec(e),e.failStreak=t?0:e.failStreak+1,e.failStreak>=n1){e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0;return}ca(e,"b")}function s1(e){if(Ec(e),!e.config||e.closed||!m0||e.configBad)return!1;const t=++e.gen;let r=null;try{return r=new VideoDecoder({output:n=>{if(t!==e.gen||e.closed)return n.close();e.decodedSinceStart++,e.failStreak=0,e.configBad=!1;const a=n.timestamp;for(;e.inside.length&&e.inside[0]<=a;)e.inside.shift();const o=e.arrivals.get(a);o&&e.arrivals.delete(a);for(const s of e.arrivals.keys())if(s<a)e.arrivals.delete(s);else break;const l=performance.now();Gb(e,{ts:a,frame:n,w:n.displayWidth,h:n.displayHeight,arrived:o?o.arrived:l,base:o?o.base:l-a/1e3,immediate:o?o.immediate:!1})},error:n=>{t!==e.gen||e.closed||(console.warn("stream "+e.id+": the H.264 decoder failed",n),Jd(e))}}),r.configure(e.config),e.decoder=r,e.needKey=!0,!0}catch(n){if(r)try{r.close()}catch{}return console.warn("stream "+e.id+": no H.264 decoder",n),e.failStreak++,e.failStreak>=n1&&(e.configBad||console.warn("stream "+e.id+": pausing H.264 decoder after repeated failures until config changes"),e.configBad=!0),!1}}function Ec(e){if(e.decoder){try{e.decoder.close()}catch{}e.decoder=null}e.gen++,e.decodedSinceStart=0;let t=-1/0;for(const r of e.inside)r>t&&(t=r);for(const r of e.paced)r.ts>t&&(t=r.ts);t>-1/0&&ca(e,"d "+Pn(t)),e.inside=[],zb(e),e.needKey=!0}v.streamOpen=()=>{const e=++Cb;return Ht.set(e,{id:e,events:[],eventsHead:0,brokenPending:!1,decoded:[],inside:[],paced:[],arrivals:new Map,samples:[],lows:[],holdMs:0,lastArrivalMs:-1/0,backlogSince:null,lastCatchUp:-1/0,paceRaf:0,drawnThisFrame:!1,gen:0,needKey:!0,decodedSinceStart:0,failStreak:0,configBad:!1,configKey:null,decoder:null,config:null,tex:null,shown:null,closed:!1,jpegs:Promise.resolve()}),e},v.streamH264=(e,t,r,n)=>{const a=Ht.get(e);if(!a)return;const o=new Uint8Array(t),l=d=>d.toString(16).padStart(2,"0");let s="";for(let d=0;d<o.length;d++)s+=l(o[d]);const c=o.length>=4&&o[0]===1?`${r}x${n}:${s}`:null,u=c!==a.configKey;a.configKey=c,a.config=c?{codec:"avc1."+l(o[1])+l(o[2])+l(o[3]),description:o.slice(),codedWidth:r,codedHeight:n,optimizeForLatency:!0}:null,u&&(a.failStreak=0,a.configBad=!1),!a.config||a.configBad?Ec(a):s1(a)},v.streamFrame=(e,t,r,n)=>{const a=Ht.get(e);if(!a)return;if(a.decoder&&a.decoder.state==="closed"&&Jd(a),!a.decoder&&(!r||!a.config||a.configBad||!s1(a))||a.needKey&&!r)return ca(a,"d "+Pn(n));a.needKey=!1;const o=performance.now(),l=Nb(a,n,o);a.arrivals.set(n,{arrived:o,base:l.base,immediate:l.immediate});try{a.inside.push(n),a.decoder.decode(new EncodedVideoChunk({type:r?"key":"delta",timestamp:n,data:new Uint8Array(t)}))}catch{a.inside=a.inside.filter(c=>c!==n),a.arrivals.delete(n),ca(a,"d "+Pn(n)),Jd(a);return}a.inside.length>=2&&ca(a,"d "+Pn(a.inside.shift()))},v.streamFlush=(e,t)=>{const r=Ht.get(e);!r||r.closed||(r.failStreak=0,r.configBad=!1,t||Ec(r))},v.streamJpeg=(e,t,r)=>{const n=Ht.get(e);if(!n)return;const a=new Blob([new Uint8Array(t)],{type:"image/jpeg"});n.jpegs=n.jpegs.then(()=>createImageBitmap(a).then(o=>{if(n.closed)return o.close();n.decoded.push({ts:r,frame:o,w:o.width,h:o.height}),ca(n,`f ${Pn(r)} ${o.width} ${o.height}`)},()=>ca(n,"d "+Pn(r))))},v.streamNext=e=>{const t=Ht.get(e);if(!t||t.eventsHead>=t.events.length)return"";const r=t.events[t.eventsHead++];return t.eventsHead===t.events.length?(t.events.length=0,t.eventsHead=0):t.eventsHead>=64&&t.eventsHead*2>=t.events.length&&(t.events=t.events.slice(t.eventsHead),t.eventsHead=0),r==="b"&&(t.brokenPending=!1),r};function Hl(e){if(!e.shown)return;if(te==="webgpu"){ct()&&bg(e);return}const t=fn();!t||t.isContextLost()||(e.tex||(e.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.tex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)),t.bindTexture(t.TEXTURE_2D,e.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,e.shown),e.gamutP3=t.unpackColorSpace==="display-p3"?1:0)}v.streamShow=(e,t)=>{const r=Ht.get(e);if(!r)return;const n=r.decoded.findIndex(o=>o.ts===t);if(n<0)return;const a=r.decoded[n];r.decoded=r.decoded.filter(o=>o.ts>t?!0:(o!==a&&o.frame.close(),!1)),r.shown&&r.shown.close(),r.shown=a.frame,r.shownGen=(r.shownGen||0)+1,Ya++,Hl(r)},v.streamClose=e=>{const t=Ht.get(e);if(t){Ec(t),t.closed=!0,t.events.length=0,t.eventsHead=0,t.brokenPending=!1;for(const r of t.decoded)r.frame.close();if(t.decoded=[],t.shown&&t.shown.close(),t.wgpuTex&&(Fc(t.wgpuTex),t.wgpuTex=null,t.wgpuView=null),t.tex){const r=fn();r&&r.deleteTexture(t.tex)}Ht.delete(e),Ya++,ri(Er+e)}};const qb=new Intl.Segmenter(void 0,{granularity:"grapheme"}),ja=document.createElement("canvas").getContext("2d"),Zd=16384,Wb=512,c1=64,Ur=new Map,Ui=new Map,Vl=new Map;let ar=0,fa=0;const em=new Map,f1=Array.from({length:128},(e,t)=>String.fromCharCode(t)),ua=[];let So=0,ze=null;const u1=2048,tm=8*1024*1024,Xb=2048,Kb=32,Hb=5,Vb=3,d1=120,Yb=.5,m1=120,jb=150,ir=new Map;let Yl=0;const gt=new Set;let Fo=0,Lo=0,p1=0,$a=null;const p0=document.createElement("canvas"),$b=p0.getContext("2d",{willReadFrequently:!0});p0.width=p0.height=0;let h0="",_0="";const rm=e=>{e!==h0&&(ja.font=e,h0=e)},da=new Set,Do=e=>{const t=e>>8&31;return t?da.has(t)?t:0:e&2?da.has(3)?3:0:e&4?0:e&16&&da.has(2)?2:da.has(1)?1:0},jl=new Map,Qb=e=>{const t=jl.get(e)||0;return t>0&&t!==e&&da.has(t)?`"mbface${t}", `:""},Ni=(e,t,r)=>{const n=r&2?Ng:r&4?Ug:Cg,a=Do(r),o=a&&r&32?im(r):null,l=o&&a2(a,o)?`"mbface${a}${o.suffix}", `:"",s=a&&r&64&&i2(a)?`"mbface${a}n", `:"",c=a?Qb(a):"";return`${r&1?"italic ":""}${t} ${e}px ${a?`${l}${s}"mbface${a}", ${c}${n}`:n}`},Qa=new Map,Cn=new Map,nm=new WeakMap,am=e=>[e.family,e.style,e.weight,e.stretch,e.unicodeRange,e.variant,e.featureSettings,e.variationSettings,e.ascentOverride,e.descentOverride,e.lineGapOverride,e.sizeAdjust].join("|");let Jb=1;const Ii=(e,t,r)=>{const n=new FontFace(e,t,r);return nm.set(n,[Jb++,e,t,r,am(n)]),n},Po=[{suffix:"t",feats:'"tnum" 1',kind:2,faces:new Map,cjk:new Map},{suffix:"tn",feats:'"tnum" 1, "pwid" 1',kind:3,faces:new Map,cjk:new Map}],im=e=>Po[e&64?1:0],om=e=>{if(!(e&32))return!1;const t=Do(e);return t!==0&&im(e).faces.get(t)===!0},Zb=(e,t,r)=>{const n=Ac(e,t);return n.featureSettings=n.featureSettings?`${n.featureSettings}, ${r.feats}`:r.feats,n},lm=(e,t,r)=>{try{return Ii(`mbface${e}${r.suffix}`,t.src,Zb(e,t.weight,r))}catch{return null}},e2=e=>Po.filter((t,r)=>t.faces.has(e)||r===0&&e<Tc),h1=(e,t,r)=>Promise.all(r.map(n=>{const a=lm(e,t,n);return a?a.load().then(()=>[n,a],()=>[n,null]):[n,null]})),_1=(e,t,r,n,a)=>{for(const[o,l]of r)l&&Jl(e,t,o.kind,l,n,a)?o.faces.set(e,!0):o.faces.get(e)===!1&&o.faces.set(e,null)},t2=(e,t,r,n,a)=>{const o=lm(e,t,r);return o?o.load().then(()=>Jl(e,t,r.kind,o,n,a),()=>!1):Promise.resolve(!1)},r2=(e,t,r,n,a)=>{(It.get(e)||0)===r&&(n?t.faces.get(e)!==!0&&t.faces.set(e,!0):t.faces.get(e)===!1&&t.faces.set(e,null),(n||a)&&(Ql(e),Nr(),v.requestFrame()))},n2=(e,t,r)=>{const n=Ja.get(e);return(n||[]).map(([a,,o])=>{const l={...o};l.featureSettings=l.featureSettings?`${l.featureSettings}, ${t.feats}`:t.feats;let s;try{s=Ii(`mbface${e}${t.suffix}`,a,l)}catch{return Promise.resolve(!1)}return s.load().then(()=>(It.get(e)||0)!==r||Ja.get(e)!==n?!1:(Zl.get(e).push(s),document.fonts.add(s),!0),()=>!1)})},g0=(e,t,r)=>{const n=Ja.get(e);if(!n)return Promise.resolve([]);const a=t.cjk.get(e);if(a&&a.gen===r&&a.files===n)return a.all;const o=Promise.all(n2(e,t,r));return t.cjk.set(e,{gen:r,files:n,all:o}),o},a2=(e,t)=>{const r=t.faces.get(e);if(r!==void 0)return r===!0;t.faces.set(e,!1);const n=It.get(e)||0,a=Bi.get(e)||0,o=[...Qa.get(e)||[]];return Promise.all([Promise.all(o.map(l=>t2(e,l,t,n,a))),g0(e,t,n)]).then(([l,s])=>{r2(e,t,n,l.some(Boolean),s.some(Boolean))},()=>{}),!1},i2=e=>{const t=Cn.get(e);if(t!==void 0)return t;Cn.set(e,!1);const r=It.get(e)||0,n=Bi.get(e)||0,a=Ja.get(e),o=[...Qa.get(e)||[]];let l=!1;const s=o.map(c=>{const u=Ac(e,c.weight);u.featureSettings=u.featureSettings?`${u.featureSettings}, "pwid" 1`:'"pwid" 1';const d=Ii(`mbface${e}n`,c.src,u);return d.load().then(()=>{Jl(e,c,1,d,r,n)&&(Ql(e),l=!0)},()=>{})});for(const[c,,u]of a||[]){const d={...u};d.featureSettings=d.featureSettings?`${d.featureSettings}, "pwid" 1`:'"pwid" 1';const m=Ii(`mbface${e}n`,c,d);s.push(m.load().then(()=>{(It.get(e)||0)===r&&Ja.get(e)===a&&(Zl.get(e).push(m),document.fonts.add(m),l=!0)},()=>{}))}return Promise.all(s).then(()=>{(It.get(e)||0)===r&&(l?(Cn.set(e,!0),Ql(e),Nr(),v.requestFrame()):Cn.get(e)===!1&&(Cn.set(e,!0),Nr(),v.requestFrame()))},()=>{}),!1},o2=(e,t,r)=>{Qa.has(e)||Qa.set(e,[]);const n={src:t,weight:r,reg:null,regLigGen:-1,narrow:null,narrowLigGen:-1,tnum:null,tnumLigGen:-1,tnumN:null,tnumNLigGen:-1,settled:!1,settle:null};return Qa.get(e).push(n),n};let x0=!1,v0=!1;const Tc=7,Nr=()=>{Oi(),h0=_0="",Ur.clear(),Ui.clear(),Vl.clear(),ar=0,fa++,ze=null,So++,v0=!1,x0=!0},l2=e=>{let t=!1;const r=[];for(const[n,a]of jl)a!==e||n===e||(n<Tc?t=!0:r.push(n));return{whole:t,tries:r}},sm=e=>{const t=e>0&&e<32?l2(e):{whole:!1,tries:[]};for(const r of t.tries)$l(r),Vl.delete(r);if(t.whole){Nr();return}if(e>=Tc&&e<32){Oi(),h0=_0="",Ur.clear(),Ui.clear(),Vl.delete(e),ar=0,fa++,ze=null;return}Nr()},s2=65536;function c2(){Vn||!x0&&ua.length<=s2||((!x0||v0)&&Nr(),Oi(),em.clear(),ua.length=0,x0=!1)}const It=new Map,Bi=new Map,cm=new Map,Rc=new Set,f2=e=>{const t=(It.get(e)||0)+1;return It.set(e,t),t},g1=e=>{const t=(Bi.get(e)||0)+1;return Bi.set(e,t),t},$l=e=>{if(e<Tc)return 0;const t=(cm.get(e)||0)+1;return cm.set(e,t),t},Ql=e=>{const t=r=>{r&&(typeof document.fonts.has!="function"||document.fonts.has(r))&&(document.fonts.delete(r),document.fonts.add(r))};for(const r of Qa.get(e)||[])t(r.reg),t(r.narrow),t(r.tnum),t(r.tnumN);for(const r of Zl.get(e)||[])t(r)},u2=[["reg","regLigGen"],["narrow","narrowLigGen"],["tnum","tnumLigGen"],["tnumN","tnumNLigGen"]],Jl=(e,t,r,n,a,o)=>{if((It.get(e)||0)!==a)return!1;const[l,s]=u2[r],c=t[l];return c&&t[s]>=o?!1:(c&&document.fonts.delete(c),t[l]=n,t[s]=o,document.fonts.add(n),!0)},Ac=(e,t)=>{const r=[];return(e===1||e===2)&&r.push('"cv11" 1, "ss01" 1'),Rc.has(e)&&r.push('"calt" 0, "liga" 0, "clig" 0'),{weight:t?String(t):"1 1000",...r.length?{featureSettings:r.join(", ")}:{}}},fm=(e,t,r)=>{const n=It.get(e)||0,a=Bi.get(e)||0;let o;try{o=Ii(`mbface${e}`,t,Ac(e,r))}catch(m){return(It.get(e)||0)===n&&hi("invar:face",{face:e,weight:r,ok:!1,error:m}),Promise.resolve(!1)}let l;const s=new Promise(m=>{l=m}),c=o2(e,t,r);c.settle=(m,h)=>{c.settled||(c.settled=!0,(It.get(e)||0)===n?(hi("invar:face",m?{face:e,weight:r,ok:!0}:{face:e,weight:r,ok:!1,error:h}),l(!!m)):l(!1))};const u=e2(e);for(const m of u)m.faces.has(e)||m.faces.set(e,!1);const d=Promise.all([h1(e,c,u),...u.map(m=>g0(e,m,n))]);return o.load().then(()=>d).then(([m])=>{if((It.get(e)||0)!==n){c.settle(!1);return}if((Bi.get(e)||0)===a){if(!Jl(e,c,0,o,n,a)){c.settle(!1);return}_1(e,c,m,n,a),Ql(e),da.add(e),$l(e),Nr(),v.requestFrame(),c.settle(!0)}},m=>{if((It.get(e)||0)!==n){c.settle(!1);return}(Bi.get(e)||0)===a&&c.settle(!1,m)}),s},um=e=>e>0&&e<32&&typeof FontFace=="function";v.faceAdd=(e,t,r)=>um(e)?(fm(e,`url(${JSON.stringify(t)})`,r),!0):!1,v.faceAddBytes=(e,t,r)=>um(e)?(fm(e,t,r),!0):!1,v.faceAddAsync=(e,t,r)=>um(e)?fm(e,typeof t=="string"?`url(${JSON.stringify(t)})`:t,r):Promise.resolve(!1),v.faceSetLigatures=(e,t)=>{if(!(e>0&&e<32))return;const r=!t;if(Rc.has(e)===r)return;r?Rc.add(e):Rc.delete(e);const n=Qa.get(e);if(!n||!n.length||typeof FontFace!="function")return;const a=It.get(e)||0,o=g1(e),l=Cn.has(e),s=Po.filter(h=>h.faces.has(e)),c=[...n],u=[],d=[],m=()=>(It.get(e)||0)===a&&(Bi.get(e)||0)===o;for(const h of c){const p=!h.settled;let _;try{_=Ii(`mbface${e}`,h.src,Ac(e,h.weight))}catch(E){p&&h.settle&&m()&&h.settle(!1,E);continue}if(p){const E=Promise.all([h1(e,h,s),...s.map(x=>g0(e,x,a))]);_.load().then(()=>E).then(([x])=>{m()&&Jl(e,h,0,_,a,o)&&(_1(e,h,x,a,o),da.add(e),Ql(e),$l(e),Nr(),v.requestFrame(),!h.settled&&h.settle&&h.settle(!0))},x=>{m()&&!h.settled&&h.settle&&h.settle(!1,x)})}else d.push(_.load().then(()=>{u.push({entry:h,kind:0,ff:_})},()=>{}))}if(l)for(const h of c){const p=Ac(e,h.weight);p.featureSettings=p.featureSettings?`${p.featureSettings}, "pwid" 1`:'"pwid" 1';let _;try{_=Ii(`mbface${e}n`,h.src,p)}catch{continue}d.push(_.load().then(()=>{u.push({entry:h,kind:1,ff:_})},()=>{}))}for(const h of s)for(const p of c){if(!p.settled)continue;const _=lm(e,p,h);_&&d.push(_.load().then(()=>{u.push({entry:p,kind:h.kind,ff:_})},()=>{}))}d.length&&Promise.all(d).then(()=>{if(!m())return;let h=0;const p=new Set;for(const{entry:_,kind:E,ff:x}of u)Jl(e,_,E,x,a,o)&&(h++,p.add(E));if(h){da.add(e),Ql(e),l&&Cn.get(e)===!1&&Cn.set(e,!0);for(const _ of s)p.has(_.kind)&&_.faces.get(e)!==!0&&_.faces.set(e,!0);$l(e),Nr(),v.requestFrame()}})},v.faceSetFallback=(e,t)=>{if(!(e>0&&e<32))return;const r=t>0&&t<32&&t!==e?t|0:0;(jl.get(e)||0)!==r&&(r?jl.set(e,r):jl.delete(e),$l(e),sm(e),v.requestFrame())},v.setHostAutospace=()=>{},v.localFontInfo=()=>"";const d2="U+2E80-2FDF, U+3000-303F, U+3040-30FF, U+3100-312F, U+3190-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FE30-FE4F, U+FF00-FFEF, U+20000-2FA1F",m2=["PingFang SC","Noto Sans CJK SC","Source Han Sans SC"],p2={100:["Thin","Ultralight","ExtraLight"],200:["ExtraLight","Ultralight","Thin"],300:["Light","DemiLight"],400:["Regular","Normal"],500:["Medium"],600:["Semibold","SemiBold","Bold"],700:["Bold","Semibold"],800:["Heavy","ExtraBold","Black"],900:["Black","Heavy"]},h2=(e,t)=>{const r=[];for(const n of e){for(const a of p2[t])r.push(`local(${JSON.stringify(`${n} ${a}`)})`),r.push(`local(${JSON.stringify(`${n.replace(/ /g,"")}-${a}`)})`);t===400&&r.push(`local(${JSON.stringify(n)})`)}return r.join(", ")},Ja=new Map,Zl=new Map,x1=e=>{Ja.delete(e);for(const t of Po)t.cjk.delete(e);for(const t of Zl.get(e)||[])document.fonts.delete(t);Zl.delete(e)};v.setCjkFace=(e,t,r)=>{if(!(e>0&&e<32)||typeof FontFace!="function")return!1;const n=Number.isFinite(t)?Math.round(t/100)*100:100,a=Array.isArray(r)&&r.length?r.map(String):m2;x1(e);const o=[];for(let d=100;d<=900;d+=100){const m=Math.min(900,Math.max(100,d+n));o.push([h2(a,m),d,{weight:String(d),unicodeRange:d2}])}Ja.set(e,o);const l=[];Zl.set(e,l);const s=Cn.has(e),c=Po.filter(d=>d.faces.has(e)),u=(d,[m,,h],p)=>{const _=Ii(d,m,{...h,...p});return _.load().then(()=>Ja.get(e)!==o?!1:(document.fonts.add(_),l.push(_),!0),()=>!1)};return Promise.all([...o.map(d=>u(`mbface${e}`,d,{})),...s?o.map(d=>u(`mbface${e}n`,d,{featureSettings:'"pwid" 1'})):[],...c.map(d=>g0(e,d,It.get(e)||0).then(m=>m.some(Boolean)))]).then(d=>{Ja.get(e)!==o||!d.some(m=>m)||(da.add(e),Nr(),v.requestFrame())}),!0},v.faceClear=e=>{f2(e),g1(e),$l(e);const t=Qa.get(e);if(Rc.delete(e),Qa.delete(e),t)for(const a of t)!a.settled&&a.settle&&a.settle(!1);x1(e),Cn.delete(e);for(const a of Po)a.faces.delete(e);const r=jl.delete(e);if(!da.delete(e)){r&&sm(e);return}const n=[`mbface${e}`,`mbface${e}n`,...Po.map(a=>`mbface${e}${a.suffix}`)];for(const a of[...document.fonts])n.includes(a.family.replace(/"/g,""))&&document.fonts.delete(a);sm(e)},v.fontMetrics=(e,t,r,n)=>{const a=Ni(e,t,r);let o=Ui.get(a);if(o===void 0){rm(a);const l=ja.measureText("H"),s=l.actualBoundingBoxAscent;o=[l.fontBoundingBoxAscent,l.fontBoundingBoxDescent,Math.round(e*1.42),Number.isFinite(s)&&s>0?s:-1],Ui.size>256&&Ui.clear(),Ui.set(a,o)}n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[0],n[4]=o[1],n[5]=0};const _2=new Float64Array(6);v.fontCapHeight=(e,t,r)=>{const n=Ni(e,t,r);let a=Ui.get(n);return a===void 0&&(v.fontMetrics(e,t,r,_2),a=Ui.get(n),a===void 0)?-1:a[3]};const v1=(e,t,r)=>{const n=Do(r),a=n>=Tc&&cm.get(n)||0,o=a?e+""+t+""+r+""+a:e+""+t+""+r;let l=em.get(o);return l===void 0&&(l={ascii:new Int32Array(128).fill(-1),other:new Map},em.set(o,l)),l},es=(e,t,r,n,a)=>{let o=e.ascii[t];return o<0&&(o=ua.length,ua.push({c:f1[t],size:r,weight:n,style:a}),e.ascii[t]=o),o},Co=(e,t,r,n,a)=>{let o=e.other.get(t);return o===void 0&&(o=ua.length,ua.push({c:t,size:r,weight:n,style:a}),e.other.set(t,o)),o},g2=(e,t,r,n)=>{const a=v1(t,r,n);if(e.length===1){const o=e.charCodeAt(0);if(o<128)return es(a,o,t,r,n)}return Co(a,e,t,r,n)};v.textKey=g2;const b1=e=>{let t=Ur.get(e);if(t!==void 0)return Ur.size>64&&(Ur.delete(e),Ur.set(e,t)),t;if(Ur.size>=Wb){const r=Ur.keys().next().value,n=Ur.get(r);Ur.delete(r),ar-=n.count}return t={asciiAdv:new Float64Array(128).fill(-1),charAdv:new Map,pairAdv:new Map,pairAdvNoLig:new Map,wordAdv:new Map,wordAdvNoLig:new Map,prefixAdv:new Map,prefixAdvNoLig:new Map,tabW:-1,count:0},Ur.set(e,t),t},ts=e=>{if(ar<Zd)return;for(const[r,n]of Ur)if(n!==e&&(Ur.delete(r),ar-=n.count,ar<Zd))return;const t=e.wordAdv.size+e.wordAdvNoLig.size+e.prefixAdv.size+e.prefixAdvNoLig.size;t>0&&(e.wordAdv.clear(),e.wordAdvNoLig.clear(),e.prefixAdv.clear(),e.prefixAdvNoLig.clear(),e.count-=t,ar-=t,ar<Zd)||(e.asciiAdv.fill(-1),e.charAdv.clear(),e.pairAdv.clear(),e.pairAdvNoLig.clear(),e.tabW=-1,ar-=e.count,e.count=0)},Uo=(e,t)=>{let r=e.asciiAdv[t];return r<0&&(r=ja.measureText(f1[t]).width,ts(e),e.asciiAdv[t]=r,e.count++,ar++),r},rs=(e,t)=>{if(t.length===1){const n=t.charCodeAt(0);if(n<128)return Uo(e,n)}let r=e.charAdv.get(t);return r===void 0&&(r=ja.measureText(t).width,ts(e),e.charAdv.set(t,r),e.count++,ar++),r},x2=(e,t,r,n)=>{const a=n?e.pairAdvNoLig:e.pairAdv,o=t<<7|r;let l=a.get(o);return l===void 0&&(l=ja.measureText(n?String.fromCharCode(t,8204,r):String.fromCharCode(t,r)).width,ts(e),a.set(o,l),e.count++,ar++),l},dm=(e,t,r)=>{const n=r?e.prefixAdvNoLig:e.prefixAdv;let a=n.get(t);return a===void 0&&(a=ja.measureText(t).width,ts(e),n.set(t,a),e.count++,ar++),a},b0=e=>e.length===1&&e>="0"&&e<="9",w1=e=>{if(e.tabW<0){let t=0;for(let r=48;r<=57;r++){const n=Uo(e,r);n>t&&(t=n)}e.tabW=t}return e.tabW},y1=e=>{const t=e.codePointAt(0);return t>=13312&&t<=40959||t>=63744&&t<=64255||t>=131072&&t<=205743},v2=e=>e>=32&&e<=126||e===10||e===9||e>=19968&&e<=40959||e>=13312&&e<=19903||e>=12288&&e<=12329||e>=12336&&e<=12351||e>=65281&&e<=65376,E1=e=>e===32||e===9||e===10||e===12288,T1=e=>{if(e.length!==1)return!0;const t=e.charCodeAt(0);return t>=32&&t<=126||t>=13312&&t<=40959?!1:t>=12288&&t<=12351?t===12336||t===12349:t>=12353&&t<=12543||t>=65281&&t<=65376?!1:t>=160&&t<=591?t===169||t===174:!(t>=9472&&t<=9599||t>=44032&&t<=55203)};let Un=256,w0=new Uint16Array(Un),Ir=new Float64Array(Un),Vt=new Float64Array(Un),y0=new Float64Array(Un);const mm=e=>{if(!(e<=Un)){for(;Un<e;)Un<<=1;w0=new Uint16Array(Un),Ir=new Float64Array(Un),Vt=new Float64Array(Un),y0=new Float64Array(Un)}},R1=(e,t,r,n,a)=>{mm(r);for(let d=0;d<r;d++){const m=t.charCodeAt(d);w0[d]=m,Ir[d]=Uo(e,m)}const o=n?t.split("").join("\u200C"):t,l=ja.measureText(o).width;let s=Ir[0];Vt[0]=0;for(let d=1;d<r;d++){const m=x2(e,w0[d-1],w0[d],n);s+=m-Ir[d-1],Vt[d]=s-Ir[d]}const c=Math.max(.001,Math.abs(l)*1e-5);if(Math.abs(l-s)>c){Vt[0]=0;for(let d=1;d<r-1;d++){const m=n?o.slice(0,d*2+1):t.slice(0,d+1);Vt[d]=dm(e,m,n)-Ir[d]}Vt[r-1]=l-Ir[r-1]}const u=a?new Float64Array(r):y0;for(let d=0;d<r;d++){const h=(d+1<r?Vt[d+1]:l)-Vt[d];u[d]=h>0?h:0}return u},b2=(e,t,r,n,a)=>{mm(r);for(let c=0;c<r;c++){const u=t.charCodeAt(c);Ir[c]=u<128?Uo(e,u):rs(e,t[c])}const o=n?t.split("").join("\u200C"):t;Vt[0]=0;let l=Ir[0];for(let c=1;c<r;c++){const u=n?o.slice(0,c*2+1):t.slice(0,c+1);l=dm(e,u,n),Vt[c]=l-Ir[c]}const s=a?new Float64Array(r):y0;for(let c=0;c<r;c++){const d=(c+1<r?Vt[c+1]:l)-Vt[c];s[c]=d>0?d:0}return s};v.glyphInkBBox=(e,t,r,n,a)=>{if(!a||a.length<7)return-1;if(!e.length)return 0;const o=Math.floor(a.length/7),l=new Float64Array(4*Math.min(e.length,o+1)),s=v.shape(e,t,r,n,l);if(s<0||s>o)return-1;for(let c=0;c<s;c++){const u=c*4,d=c*7,m=l[u],h=l[u+1];a[d]=m,a[d+1]=h,a[d+2]=l[u+2];const p=e.slice(m,m+h);if(l[u+3]<0||/^[\s\u0000-\u001f\u007f-\u009f]+$/.test(p)){a.fill(0,d+3,d+7);continue}const _=ja.measureText(p);if(![_.actualBoundingBoxLeft,_.actualBoundingBoxRight,_.actualBoundingBoxAscent,_.actualBoundingBoxDescent].every(Number.isFinite))return-1;a[d+3]=-_.actualBoundingBoxLeft,a[d+4]=-_.actualBoundingBoxAscent,a[d+5]=_.actualBoundingBoxRight,a[d+6]=_.actualBoundingBoxDescent}return s},v.shape=(e,t,r,n,a)=>{const o=e.length;if(o===0)return 0;const l=Ni(t,r,n);rm(l);const s=b1(l),c=v1(t,r,n),u=a.length/4,d=(n&8)!==0,m=(n&32)!==0&&!om(n),h=m?w1(s):0;let p=!0;for(let b=0;b<o;b++)if(!v2(e.charCodeAt(b))){p=!1;break}if(p){const b=d?s.wordAdvNoLig:s.wordAdv;let y=0,R=0;for(;R<o&&y<u;){const T=e.charCodeAt(R);if(E1(T)){let W=0,q=-1;T!==10&&(W=T<128?Uo(s,T):rs(s,e[R]),T!==32&&T!==9&&(q=Co(c,e[R],t,r,n)));const H=y*4;a[H]=R,a[H+1]=1,a[H+2]=W,a[H+3]=q,y++,R++;continue}const A=R;let k=T>=33&&T<=126,F=T>=13312&&T<=40959,L=R+1;for(;L<o;){const W=e.charCodeAt(L);if(E1(W))break;const q=W>=13312&&W<=40959;if(F&&q)break;(W<33||W>126)&&(k=!1),F=q,L++}const N=L-A;if(N===1){let W=T<128?Uo(s,T):rs(s,e[A]);W<0&&(W=0),m&&T>=48&&T<=57&&(W=h);const q=T<128?es(c,T,t,r,n):Co(c,e[A],t,r,n),H=y*4;a[H]=A,a[H+1]=1,a[H+2]=W,a[H+3]=q,y++,R=L;continue}const $=e.slice(A,L),z=N<=c1;let X=z?b.get($):void 0;X===void 0&&(X=k?R1(s,$,N,d,z):b2(s,$,N,d,z),z&&(ts(s),b.set($,X),s.count++,ar++));const G=Math.min(N,u-y);for(let W=0;W<G;W++){const q=e.charCodeAt(A+W);let H=X[W];m&&q>=48&&q<=57&&(H=h);const O=q<128?es(c,q,t,r,n):Co(c,e[A+W],t,r,n),K=y*4;a[K]=A+W,a[K+1]=1,a[K+2]=H,a[K+3]=O,y++}R=L}return y}const _=[...qb.segment(e)],E=b=>/^\s+$/.test(b),x=d?s.wordAdvNoLig:s.wordAdv;let g=0,w=0;for(;w<_.length&&g<u;){const b=_[w],y=b.segment;if(E(y)){let X=0,G=-1;y!==`
`&&(X=rs(s,y),y!==" "&&y!=="	"&&(G=y.length===1&&y.charCodeAt(0)<128?es(c,y.charCodeAt(0),t,r,n):Co(c,y,t,r,n)));const W=g*4;a[W]=b.index,a[W+1]=y.length,a[W+2]=X,a[W+3]=G,g++,w++;continue}const R=w;let T=y.length===1&&y.charCodeAt(0)>=33&&y.charCodeAt(0)<=126,A=y1(y),k=w+1;for(;k<_.length;){const X=_[k].segment;if(E(X))break;const G=y1(X);if(A&&G)break;(X.length!==1||X.charCodeAt(0)<33||X.charCodeAt(0)>126)&&(T=!1),A=G,k++}const F=k-R;if(F===1){let X=rs(s,y);X<0&&(X=0),m&&b0(y)&&(X=h);const G=y.length===1&&y.charCodeAt(0)<128?es(c,y.charCodeAt(0),t,r,n):Co(c,y,t,r,n),W=g*4;a[W]=b.index,a[W+1]=y.length,a[W+2]=X,a[W+3]=G,g++,w=k;continue}const L=e.slice(_[R].index,_[k-1].index+_[k-1].segment.length),N=F<=c1;let $=N?x.get(L):void 0;if($===void 0){if(T)$=R1(s,L,F,d,N);else{mm(F);for(let q=0;q<F;q++)Ir[q]=rs(s,_[R+q].segment);Vt[0]=0;let X=Ir[0],G=_[R].segment;for(let q=1;q<F;q++)G=d?G+"\u200C"+_[R+q].segment:e.slice(_[R].index,_[R+q].index+_[R+q].segment.length),X=dm(s,G,d),Vt[q]=X-Ir[q];const W=N?new Float64Array(F):y0;for(let q=0;q<F;q++){const O=(q+1<F?Vt[q+1]:X)-Vt[q];W[q]=O>0?O:0}$=W}N&&(ts(s),x.set(L,$),s.count++,ar++)}const z=Math.min(F,u-g);for(let X=0;X<z;X++){const G=_[R+X],W=G.segment;let q=$[X];m&&b0(W)&&(q=h);const H=W.length===1&&W.charCodeAt(0)<128?es(c,W.charCodeAt(0),t,r,n):Co(c,W,t,r,n),O=g*4;a[O]=G.index,a[O+1]=W.length,a[O+2]=q,a[O+3]=H,g++}w=k}return g},v.atlasGeneration=()=>(v0=!0,So),v.atlasSize=e=>e?0:4096;const A1=e=>e===1?.25:e===2?-.5:e===3?-.25:0;function M1(e){if(e.bgen===fa)return;const t=Ni(e.size,e.weight,e.style);rm(t);const r=ja.measureText(e.c);if(e.bl=r.actualBoundingBoxLeft,e.br=r.actualBoundingBoxRight,e.ba=r.actualBoundingBoxAscent,e.bd=r.actualBoundingBoxDescent,e.style&32&&b0(e.c)&&!om(e.style)){const n=b1(t);e.tabShift=(w1(n)-Uo(n,e.c.charCodeAt(0)))/2}else e.tabShift=0;e.bgen=fa}const E0=Object.freeze({empty:!0,bytes:0,scanned:-1});function pm(e,t,r=!1){const n=oe,a=t>>>26&7;M1(e);const o=e.tabShift*n+(a<4?A1(a):0),l=k1(p0,$b,e.c,Ni(e.size*n,e.weight,e.style),n,o,e.bl,e.br,e.ba,e.bd,_0);if(!l)return E0;_0=l.font;const{img:s,x0:c,y0:u}=l;let d=0,m=-1;r?m=T1(e.c)||Do(e.style)>0?hm(s):0:d=S1(e,()=>hm(s));const h=F1(s);if(!h||h.img.width>512||h.img.height>512)return m<0?E0:{empty:!0,bytes:0,scanned:m};const p=h.img.width,_=h.img.height;return{empty:!1,key:t,img:h.img,pw:p,ph:_,color:d,scanned:m,w:p/n,h:_/n,ox:(c+h.dx)/n,oy:(h.dy+u)/n,bytes:p*_*4}}function k1(e,t,r,n,a,o,l,s,c,u,d){const h=Math.floor(-l*a+o)-2,p=Math.ceil(s*a+o)+2,_=Math.ceil(c*a),E=Math.ceil(u*a),x=p-h,g=_+E+4;return x<=4||g<=4||x>514||g>514?null:((x>e.width||g>e.height)&&(e.width=Math.max(e.width,Math.ceil(x/64)*64),e.height=Math.max(e.height,Math.ceil(g/64)*64),d="",t.fillStyle="#000",t.textBaseline="alphabetic"),t.clearRect(0,0,x,g),n!==d&&(t.font=n),t.fillText(r,-h+o,2+_),{img:t.getImageData(0,0,x,g),x0:h,y0:-_-2,font:n})}const hm=e=>{const t=e.data;for(let r=0;r<t.length;r+=4)if(t[r+3]>64&&(t[r]>32||t[r+1]>32||t[r+2]>32))return 1;return 0};function S1(e,t){let r=T1(e.c),n=0,a=0;if(!r&&(n=Do(e.style),n>0)){const l=Vl.get(n)||0,s=e.c.charCodeAt(0);a=s>=48&&s<=57||s>=65&&s<=90||s>=97&&s<=122?1:s>=33&&s<=126?0:2,((l&4)!==0||(l&(a||1))===0)&&(r=!0)}if(!r)return 0;const o=t();if(n>0){const l=Vl.get(n)||0;Vl.set(n,l|a|(o?4:0))}return o}function w2(e,t){if(t.empty){ze=null,e.w=0;return}ze={key:t.key,img:t.img,pw:t.pw,ph:t.ph,color:t.color},e.w=t.w,e.h=t.h,e.ox=t.ox,e.oy=t.oy,e.color=t.color}function F1(e){const t=e.width,r=e.height,n=e.data;let a=r,o=-1,l=t,s=-1;for(let p=0;p<r;p++){const _=p*t*4+3;let E=0;for(;E<t&&n[_+E*4]===0;)E++;if(E===t)continue;let x=t-1;for(;n[_+x*4]===0;)x--;a===r&&(a=p),o=p,E<l&&(l=E),x>s&&(s=x)}if(o<0)return null;const c=s-l+1,u=o-a+1,d=c+2,m=u+2;if(d===t&&m===r&&l===1&&a===1)return{img:e,dx:0,dy:0};const h=new ImageData(d,m);if(c<=64&&u>2&&n.byteOffset%4===0){const p=new Uint32Array(n.buffer,n.byteOffset,t*r),_=new Uint32Array(h.data.buffer,h.data.byteOffset,d*m);for(let E=0;E<u;E++){let x=(E+a)*t+l,g=(E+1)*d+1;for(let w=0;w<c;w++)_[g++]=p[x++]}}else for(let p=0;p<u;p++){const _=((p+a)*t+l)*4;h.data.set(n.subarray(_,_+c*4),((p+1)*d+1)*4)}return{img:h,dx:l-1,dy:a-1}}v.glyph=(e,t)=>{const r=e>=0?ua[e&67108863]:void 0;if(!r){if(Qc){ze=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}for(let a=0;a<8;a++)t[a]=0;return}let n=null;if(ir.size!==0){const a=ir.get(e);if(a!==void 0){if(ir.delete(e),Yl-=a.r.bytes,a.faces!==null&&(a.faces!==ns||!gm()))r.bgen=-1;else if(a.e===r&&a.bgen===fa&&a.dpr===oe&&a.gen===So&&(n=a.r,n.scanned>=0)){const o=S1(r,()=>n.scanned);n=n.empty?E0:{...n,color:o,scanned:-1}}}}if(n===null){if(Qc){ze=null,t[0]=-1;for(let a=1;a<8;a++)t[a]=0;return}gt.size!==0&&gt.delete(e),Br.size!==0&&Br.delete(e),vi&&gt.size===0&&Br.size===0&&Ao(),n=pm(r,e)}w2(r,n),t[0]=0,t[1]=0,t[2]=r.w||0,t[3]=r.h||0,t[4]=r.ox||0,t[5]=r.oy||0,t[6]=r.color||0},v.glyphsAheadAble=()=>!V&&typeof requestIdleCallback=="function",v.glyphsAhead=(e,t)=>{if(v.glyphsAheadAble()){t=Math.min(t|0,e?e.length:0);for(let r=0;r<t&&gt.size<Xb;r++){const n=e[r]|0;(n&-268435456)!==0||!ua[n&67108863]||ir.has(n)||Br.has(n)||gt.add(n)}A0(),No(0)}};const L1=(e,t,r,n=null)=>{if(!(r.bytes>tm)){for(;ir.size!==0&&(ir.size>=u1||Yl+r.bytes>tm);){const a=ir.keys().next().value;Yl-=ir.get(a).r.bytes,ir.delete(a)}ir.set(e,{e:t,r,bgen:fa,dpr:oe,gen:So,faces:n}),Yl+=r.bytes}};function Oi(){ir.clear(),Yl=0,gt.clear(),xm(),Fo&&(typeof cancelIdleCallback=="function"&&cancelIdleCallback(Fo),Fo=0),Lo&&(clearTimeout(Lo),Lo=0),$a&&(document.removeEventListener("visibilitychange",$a),$a=null),Ao()}function y2(){$a||($a=()=>{document.hidden||(document.removeEventListener("visibilitychange",$a),$a=null,No(0))},document.addEventListener("visibilitychange",$a))}const D1=e=>{const t=Do(e.style);return t?e.style&32&&im(e.style).faces.get(t)===void 0?!0:(e.style&64)!==0&&Cn.get(t)===void 0:!1};function No(e){if(!(V||Fo||Lo||$a||gt.size===0)&&typeof requestIdleCallback=="function"){if(e>0){Lo=setTimeout(()=>{Lo=0,No(0)},e);return}Fo=requestIdleCallback(N2)}}const E2=e=>{if(V||Vn||Q!==0||e<p1||ut.size>0||e-ks<m1||ye&&!Dr()||St||bt)return!0;if(!Fr)return!1;for(let t=0;t<He;t++){const r=J[t];if(!(t===Q||!r||r.closed)&&(r.activePointers&&r.activePointers.size>0||e-(r.lastPresentAt||0)<m1||r.prewarmInFlight&&!Su(r.extParallel)||r.shaderWaitRaf||r.shaderDeferred))return!0}return!1};function T2(e,t,r){const n=new OffscreenCanvas(1,1).getContext("2d"),a=new OffscreenCanvas(1,1),o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#000",o.textBaseline="alphabetic";let l="",s="",c=Promise.resolve();const u=new Map,d=({faces:p,use:_,lang:E})=>{for(const[x,g,w,b]of p)u.set(x,new FontFace(g,w,b));return E&&"lang"in o&&(n.lang=o.lang=E),Promise.all(_.map(x=>u.get(x).load())).then(()=>{self.fonts.clear();for(const x of _)self.fonts.add(u.get(x));for(const x of[...u.keys()])_.includes(x)||u.delete(x);l=s=""})},m=([p,_,E,x,g],w)=>{_!==l&&(n.font=_,l=_);const b=n.measureText(p),y=[b.actualBoundingBoxLeft,b.actualBoundingBoxRight,b.actualBoundingBoxAscent,b.actualBoundingBoxDescent],R=e(a,o,p,E,w,x,...y,s);if(!R)return[[0,0,0,0,-1,...y],null];s=R.font;const T=g?r(R.img):0,A=t(R.img);return!A||A.img.width>512||A.img.height>512?[[0,0,0,0,T,...y],null]:[[A.img.width,A.img.height,R.x0+A.dx,R.y0+A.dy,T,...y],A.img.data]},h=({id:p,sc:_,glyphs:E})=>{const x=[],g=[];let w=0;for(const R of E){const[T,A]=m(R,_);x.push(...T),A&&(g.push(A),w+=A.length)}const b=new Uint8ClampedArray(w);let y=0;for(const R of g)b.set(R,y),y+=R.length;self.postMessage({id:p,meta:x,px:b},[b.buffer])};self.onmessage=({data:p})=>{c=c.then(()=>p.use?d(p):h(p)).catch(()=>self.postMessage({failed:!0}))}}const R2=32,A2=1<<20,M2=e=>4*Math.min(512,Math.ceil(e.size*oe*1.25)+4)**2;let or=null,P1=-1,ns=[],_m=!1;const gm=()=>{if(Vn&&_m)return!0;let e=0;for(const t of document.fonts)if(ns[e++]!==t||nm.get(t)[4]!==am(t))return!1;return e!==ns.length?!1:(_m=!0,!0)},Mc=new Map,T0=new Map;let k2=1,R0=0;const Br=new Map,Io=new Map,S2=e=>{if(e.length!==1)return!1;const t=e.charCodeAt(0);return t>32&&t<127||t>=19968&&t<=40869||t>=12353&&t<=12435||t>=12449&&t<=12534||t===12540||t>=12289&&t<=12290||t>=12298&&t<=12305||t>=65281&&t<=65374||t>=44032&&t<=55203},F2=e=>{const t=e.c.charCodeAt(0);return`${e.weight}/${e.style}/${t<127?"l":t>=44032&&t<=55203?"k":t>=19968&&t<=40869?"h":t>=12353&&t<=12543?"n":"p"}`},L2={h:"\u9AA8",n:"\u3042",p:"\uFF0C"};function C1(e,t){const r=Mc.get(e);Mc.delete(e);for(const{key:n,kind:a,probe:o}of r.list)o?Io.get(a)===e&&Io.delete(a):Br.get(n)===e&&(Br.delete(n),t&&gt.add(n))}function xm(e=!1){for(const t of[...Mc.keys()])C1(t,e);Br.clear()}function vm(e=!1){or&&or.terminate(),or=!1,xm(e),T0.clear(),R0=0}function bm(){or&&(vm(!V),No(0),Ao())}function D2(){if(or===!1)return!1;if(or===null){if(or=!1,typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof Blob!="function"||v.env("INVAR_GLYPH_WORKER")==="0")return!1;try{const a=`(${T2})(${k1},${F1},${hm})`,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));or=new Worker(o),URL.revokeObjectURL(o),or.onerror=l=>{l.preventDefault&&l.preventDefault(),bm()},or.onmessageerror=bm,or.onmessage=({data:l})=>P2(l)}catch{return or=!1,!1}}if(P1===fa&&gm())return!0;const e=[],t=[],r=new Set(ns),n=[...document.fonts];for(const a of n){const o=nm.get(a);if(!o||o[4]!==am(a))return vm(!0),!1;if(e.push(o[0]),r.has(a))continue;let l=o[2];const s=typeof l=="string"&&/^url\((".*")\)$/.exec(l);s&&(l=`url(${JSON.stringify(new URL(JSON.parse(s[1]),document.baseURI).href)})`),t.push([o[0],o[1],l,o[3]])}return ns=n,P1=fa,xm(!0),Io.clear(),or.postMessage({use:e,faces:t,lang:document.documentElement?.lang||""}),!0}function A0(){if(gt.size===0||V||Q!==0||!D2())return;let e=[],t=[],r=0;const n=()=>{if(e.length===0)return;const l=k2++;Mc.set(l,{gen:fa,under:So,sc:oe,list:e}),T0.set(l,r),R0+=r;for(const{key:s,kind:c,probe:u}of e)u?Io.set(c,l):Br.set(s,l);or.postMessage({id:l,sc:oe,glyphs:t}),e=[],t=[],r=0},a=(l,s,c,u)=>{const d=M2(s),m=l>>>26&7;(e.length>=R2||r>0&&r+d>A2)&&n(),r+=d,e.push({key:l,e:s,kind:c,probe:u}),t.push([s.c,Ni(s.size,s.weight,s.style),Ni(s.size*oe,s.weight,s.style),m<4?A1(m):0,Do(s.style)>0])},o=new Set;for(const l of gt){if(ir.size+Br.size+e.length>=u1||R0+r>tm)break;const s=ua[l&67108863];if(!s||D1(s)){gt.delete(l);continue}if(!S2(s.c)||s.style&32&&b0(s.c)&&!om(s.style))continue;const c=F2(s),u=Io.get(c);u!==!1&&(u===void 0&&!o.has(c)&&(o.add(c),a(0,{c:L2[c.at(-1)]||s.c,size:s.size,weight:s.weight,style:s.style,bgen:-1},c,!0)),gt.delete(l),a(l,s,c,!1))}n()}function P2({id:e,meta:t,px:r,failed:n}){if(n){bm();return}if(!or)return;R0-=T0.get(e),T0.delete(e);const a=Mc.get(e);if(!a){A0(),Ao();return}if(a.gen===fa&&a.sc===oe&&a.under===So&&gm()){let o=0;a.list.forEach(({key:l,e:s,kind:c,probe:u},d)=>{const[m,h,p,_,E,...x]=t.slice(d*9,d*9+9),g=m*h*4,w=a.sc,b=o;if(o+=g,!u&&(Br.get(l)!==e||Io.get(c)!==!0))return;M1(s);const y=m===0?E<0?E0:{empty:!0,bytes:0,scanned:E}:{empty:!1,key:l,img:new ImageData(r.slice(b,o),m,h),pw:m,ph:h,color:0,scanned:E,w:m/w,h:h/w,ox:p/w,oy:_/w,bytes:g},R=s.bl===x[0]&&s.br===x[1]&&s.ba===x[2]&&s.bd===x[3]&&(!u||C2(pm(s,0,!0),y));if(u||!R){Io.set(c,R);return}Br.delete(l),L1(l,s,y,ns)})}C1(e,!0),A0(),No(0),Ao()}const C2=(e,t)=>e.empty!==t.empty||e.scanned!==t.scanned?!1:e.empty?!0:e.pw===t.pw&&e.ph===t.ph&&e.ox===t.ox&&e.oy===t.oy&&e.img.data.every((r,n)=>r===t.img.data[n]);function U1(){const e=gt.values().next().value;gt.delete(e);const t=ua[e&67108863];return!t||ir.has(e)||D1(t)?!1:(L1(e,t,pm(t,e,!0)),!0)}function U2(e){if(gt.size===0||V||Q!==0||Fr||St||bt||ye&&!Dr())return;const t=e+Wc*Yb;for(;gt.size!==0&&performance.now()<t;)U1();Ao()}function N2(e){if(Fo=0,V)return;if(typeof document<"u"&&document.hidden){y2();return}const t=performance.now();if(A0(),E2(t)){No(d1);return}let r=0;for(;r<Kb&&gt.size!==0&&performance.now()-t<Hb&&(!e||e.timeRemaining()>=Vb);)U1()&&r++;No(r===0?d1:0),Ao()}v.glyphAheadStats=()=>({entries:ir.size,bytes:Yl,queued:gt.size,idle:Fo!==0,timer:Lo!==0});const N1=(e,t,r,n,a,o)=>{if(!t||e.isContextLost()===!0)return!1;const l=Math.floor(n/4096);e.bindTexture(e.TEXTURE_2D_ARRAY,t);const s="unpackColorSpace"in e&&e.unpackColorSpace!=="srgb",c=s?e.unpackColorSpace:null;if(s)try{e.unpackColorSpace="srgb"}catch{}o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let u=!0;try{e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,r,n-l*4096,l,ze.pw,ze.ph,1,e.RGBA,e.UNSIGNED_BYTE,a)}catch{u=!1}finally{if(o&&e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s)try{e.unpackColorSpace=c}catch{}}return u},wm=[],ym=()=>{Oi(),So++,v0=!1;const e=wm[Q]||(wm[Q]={inFrame:0,asked:!1});e.inFrame++,!e.asked&&(e.asked=!0,v.requestFrame())},I1=()=>{_m=!1;const e=wm[Q];e&&(e.inFrame||(e.asked=!1),e.inFrame=0)},B1=500;let O1=-1/0;const I2=()=>Rm().some(([e,t])=>e&&!e.isContextLost()&&!(t?t.atlasTex:ur)),G1=()=>{ym(),v.requestFrame()},Em=()=>{if(!I2())return;const e=performance.now();if(e-O1<B1){ih();return}O1=e;let t=!1;for(const[r,n]of Rm()){if(!r||r.isContextLost()||(n?n.atlasTex:ur))continue;const a=hf(r,dr);a&&(n?n.atlasTex=a:ur=a,t=!0)}t&&G1()};v.glyphPut=(e,t,r)=>{if(!ze||ze.key!==e)return!1;Em();const n=Math.floor(r/4096);if(n<0||n>=dr||t+ze.pw>4096||r-n*4096+ze.ph>4096)return ze=null,!1;if(te==="webgpu"){const u=ct()?rw(t,r,ze.img):!1,d=ze.pw,m=ze.ph;if(ze=null,!u)return ym(),!1;const h=Bt[n];return h[0]=Math.min(4096,Math.max(h[0],t+d)),h[1]=Math.min(4096,Math.max(h[1],r-n*4096+m)),!0}const a=!!ze.color;let o=N1(i,ur,t,r,ze.img,a);if(Fr)for(let u=0;u<He;u++){const d=J[u];u!==Q&&d&&!d.closed&&d.gl&&(N1(d.gl,d.atlasTex,t,r,ze.img,a)||(o=!1))}const l=ze.pw,s=ze.ph;if(ze=null,!o)return ym(),!1;const c=Bt[n];return c[0]=Math.min(4096,Math.max(c[0],t+l)),c[1]=Math.min(4096,Math.max(c[1],r-n*4096+s)),!0},v.glyphPicture=(e,t)=>{if(!ze||ze.key!==e)return!1;const r=ze.pw*ze.ph;if(t.length<r*4)return!1;const n=ze.img.data;for(let a=0;a<r*4;a+=4){const o=n[a+3];ze.color?(t[a]=Math.round(n[a]*o/255),t[a+1]=Math.round(n[a+1]*o/255),t[a+2]=Math.round(n[a+2]*o/255)):t[a]=t[a+1]=t[a+2]=o,t[a+3]=o}return!0};let Tm=null,z1=null,as=null;v.atlasPut=(e,t,r,n,a)=>{const o=Math.floor(t/4096);if(r<=0||n<=0||e<0||o<0||o>=dr||e+r>4096||t-o*4096+n>4096)return!1;const l=r*n;if(a.length<l)return!1;if(!as||l>as.length){let h=as?as.length:1024;for(;h<l;)h*=2;h>16777216&&(h=16777216),Tm=new ArrayBuffer(h*4),z1=new Uint8Array(Tm),as=new Uint32Array(Tm)}for(let m=0;m<l;m++)as[m]=(a[m]&255)*16843009>>>0;const s=z1.subarray(0,l*4);if(te==="webgpu"){if(!ct()||!nw(e,t,r,n,s))return!1;const m=Bt[o];return m[0]=Math.min(4096,Math.max(m[0],e+r)),m[1]=Math.min(4096,Math.max(m[1],t-o*4096+n)),!0}Em();const c=(m,h)=>{if(!h||m.isContextLost()===!0)return!1;m.bindTexture(m.TEXTURE_2D_ARRAY,h);try{m.texSubImage3D(m.TEXTURE_2D_ARRAY,0,e,t-o*4096,o,r,n,1,m.RGBA,m.UNSIGNED_BYTE,s)}catch{return!1}return!0};let u=c(i,ur);if(Fr)for(let m=0;m<He;m++){const h=J[m];m!==Q&&h&&!h.closed&&h.gl&&!c(h.gl,h.atlasTex)&&(u=!1)}if(!u)return!1;const d=Bt[o];return d[0]=Math.min(4096,Math.max(d[0],e+r)),d[1]=Math.min(4096,Math.max(d[1],t-o*4096+n)),!0};const Rm=()=>{const e=[[i,null]];if(Fr)for(let t=0;t<He;t++){const r=J[t];t!==Q&&r&&!r.closed&&r.gl&&e.push([r.gl,r])}return e};v.atlasPagesMost=e=>{if(e)return 1;const t=Math.floor(128*1024*1024/(4096*4096*4));return Math.min(Math.max(2,Math.min(32,t)),Y0)},v.atlasPagesNow=e=>e?1:dr,v.atlasPages=(e,t)=>{if(e)return t===1;if(t===dr)return!0;if(t<1||t>v.atlasPagesMost(!1))return!1;if(te==="webgpu"){if(!ct()||!aw(t))return!1;for(dr=t,Bt.length=Math.min(Bt.length,t);Bt.length<t;)Bt.push([0,0]);return!0}const r=Math.min(t,dr),n=[];let a=!0;for(const[l,s]of Rm()){if(!l||l.isContextLost())continue;const c=s?s.atlasTex:ur,u=hf(l,t);if(!u){a=!1;break}if(c&&r>0){const d=l.getParameter(l.READ_FRAMEBUFFER_BINDING),m=l.createFramebuffer();l.bindFramebuffer(l.READ_FRAMEBUFFER,m),l.bindTexture(l.TEXTURE_2D_ARRAY,u);for(let h=0;h<r;h++)l.framebufferTextureLayer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,c,0,h),l.copyTexSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,h,0,0,4096,4096);l.bindFramebuffer(l.READ_FRAMEBUFFER,d),l.deleteFramebuffer(m)}if(n.push([l,s,u,c]),l.getError()!==l.NO_ERROR){a=!1;break}}if(!a){for(const[l,,s]of n)l.deleteTexture(s);return!1}let o=!1;for(const[l,s,c,u]of n)s?s.atlasTex=c:ur=c,u?l.deleteTexture(u):o=!0;for(dr=t,Bt.length=Math.min(Bt.length,t);Bt.length<t;)Bt.push([0,0]);return o&&G1(),!0},window.__mbref={};let Za=null,Nn=null,cn=null;const q1=e=>"#"+(e&16777215).toString(16).padStart(6,"0");v.refBegin=(e,t,r,n)=>{Za=document.createElement("canvas"),Za.width=Math.round(e*r),Za.height=Math.round(t*r),Nn=Za.getContext("2d"),Nn.fillStyle=q1(n),Nn.fillRect(0,0,Za.width,Za.height),Nn.scale(r,r)},v.refText=(e,t,r,n,a,o,l,s)=>{for(let u=0;u<5;u++)s[u]=0;if(!Nn)return;Nn.font=Ni(t,r,n),Nn.fillStyle=q1(l),Nn.textBaseline="alphabetic",Nn.fillText(e,a,o);const c=Nn.measureText(e);s[0]=c.width,s[1]=-c.actualBoundingBoxLeft,s[2]=-c.actualBoundingBoxAscent,s[3]=c.actualBoundingBoxRight,s[4]=c.actualBoundingBoxDescent},v.refEnd=e=>Za?(window.__mbref[e]=Za.toDataURL("image/png"),Za=Nn=null,!0):!1,v.refFrame=e=>(cn=e,!0);let Bo=!1,ma=!1,ei=!1,is=0,M0=0,k0=20,pa=null,os=null;function B2(e){const t=Math.min(e.selectionStart||0,e.selectionEnd||0),r=e.value||"",n=r.lastIndexOf(`
`,t-1)+1,a=r.slice(n,t);if(!a)return 0;try{const o=Xn.getComputedStyle?.(e),l=o?o.font||`${o.fontStyle||"normal"} ${o.fontWeight||"400"} ${o.fontSize||"16px"} ${o.fontFamily||"sans-serif"}`:"16px sans-serif";if(os||(os=Ce.createElement("canvas")?.getContext?.("2d")||null),os&&typeof os.measureText=="function"){os.font=l;let s=a;if(a.includes("	")){s="";for(const c of a)s+=c==="	"?" ".repeat(8-s.length%8):c}return Math.round(os.measureText(s).width)}}catch{}return e.scrollLeft||0}let Gi="";function W1(e,t){const r=e.createElement("input");return r.id="ime-pw",r.type="password",r.setAttribute("autocomplete","off"),r.setAttribute("autocapitalize","off"),r.setAttribute("autocorrect","off"),r.setAttribute("spellcheck","false"),r.tabIndex=-1,r.style.cssText="position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;overflow:hidden;font-size:16px;caret-color:transparent;color:transparent;background:transparent;outline:none;pointer-events:none",t&&t.parentNode?t.parentNode.insertBefore(r,t.nextSibling):e.body.appendChild(r),r}const S0=()=>kc===4&&Ar?Ar:at,ls=e=>e!=null&&(e===at||Ar!=null&&e===Ar);v.setIme=(e,t,r,n,a,o,l,s)=>{Bo=e;const c=S0(),u=c===at?Ar:at;if(e&&ma&&Ce.activeElement===c?pa=[t,r,a]:(pa=null,is=t,M0=r,k0=a,c===at&&c.style.width&&(c.style.width=""),c.style.left=`${t}px`,c.style.top=`${r}px`,c.style.height=`${a}px`),u&&(u.value&&(u.value=""),Ce.activeElement===u&&(Sc=!0,u.blur(),Sc=!1)),e&&!ma){const d=c.value!==o||c.selectionStart!==l||c.selectionEnd!==s;c.value!==o&&(c.value=o),(c.selectionStart!==l||c.selectionEnd!==s)&&c.setSelectionRange(l,s),d&&typeof c.scrollWidth=="number"&&(l===0&&s===0?(c.scrollTop=0,c.scrollLeft=0):l===o.length&&s===o.length&&(c.scrollTop=c.scrollHeight,c.scrollLeft=c.scrollWidth)),Gi=o}e||(ma=!1,ei=!1,pa=null,at&&at.style&&(at.style.width=""),Ar&&Ar.value&&(Ar.value="",c===Ar&&(Gi="")),ls(Ce.activeElement)&&Ce.activeElement.blur()),e&&Ce.activeElement!==c&&c.focus({preventScroll:!0})};const X1=[{},{inputmode:"search",enterkeyhint:"search"},{inputmode:"url",enterkeyhint:"go",autocorrect:"off"},{inputmode:"numeric",enterkeyhint:"done",autocorrect:"off"},{autocorrect:"off"},{inputmode:"email",autocorrect:"off"},{autocorrect:"off"},{inputmode:"decimal",enterkeyhint:"done",autocorrect:"off"}];let kc=0,Sc=!1;v.imeAction=e=>{const t=X1[e]?e:0;if(t===kc)return;const r=S0();kc=t;const n=S0(),a=X1[t];for(const o of["inputmode","enterkeyhint","autocorrect"])a[o]?n.setAttribute(o,a[o]):n.removeAttribute(o);r!==n&&(ma=!1,ei=!1,pa=null,r&&r.style&&(r.style.width=""),r.value="",Gi=""),Ce.activeElement===r&&(ma=!1,ei=!1,pa=null,r&&r.style&&(r.style.width=""),Sc=!0,r.blur(),Sc=!1)};function O2(e,t,r){const n=Math.min(e.length,t.length);let a=t.length-r;if(a>e.length||!e.endsWith(t.slice(r)))for(a=0;a<n&&e[e.length-1-a]===t[t.length-1-a];)a++;let o=0;for(;o<n-a&&e[o]===t[o];)o++;return o>0&&(t.charCodeAt(o-1)&64512)===55296&&o--,a>0&&(t.charCodeAt(t.length-a)&64512)===56320&&a--,[o,e.length-a,t.slice(o,t.length-a)]}function F0(e){if(!Ta){const t=j.getBoundingClientRect();Ls=t.left,Ds=t.top,Ta=!0}return[e.clientX-Ls,e.clientY-Ds]}function Am(e){if(e&&e.view)return e.view;const t=e&&e.target&&e.target.ownerDocument;return t&&t.defaultView||null}function Mm(e,t){if(!t||t===window||!t.performance)return e;const r=t.performance.timeOrigin,n=performance.timeOrigin;return!Number.isFinite(r)||!Number.isFinite(n)?e:e+(r-n)}let ss=-1;function Or(e,t,r,n,a){if(V)return;const[o,l]=F0(t),s=t.timeStamp>0?t.timeStamp:n!==void 0?n:t.timeStamp;ss=s>0?Mm(s,a!==void 0?a:Am(t)):s,Xc&&e>=10&&Q===0&&(ss=fp=Math.max(ss,fp)),Yc=Math.max(Yc,ss);try{Ae.pointer(e,o,l,r)}finally{ss=-1}}const K1=()=>{const e=Xn.navigator||navigator,t=e.userAgentData&&e.userAgentData.platform||e.platform||"",r=e.userAgent||"";return/iphone|ipad|ipod/i.test(t)||/iphone|ipad|ipod/i.test(r)||/mac/i.test(t)&&e.maxTouchPoints>1};let cs=null;function H1(e=window,t=0){const r=(M,C,ne,P)=>M.addEventListener(C,S=>Me(t,()=>ne(S)),P),n=()=>!!Ae&&!V&&te!=="pending"&&te!=="none"&&(Ji||!Gc()||Rt),a=(M,C,ne,P)=>M.addEventListener(C,S=>Me(t,()=>{n()&&ne(S)}),P),o=a,l=(M,C)=>C?typeof M=="boolean"?{capture:M,signal:C}:M?{...M,signal:C}:{signal:C}:M,s=M=>M.pointerType==="touch",c=M=>(M.shiftKey?1:0)|(M.ctrlKey?2:0)|(M.altKey?4:0)|(M.metaKey?8:0),u=(M,C=!1)=>{gs=M,Ji&&Ae&&(C||M!==X0)&&Ae.key(0,M)};let d=null,m=null;r(e,"pointerdown",()=>{d=null,m=null},!0);const h=(M,C=null)=>(v.menuKept=!0,M(),d={kept:v.menuKept,pid:C},d.kept),p=(M,C)=>{const ne=P=>P.button===2||P.button===0&&P.ctrlKey&&ai()===8&&!s(P)?2:P.button===1?3:0;a(M,"pointerdown",P=>{P.preventDefault(),u(c(P));const S=M===j?j:Ka||M,I=P.pointerId|0,Y=ne(P);if(ut.set(I,{isTouch:s(P),el:S,btn:Y,clientX:P.clientX,clientY:P.clientY}),Us(),t===0&&Lr.delete(P.pointerId),d={kept:!0,pid:I},S&&typeof S.setPointerCapture=="function")try{S.setPointerCapture(P.pointerId)}catch{}s(P)?(Or(10,P,P.pointerId),K1()&&_p()):Y===2?h(()=>Or(0,P,2),I):(P.button===0||P.button===1)&&Or(0,P,Y),Bo&&S0().focus({preventScroll:!0})},l(void 0,C)),a(M,"pointermove",P=>{if(s(P)){if(t===0&&Lr.has(P.pointerId))return;const S=typeof P.getCoalescedEvents=="function"?P.getCoalescedEvents():null;if(S&&S.length>0)for(let I=0;I<S.length;I++)Or(I+1<S.length?14:11,S[I],P.pointerId,P.timeStamp,Am(P));else Or(11,P,P.pointerId)}else Or(1,P,0)},l(void 0,C)),Xc&&t===0&&a(M,"pointerrawupdate",P=>{!$t||!s(P)||!ut.has(P.pointerId|0)||(Lr.has(P.pointerId)||Lr.set(P.pointerId,{down:ut.get(P.pointerId|0),before:null,last:null,next:[],at:null,newest:-1,said:-1,past:!1}),jg(P))},l(void 0,C)),a(M,"pointerup",P=>{const S=P.pointerId|0,I=ut.get(S);if(ut.delete(S),Us(),oa(!0),t===0&&Lr.delete(P.pointerId),m===S){m=null;return}s(P)?(Or(12,P,P.pointerId),K1()&&_p()):P.button===0?Or(2,P,I&&I.btn===2?2:0):(P.button===1||P.button===2)&&Or(2,P,ne(P))},l(void 0,C)),a(M,"touchend",P=>{Bo&&P.cancelable&&P.preventDefault()},l({passive:!1},C)),a(M,"pointercancel",P=>(ut.delete(P.pointerId|0),Us(),oa(!0),t===0&&Lr.delete(P.pointerId),s(P)?Or(13,P,P.pointerId):Or(3,P,0)),l(void 0,C)),a(M,"pointerleave",P=>{const S=P.relatedTarget,I=S===j||S!=null&&(S===Ka||Dn.includes(S));P.pointerType==="mouse"&&!I&&Ae.pointer(7,-1,-1,0)},l(void 0,C)),r(M,"auxclick",P=>{P.button===1&&P.preventDefault()},l(void 0,C)),a(M,"wheel",P=>{const S=P.deltaMode===1?16:P.deltaMode===2?Dt:1,[I,Y]=F0(P),le=(P.shiftKey?1:0)|(P.ctrlKey?18:0)|(P.altKey?4:0)|(P.metaKey?8:0);Fe&&(Fe.wheelUntil=performance.now()+yi),p1=performance.now()+jb,v.wheelKept=!0,Ae.wheel(I,Y,P.deltaX*S,P.deltaY*S,(P.deltaMode===1?4:0)|le<<4),(!P.ctrlKey||v.wheelKept)&&P.preventDefault()},l({passive:!1},C))};cs=p;const _={Backspace:1,Delete:2,ArrowLeft:3,ArrowRight:4,ArrowUp:5,ArrowDown:6,Enter:7,Home:8,End:9,PageUp:15,PageDown:16,Escape:17,Tab:18,ContextMenu:54},E={Insert:41,F1:42,F2:43,F3:44,F4:45,F5:46,F6:47,F7:48,F8:49,F9:50,F10:51,F11:52,F12:53,ContextMenu:54},x=M=>/^Key[A-Z]$/.test(M)?M.slice(3).toLowerCase():/^Digit[0-9]$/.test(M)?M.slice(5):{Space:" ",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backquote:"`"}[M]||"",g=new Set(["r","w","t","n","l","q","v"]),w=new Set(["Shift","Control","Alt","Meta","OS"]),b=new Set(["Shift","Control","Alt","Meta","OS","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock"]),y=new Set(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight","OSLeft","OSRight","CapsLock","NumLock","ScrollLock","Fn"]),R=new Map;Wm.set(t,R);const T=new Map,A=M=>{w.has(M.key)&&u(c(M),!0)};a(e,"keydown",M=>{if((M.key==="Meta"||M.key==="OS")&&ai()===8){for(const C of R.values())C.meta=!0;for(const C of T.values())C.meta=!0}else if(!b.has(M.key)&&!y.has(M.code)){const C=M.code||M.key;C&&(R.set(C,{meta:!!M.metaKey}),qm=qm+1&2147483647)}A(M)},!0),a(e,"keyup",A,!0);const k=M=>ve?.(dx,0,M?1:0),F=(M,C,ne)=>{C&&M&&T.set(M.code||M.key,{code:C,meta:!!M.metaKey}),Ae.key(C,ne)};let L=!0,N=null;const $=(M,C,ne)=>{L=h(()=>F(M,C,ne)),N=d,L&&M.preventDefault()},z=M=>!!M?.closest?.("#a11y"),X=M=>!ls(M)&&!z(M)&&(!!M?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(M?.tagName)),G=(M,C)=>{Ae.key(M,C),ve?.(tf,M,C)},W=()=>{if(R.clear(),k(!1),T.size){const M=[...T.values()];T.clear();for(const C of M)ve?.(tf,C.code,0)}u(0,!0)};a(e,"keyup",M=>{if(M.key==="Meta"||M.key==="OS"){if(ai()===8)for(const[P,S]of R)S.meta&&R.delete(P)}else{const P=M.code||M.key;P&&R.delete(P)}if(M.code==="Space"&&k(!1),M.isComposing||M.keyCode===229)return;if(M.key==="Meta"||M.key==="OS"){if(ai()===8){const P=c(M),S=[];for(const[I,Y]of T)Y.meta&&(T.delete(I),S.push(Y.code));for(const I of S)ve?.(tf,I,P)}return}const C=M.code||M.key;if(M.key==="ContextMenu"&&L&&!X(M.target)&&M.preventDefault(),N&&(M.key==="ContextMenu"||M.key==="F10")){const P=N;N=null,e.setTimeout(()=>Me(t,()=>{d===P&&(d=null)}),100)}const ne=T.get(C);ne&&(T.delete(C),ve?.(tf,ne.code,c(M)))},!0),r(e,"contextmenu",M=>{if(M.defaultPrevented||X(M.target))return;const C=d;if(d=null,ut.size>(C&&ut.has(C.pid)?1:0)||(C?C.kept:z(M.target))){M.preventDefault();return}if(!C)return;const P=C.pid===null?void 0:ut.get(C.pid);if(P){ut.delete(C.pid),oa(!0),m=C.pid;try{P.el.releasePointerCapture(C.pid)}catch{}Or(3,M,0)}W()}),r(e,"blur",()=>{d=null,W()});let q=0,H=!1,O=NaN,K=NaN,re=null;const ue=M=>{const C=M.dataTransfer&&M.dataTransfer.types;return C?typeof C.contains=="function"&&!Array.isArray(C)?C.contains("Files"):Array.from(C).includes("Files"):!1},ce=M=>{M.wid=t,v.post("invar.drop",JSON.stringify(M),null)},se=M=>{H=!0;const[C,ne]=F0(M);if(C===O&&ne===K)return;O=C,K=ne;const P=JSON.stringify({type:"over",x:C,y:ne,wid:t});if(re&&Qt.length>0&&Qt[Qt.length-1]===re){re[1]=P,re[3]=ef("invar.drop")+ef(P);return}const S=Qt.length;v.post("invar.drop",P,null),re=Qt.length===S+1?Qt[S]:null},Ee=M=>{const C=H;q=0,H=!1,O=NaN,K=NaN,re=null,C&&M&&ce({type:"left"})};r(e,"dragenter",M=>{ue(M)&&(M.preventDefault(),q++,se(M))}),r(e,"dragover",M=>{if(ue(M)){if(M.preventDefault(),M.dataTransfer)try{M.dataTransfer.dropEffect="copy"}catch{}se(M)}}),r(e,"dragleave",M=>{H&&(q=Math.max(0,q-1),q===0&&Ee(!0))}),r(e,"drop",M=>{if(!ue(M)){Ee(!0);return}M.preventDefault(),Ee(!1);const[C,ne]=F0(M),P=v.dropFiles(M.dataTransfer);P>0?ce({type:"drop",x:C,y:ne,pick:P,paths:[]}):ce({type:"left"})}),r(e,"blur",()=>Ee(!0)),r(e,"pagehide",()=>{R.clear(),Wm.delete(t)}),r(Ce,"visibilitychange",()=>{Ce.hidden&&W()});const _e=M=>ai()===8?M.metaKey:M.ctrlKey,de=(M,C)=>_e(M)&&(g.has(C)&&!(C==="l"&&M.shiftKey)||!M.altKey&&!(M.ctrlKey&&M.metaKey)&&["+","=","-","0"].includes(C)),fe=M=>{if(ai()!==8||!M.ctrlKey||M.metaKey)return 0;const C=/^[a-z]$/i.test(M.key)?M.key.toLowerCase():/^Key[A-Z]$/.test(M.code)?M.code.slice(3).toLowerCase():M.key;return M.altKey?{b:20,f:21}[C]||0:M.shiftKey&&!["a","b","e","f","n","p","v","ArrowLeft","ArrowRight"].includes(C)?0:{a:24,b:3,d:2,e:25,f:4,h:1,k:35,n:6,p:5,v:16,ArrowLeft:22,ArrowRight:23,ArrowUp:15,ArrowDown:16}[C]||0},me=[at,Ar].filter(Boolean);for(const M of me)o(M,"keydown",C=>{if(C.isComposing||C.keyCode===229)return;const ne=c(C);if(Hi&&E[C.key]){const I=E[C.key];if(I===54||I===51&&ne===1){$(C,I,ne);return}F(C,I,ne),C.preventDefault();return}if(Hi&&(C.metaKey||C.ctrlKey||C.altKey)&&!_[C.key]){if(C.getModifierState?.("AltGraph")&&!C.metaKey)return;const Y=C.key.length===1&&C.key.charCodeAt(0)>=32&&C.key.charCodeAt(0)<127?C.key.toLowerCase():x(C.code);Y&&!de(C,Y)&&(F(C,1e3+Y.charCodeAt(0),ne),C.preventDefault());return}if(!Hi&&ai()===8&&C.ctrlKey&&!C.altKey&&!C.metaKey&&!C.shiftKey&&C.key.toLowerCase()==="o"){F(C,7,1),Ae.key(3,0),C.preventDefault();return}const P=!Hi&&fe(C);if(P){F(C,P,C.shiftKey?1:0),C.preventDefault();return}if((C.metaKey||C.ctrlKey)&&!_[C.key]){const I=C.key.toLowerCase(),Y=_e(C)?{a:12,c:13,x:14}[I]:void 0;Y?(F(C,Y,ne),C.preventDefault()):I.length===1&&!de(C,I)&&(F(C,1e3+I.charCodeAt(0),ne),C.preventDefault());return}if(!Hi&&C.key==="F10"&&ne===1){$(C,51,ne);return}const S=_[C.key];if(S===54){$(C,S,ne);return}S&&(F(C,S,ne),C.preventDefault())});a(e,"keydown",M=>{const C=M===U0;if(C&&(U0=null),M.defaultPrevented&&!C||ls(M.target)||Bo||M.isComposing||M.keyCode===229||M.target?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(M.target?.tagName)||!Hi&&M.altKey&&!M.shiftKey&&!M.ctrlKey&&!M.metaKey&&M.key==="ArrowLeft"&&lg(M))return;const ne=c(M);if(!Hi&&M.key==="F10"&&ne===1){$(M,51,ne);return}const P=_[M.key];if(P===54){$(M,P,ne);return}if(P){F(M,P,ne),M.preventDefault();return}const S=M.key.length===1?M.key.toLowerCase():"";if(!S||de(M,S))return;M.code==="Space"&&!M.repeat&&k(!0);const I=_e(M)?{a:12,c:13,x:14}[S]:void 0;F(M,I??1e3+S.charCodeAt(0),ne),M.preventDefault()}),a(e,"mouseup",M=>{M.button===3&&lg(M)});for(const M of me)o(M,"input",C=>{if(C.isComposing||ma)return;const ne=Gi,P=M.value;Gi=P;const[S,I,Y]=O2(ne,P,M.selectionStart);if(S===I&&Y===`
`){G(7,0);return}I>S&&Ae.text(3,"",S,I),(I>S||Y)&&Ae.text(0,Y,0,0)});for(const M of me)r(M,"blur",()=>{!Sc&&Bo&&I0()>0&&!ls(Ce.activeElement)&&(Ae.text(7,"",0,0),v.requestFrame())});const xt=M=>{const C=[...M.clipboardData?.files||[]];if(C.length)Xm={files:C,text:M.clipboardData.getData("text/plain")||""},G(1118,ai());else{const ne=M.clipboardData?.getData("text/plain")||"";if(ne&&ls(M.target))Ae.text(0,ne,0,0);else if(ne)return}M.preventDefault()};for(const M of me)o(M,"paste",xt);a(e,"paste",M=>{ls(M.target)||xt(M)});for(const M of me)o(M,"compositionstart",()=>{if(ma=!0,ei=!1,pa=null,M===at){const C=B2(M),ne=Math.max(M.scrollWidth||0,C)+1024;M.style.left=`${is-C}px`,M.style.width=`${ne}px`,M.scrollLeft=0}}),o(M,"compositionupdate",C=>{const ne=C.data||"";ne&&(ei=!0),Ae.text(1,ne,ne.length,0)});for(const M of me)o(M,"compositionend",C=>{const ne=ei;ma=!1,ei=!1;const P=pa;if(pa=null,M===at&&(M.style.width=""),P&&(C.data||!ne)){const[S,I,Y]=P;is=S,M0=I,k0=Y,M.style.left=`${S}px`,M.style.top=`${I}px`,M.style.height=`${Y}px`}else M===at&&(M.style.left=`${is}px`);Gi=M.value,Ae.text(1,"",0,0),C.data&&Ae.text(0,C.data,0,0)});const Ie=()=>Me(t,()=>{Jo=!0,Ta=!1,v.requestFrame()});r(e,"resize",Ie),r(e,"scroll",()=>{Ta=!1}),e.visualViewport&&(r(e.visualViewport,"resize",()=>{Ta=!1,v.requestFrame()}),r(e.visualViewport,"scroll",()=>{Ta=!1,v.requestFrame()}));const nt=e.ResizeObserver||(typeof ResizeObserver<"u"?ResizeObserver:void 0),sr=M=>{if(mr)try{mr.abort()}catch{}mr=typeof AbortController=="function"?new AbortController:null;const C=mr?mr.signal:void 0;if(pr){try{pr.disconnect()}catch{}pr=null}if(p(M,C),t===0){const ne=Vc.get(M)||M;ne.addEventListener("webglcontextlost",W2,l(void 0,C)),ne.addEventListener("webglcontextrestored",()=>Me(0,X2),l(void 0,C))}else M.addEventListener("webglcontextlost",ne=>{ne.preventDefault(),Me(t,gu)},l(void 0,C)),M.addEventListener("webglcontextrestored",()=>Me(t,()=>{Ei(),El(),Ut=-1,J[t]&&J[t].texs&&J[t].texs.clear(),zm(),v.requestFrame()}),l(void 0,C));nt&&(pr=new nt(Ie),pr.observe(M))};if(mi=sr,sr(j),e.matchMedia){let M;const C=()=>{M&&M.removeEventListener("change",ne),M=e.matchMedia(`(resolution: ${e.devicePixelRatio||1}dppx)`),M.addEventListener("change",ne)},ne=()=>{C(),v.requestFrame()};C()}}const G2=["default","pointer","text","ew-resize","ns-resize","grab","grabbing","crosshair","not-allowed","nwse-resize","nesw-resize"];v.setCursor=e=>{Ce.body.style.cursor=G2[e]||"default"},v.setSystemTip=e=>{const t=j||Ce.querySelector("canvas");t&&(e?t.getAttribute("title")!==e&&t.setAttribute("title",e):t.hasAttribute("title")&&t.removeAttribute("title"))},v.clipboardSet=e=>v.clipboardSetThen(e),v.clipboardSetThen=e=>{try{const t=navigator.clipboard?.writeText(e);return t?t.then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}},v.clipboardSetHtmlThen=(e,t)=>{const r=typeof e=="string"&&e.length>0,n=typeof t=="string"&&t.length>0;if(!r&&!n)return Promise.resolve(!1);const a=navigator.clipboard;if(!a)return Promise.resolve(!1);try{if(n&&a.write&&typeof ClipboardItem<"u"){const o={"text/html":new Blob([t],{type:"text/html"})};return r&&(o["text/plain"]=new Blob([e],{type:"text/plain"})),a.write([new ClipboardItem(o)]).then(()=>!0,()=>!1)}return r&&a.writeText?a.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};function V1(){try{return typeof navigator<"u"?navigator.clipboard:null}catch{return null}}function Y1(){try{return typeof ClipboardItem<"u"?ClipboardItem:null}catch{return null}}function j1(e){return!e||!e.length?null:e.length>=8&&e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?new Blob([e],{type:"image/png"}):typeof createImageBitmap!="function"?null:createImageBitmap(new Blob([e])).then(r=>{try{const n=r.width,a=r.height;if(!(n>0&&a>0))throw new Error("empty picture");if(typeof OffscreenCanvas<"u"){const s=new OffscreenCanvas(n,a),c=s.getContext("2d");if(!c)throw new Error("no 2d context");return c.drawImage(r,0,0),s.convertToBlob({type:"image/png"})}const o=document.createElement("canvas");o.width=n,o.height=a;const l=o.getContext("2d");if(!l)throw new Error("no 2d context");return l.drawImage(r,0,0),new Promise((s,c)=>o.toBlob(u=>u?s(u):c(new Error("no PNG")),"image/png"))}finally{r.close?.()}})}v.clipboardImageThen=e=>{const t=V1(),r=Y1();if(!e||!e.length||!t||!t.write||!r)return Promise.resolve(!1);try{const n=j1(e);return n?t.write([new r({"image/png":n})]).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let km=0;const zi=new Map;function $1(){if(!zi.size)return;const e=Array.from(zi.values());zi.clear();for(const t of e)t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("stopped")))}v.clipboardImageBegin=e=>{if(V)return 0;const t=V1(),r=Y1();if(!t||!t.write||!r)return 0;let n,a;const o=new Promise((d,m)=>{n=d,a=m});o.catch(()=>{});const l=km=km>=1073741823?1:km+1,s={resolveBlob:n,rejectBlob:a,finishCalled:!1,blobSettled:!1,cancelled:!1,doneFired:!1,onDone:typeof e=="function"?e:null},c=d=>{if(s.doneFired||s.cancelled||V)return;s.doneFired=!0,zi.delete(l),s.blobSettled||(s.blobSettled=!0,s.rejectBlob(new Error(d?"write settled early":"write rejected")));const m=s.onDone;s.onDone=null,m&&m(d===!0)};let u;try{u=t.write([new r({"image/png":o})])}catch(d){return s.cancelled=!0,s.blobSettled=!0,s.onDone=null,a(d),0}return zi.set(l,s),Promise.resolve(u).then(()=>c(!0),()=>c(!1)),l},v.clipboardImageFinish=(e,t)=>{const r=zi.get(e);if(!(!r||r.cancelled||r.finishCalled||r.blobSettled||V)){r.finishCalled=!0;try{const n=j1(t);if(!n){r.blobSettled=!0,r.rejectBlob(new Error("empty or invalid image"));return}if(typeof n.then=="function"){n.then(a=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.resolveBlob(a))},a=>{r.cancelled||V||r.blobSettled||(r.blobSettled=!0,r.rejectBlob(a))});return}r.blobSettled=!0,r.resolveBlob(n)}catch(n){r.blobSettled||(r.blobSettled=!0,r.rejectBlob(n))}}},v.clipboardImageCancel=e=>{const t=zi.get(e);t&&(zi.delete(e),t.cancelled=!0,t.onDone=null,t.blobSettled||(t.blobSettled=!0,t.rejectBlob(new Error("cancelled"))))};let lr=null,Q1=[];v.textMenuOwn=e=>{Q1=e?e.split(`
`).slice(0,8):[]},v.textMenu=(e,t,r,n,a,o)=>{if(!e){lr&&(lr.remove(),lr=null);return}if(!lr){lr=document.createElement("div"),lr.style.cssText="position:fixed;z-index:10;display:flex;gap:2px;padding:4px;border-radius:999px;background:#2c2c2e;box-shadow:0 4px 16px rgba(0,0,0,.25);font:500 14px system-ui,sans-serif;transform:translate(-50%,0);touch-action:none;user-select:none;-webkit-user-select:none";for(const d of["pointerdown","pointerup","touchstart","touchend","mousedown","mouseup"])lr.addEventListener(d,m=>m.stopPropagation());document.body.append(lr)}const l=(navigator.language||"").toLowerCase().startsWith("zh"),s=[[1,l?"\u526A\u5207":"Cut",()=>Ae.key(14,0)],[2,l?"\u590D\u5236":"Copy",()=>Ae.key(13,0)],[4,l?"\u7C98\u8D34":"Paste",()=>tapKey(1118,ai())],[8,l?"\u5168\u9009":"Select all",()=>Ae.key(12,0)],...Q1.map((d,m)=>[64,d,()=>Ae.key(60+m,0)])];lr.replaceChildren();for(const[d,m,h]of s){if(!(o&d)||!m)continue;const p=document.createElement("button");p.textContent=m,p.style.cssText="border:0;background:none;color:#fff;font:inherit;padding:6px 12px;border-radius:999px;cursor:pointer",p.addEventListener("click",_=>{_.stopPropagation(),lr&&(lr.remove(),lr=null),h(),v.requestFrame()}),lr.append(p)}const c=j.getBoundingClientRect(),u=r-48;lr.style.left=c.left+t+n/2+"px",lr.style.top=c.top+(u>=8?u:r+a+12)+"px"};const J1=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;v.wordAt=(e,t)=>{if(!J1)return-1;const r=J1.segment(e).containing(t);return r?r.index*4294967296+r.index+r.segment.length:-1},v.openUrl=e=>(window.__opened=(window.__opened||[]).concat([e]),typeof e=="string"&&/^(?:mailto|tel):/i.test(e)?(window.location.assign(e),!0):(window.open(e,"_blank","noopener"),!0)),v.log=e=>{console.log(e);const t=window.__logs;t.push(e),t.length>ep&&t.splice(0,t.length-ep)},v.benchMode=()=>Number(q0.get("bench")||0),v.exit=e=>{window.__done=e,document.title="DONE "+e},v.eventTime=()=>ss;const Sm=new Map,qi=new Map,L0=[];let ti=0,Ke=0,Wi=!1,Xi=!1;function Fm(e){!_r||!_r.u||!_r.u.u_gamut||_r.gamutSent!==e&&(i.uniform1f(_r.u.u_gamut,e),_r.gamutSent=e)}function Z1(e,t,r){let n=Ke?1:0;if(e>0&&t){let a;if(r!==void 0)a=r?1:0;else if(e<=Xe)a=t.gamutP3?1:0;else if(t.gamutP3!==void 0)a=t.gamutP3?1:0;else return n;a&&!Ke?n|=2:!a&&Ke&&(n|=4)}return n}function z2(e){const t=e||(typeof window<"u"?window:null);try{return!!(t&&typeof t.matchMedia=="function"&&t.matchMedia("(color-gamut: p3)").matches)}catch{return!1}}function Oo(){const e=Ke,r=ti===1&&z2(Xn||(typeof window<"u"?window:null))?1:0;if(ct()&&Re&&Re.ctx&&ge&&ge.device&&!ge.lost){if((r?!Xi:Xi)||Ke!==r){const n=o=>{const l={device:ge.device,format:ge.surfFmt,alphaMode:"premultiplied",usage:pg};return o&&(l.colorSpace=o),l};let a=!1;if(r)try{Re.ctx.configure(n("display-p3")),a=!0}catch{try{Re.ctx.configure(n())}catch{}}else try{Re.ctx.configure(n())}catch{}Xi=a,Ke=a?1:0,Ke!==e&&(wf(),Re.blPyCache=null,Re.cvOk=!1,Re.swapOk=!1,Re.solidBundle=null,rt=!0,v.requestFrame())}return}if(i&&!(i.isContextLost&&i.isContextLost())){if((r?!Wi:Wi)||Ke!==r){let n=!1;if(r){if("drawingBufferColorSpace"in i)try{i.drawingBufferColorSpace="display-p3",n=i.drawingBufferColorSpace==="display-p3"}catch{}if(n&&"unpackColorSpace"in i)try{i.unpackColorSpace="display-p3"}catch{}}else{if("drawingBufferColorSpace"in i)try{i.drawingBufferColorSpace="srgb"}catch{}if("unpackColorSpace"in i)try{i.unpackColorSpace="srgb"}catch{}}if(Wi=!!(r&&n),Ke=Wi?1:0,Ke!==e){if(Q!==0&&J[Q]&&J[Q].texs)for(const[a,o]of J[Q].texs)a>Er&&a<=ql&&o&&(o.gen=-1);wf(),xr=null,ft=!1,rt=!0,Tt++,v.requestFrame()}}return}Ke=0}function eg(){if(!J[0]){Oo();return}for(let e=0;e<He;e++){const t=J[e];!t||e!==0&&(t.closed||t.closing)||Me(e,Oo)}}let fs=null;function tg(e){if(!e||e.closed||e.closing||e.p3Unsub||ti!==1)return;const t=e.win;if(!(!t||typeof t.matchMedia!="function"))try{const r=t.matchMedia("(color-gamut: p3)");if(!r)return;const n=e.wid,a=()=>{ti===1&&!e.closed&&!e.closing&&Me(n,Oo)};typeof r.addEventListener=="function"?(r.addEventListener("change",a),e.p3Unsub=()=>{try{r.removeEventListener("change",a)}catch{}}):typeof r.addListener=="function"&&(r.addListener(a),e.p3Unsub=()=>{try{r.removeListener(a)}catch{}})}catch{}}function rg(e){if(!(!e||!e.p3Unsub)){try{e.p3Unsub()}catch{}e.p3Unsub=null}}function ng(){if(fs){try{fs()}catch{}fs=null}for(let e=1;e<He;e++)J[e]&&rg(J[e])}function q2(){if(ti!==1){ng();return}if(!fs&&typeof window<"u"&&typeof window.matchMedia=="function")try{const e=window.matchMedia("(color-gamut: p3)");if(e){const t=()=>{ti===1&&eg()};typeof e.addEventListener=="function"?(e.addEventListener("change",t),fs=()=>{try{e.removeEventListener("change",t)}catch{}}):typeof e.addListener=="function"&&(e.addListener(t),fs=()=>{try{e.removeListener(t)}catch{}})}}catch{}for(let e=1;e<He;e++){const t=J[e];t&&!t.closed&&!t.closing&&tg(t)}}v.setColorGamut=e=>{const t=e|0;return t!==0&&t!==1?!1:(ti=t,q2(),eg(),!0)},v.surfaceGamut=()=>Ke?1:0;const ag=e=>{if(typeof window>"u"||!window.matchMedia)return null;let t=Sm.get(e);if(!t&&(t=matchMedia(e),Sm.set(e,t),t)){const r=n=>{qi.set(e,!!(n&&"matches"in n?n.matches:t.matches)),v.requestFrame()};typeof t.addEventListener=="function"?(t.addEventListener("change",r),qi.set(e,!!t.matches),L0.push(()=>{try{t.removeEventListener("change",r)}catch{}})):typeof t.addListener=="function"&&(t.addListener(r),qi.set(e,!!t.matches),L0.push(()=>{try{t.removeListener(r)}catch{}}))}return t};var ig=()=>{for(const e of L0)e();L0.length=0,Sm.clear(),qi.clear(),ng(),ti=0,Ke=0,Wi=!1,Xi=!1};if(v.mediaMatches=e=>{if(qi.has(e))return qi.get(e);const t=ag(e);return qi.has(e)?qi.get(e):!!(t&&t.matches)},v.reduceTransparency=()=>v.mediaMatches("(prefers-reduced-transparency: reduce)"),v.increaseContrast=()=>v.mediaMatches("(prefers-contrast: more)"),typeof window<"u"&&window.matchMedia)for(const e of["(prefers-color-scheme: dark)","(prefers-reduced-transparency: reduce)","(prefers-contrast: more)","(prefers-reduced-motion: reduce)","(any-pointer: coarse)","(any-pointer: fine)","(any-hover: hover)","(any-hover: none)","(pointer: fine)","(pointer: coarse)","(hover: hover)"])ag(e);v.gpuMs=()=>-1,v.memBytes=()=>performance.memory?performance.memory.usedJSHeapSize:0;let Lm=null,og=!1;v.setBack=e=>{Lm=e},v.backEnabled=e=>{og=e};const lg=e=>!Lm||!og?!1:(e.preventDefault(),Lm(2,0,1,0),!0);let us=null,ds=!1;const W2=e=>{e.preventDefault(),Df(!0),Me(0,gu),us&&requestAnimationFrame(()=>us.restoreContext())},X2=()=>{if(dr=1,Bt=[[0,0]],Fr)for(let e=0;e<He;e++){const t=J[e];e===Q||!t||t.closed||!t.gl||t.gl.isContextLost()||(t.atlasTex&&t.gl.deleteTexture(t.atlasTex),t.atlasTex=hf(t.gl,1),t.cvOk=!1,t.blPyCache=null)}Ei(),El(),ht.clear();for(const e of Sn.values())e.prog=null;fc=null,Ll=null,Dl=null,Pl=null,Cl=null,Ul=null,_t=null,Ut=-1,Nr();for(const e of Ht.values())e.tex=null,Hl(e);for(const[e,t]of je)t.state!==1&&!t.lostRecoverable&&!(t.state===0&&(t.bytes||t.blob||t.pdf))||(t.gen=(t.gen||0)+1,Object.assign(t,{state:0,tex:null,lostRecoverable:!1}),il.delete(Je+":"+e),C0(e),t.pdf?$d(e,t):d0(e,t.bytes||t.blob,t.maxPx));us=null,ds=!0,ve&&ve(uu,0,0),v.requestFrame()};v.drive=e=>et.drive(e);const K2=4*1024*1024;let U=null,B=0,Dm=42;const Tr=new Map;let sg=1;const cg=typeof TextDecoder<"u"?new TextDecoder:null,Pm=e=>{if(cg)return cg.decode(e);let t="";for(let r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return decodeURIComponent(escape(t))};let Go=null;function H2(){if(U)return Promise.resolve(U);if(Go)return Go;if(globalThis.__mbrender||typeof WebAssembly>"u"||typeof fetch>"u"||typeof URL>"u")return Promise.resolve(null);try{const e=Pc||location.href,t=new URL("ghostty-vt.wasm",e),r=new URL(e,location.href).search;return r&&(t.search=r),Go=fetch(t).then(n=>n.ok&&!(n.headers.get("content-type")||"").includes("text/html")?n.arrayBuffer():null).then(n=>{if(!n||n.byteLength<8)return null;const a=new Uint8Array(n,0,4);return a[0]!==0||a[1]!==97||a[2]!==115||a[3]!==109?null:WebAssembly.instantiate(n,{})}).then(n=>{if(!n)return null;const a=n.instance.exports,o=a.ghostty_alloc(0,4096);if(!o)return null;U=a,B=o;try{const l=a.ghostty_type_json(),s=new Uint8Array(a.memory.buffer);let c=l;for(;s[c]!==0;)c++;const d=JSON.parse(Pm(s.subarray(l,c)))?.types?.GhosttyCell?.bits?.wide?.lsb;typeof d=="number"&&(Dm=d)}catch{}return U}).then(n=>(n||(Go=null),n)).catch(()=>(Go=null,null)),Go}catch{return Go=null,Promise.resolve(null)}}function fg(e){const t=new DataView(U.memory.buffer),r=new Uint8Array(U.memory.buffer),n=B+440,a=l=>(t.setUint16(n,l,!0),r[n+2]=0,U.ghostty_terminal_get(e.term,30,n)===0&&r[n+2]!==0);let o=0;return a(1)&&(o|=1),a(2004)&&(o|=2),r[B]=0,U.ghostty_terminal_get(e.term,11,B)===0&&r[B]!==0&&(o|=4),t.setInt32(B,0,!0),U.ghostty_terminal_get(e.term,6,B)===0&&t.getInt32(B,!0)===1&&(o|=8),a(1007)&&(o|=16),a(1004)&&(o|=32),U.ghostty_terminal_get(e.term,31,B+112)===0&&(o|=64),r[B]=1,(U.ghostty_terminal_get(e.term,32,B)!==0||r[B]!==0)&&(o|=128),o}function ug(e,t){if(!U)return null;const r=e>0?e:1,n=t>0?t:1;if(U.ghostty_terminal_new(0,B,r,n)!==0)return null;const a=new DataView(U.memory.buffer).getUint32(B,!0);if(U.ghostty_render_state_new(0,B)!==0)return U.ghostty_terminal_free(a),null;const o=new DataView(U.memory.buffer).getUint32(B,!0);if(U.ghostty_render_state_row_iterator_new(0,B)!==0)return U.ghostty_render_state_free(o),U.ghostty_terminal_free(a),null;const l=new DataView(U.memory.buffer).getUint32(B,!0);if(U.ghostty_render_state_row_cells_new(0,B)!==0)return U.ghostty_render_state_row_iterator_free(l),U.ghostty_render_state_free(o),U.ghostty_terminal_free(a),null;const s=new DataView(U.memory.buffer).getUint32(B,!0);new DataView(U.memory.buffer).setUint32(B,K2,!0),U.ghostty_terminal_set(a,28,B);let c=0,u=0;return U.ghostty_mouse_encoder_new(0,B)===0&&(c=new DataView(U.memory.buffer).getUint32(B,!0),new Uint8Array(U.memory.buffer)[B]=1,U.ghostty_mouse_encoder_set(c,5,B)),U.ghostty_mouse_event_new(0,B)===0&&(u=new DataView(U.memory.buffer).getUint32(B,!0)),{term:a,render:o,rowIt:l,cells:s,mouse:c,mouseEv:u}}function dg(e,t){const r=t.length;if(r<=2816)new Uint8Array(U.memory.buffer).set(t,B+1280),U.ghostty_terminal_vt_write(e.term,B+1280,r);else{const n=U.ghostty_alloc(0,r);if(!n)return;new Uint8Array(U.memory.buffer).set(t,n),U.ghostty_terminal_vt_write(e.term,n,r),U.ghostty_free(0,n,r)}e.mouseSynced=!1}v.termOpen=(e,t)=>{const r=e>0?e:1,n=t>0?t:1;if(!U){const l=sg++,s={term:0,render:0,rowIt:0,cells:0,mouse:0,mouseEv:0,pending:!0,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)};return Tr.set(l,s),H2().then(c=>{const u=Tr.get(l);if(!u||!u.pending)return;const d=c?ug(u.initCols,u.initRows):null;if(!d){u.pending=!1,u.closed=!0,u.pendingOps.length=0,v.requestFrame();return}Object.assign(u,d),u.pending=!1;const m=u.pendingOps;u.pendingOps=[];for(let h=0;h<m.length;h++){const p=m[h];p.op==="write"?dg(u,p.data):p.op==="resize"?(U.ghostty_terminal_resize(u.term,p.cols,p.rows,p.cw,p.ch),u.mouseSynced=!1):p.op==="scroll"&&mg(u,p.kind,p.value)}v.requestFrame()}),l}const a=ug(r,n);if(!a)return 0;const o=sg++;return Tr.set(o,{...a,pending:!1,closed:!1,initCols:r,initRows:n,cols:r,rows:n,pendingOps:[],dragActive:!1,dragX0:0,dragY0:0,dragScreenX0:0,dragScreenY0:0,mouseSynced:!1,mouseButtons:0,buf:new Uint8Array(8192)}),o},v.termWrite=(e,t)=>{const r=Tr.get(e);if(!(!r||r.closed||!t||!t.length)){if(r.pending){r.pendingOps.push({op:"write",data:new Uint8Array(t)});return}U&&dg(r,t)}},v.termResize=(e,t,r,n,a)=>{const o=Tr.get(e);if(!o||o.closed)return;const l=t>0?t:1,s=r>0?r:1,c=n>0?n:8,u=a>0?a:16;if(o.pending){o.cols=l,o.rows=s,o.pendingOps.push({op:"resize",cols:l,rows:s,cw:c,ch:u});return}U&&(U.ghostty_terminal_resize(o.term,l,s,c,u),o.mouseSynced=!1)},v.termModes=e=>{const t=Tr.get(e);return t&&t.closed?-1:t&&!t.pending&&U?fg(t):0},v.termFrame=(e,t)=>{const r=Tr.get(e);if(!r||r.pending||r.closed||!U||U.ghostty_render_state_update(r.render,r.term)!==0)return new Uint8Array(0);let n=new DataView(U.memory.buffer),a=new Uint8Array(U.memory.buffer);t&1&&(n.setInt32(B,2,!0),U.ghostty_render_state_set(r.render,1,B)),U.ghostty_render_state_get(r.render,1,B);const o=n.getUint16(B,!0);U.ghostty_render_state_get(r.render,2,B);const l=n.getUint16(B,!0);U.ghostty_render_state_get(r.render,3,B);const s=n.getInt32(B,!0);a[B]=0,U.ghostty_render_state_get(r.render,11,B);const c=a[B]!==0;a[B]=0,U.ghostty_render_state_get(r.render,14,B);const u=a[B]!==0;a[B]=0,U.ghostty_render_state_get(r.render,12,B);const d=a[B]!==0;n.setInt32(B,1,!0),U.ghostty_render_state_get(r.render,10,B);const m=n.getInt32(B,!0);let h=0,p=0,_=!1;u&&(U.ghostty_render_state_get(r.render,15,B),h=n.getUint16(B,!0),U.ghostty_render_state_get(r.render,16,B),p=n.getUint16(B,!0),a[B]=0,U.ghostty_render_state_get(r.render,17,B),_=a[B]!==0);const E=U.ghostty_terminal_get(r.term,18,B)===0,x=E?a[B]:0,g=E?a[B+1]:0,w=E?a[B+2]:0,b=U.ghostty_terminal_get(r.term,19,B)===0,y=b?a[B]:0,R=b?a[B+1]:0,T=b?a[B+2]:0,A=U.ghostty_terminal_get(r.term,20,B)===0,k=A?a[B]:0,F=A?a[B+1]:0,L=A?a[B+2]:0;let N=0;c&&u&&(N|=1),d&&(N|=2),_&&(N|=4),A&&(N|=8),E&&(N|=16),b&&(N|=32);const $=fg(r);n=new DataView(U.memory.buffer),a=new Uint8Array(U.memory.buffer);const z=B+16;n.setBigUint64(z,0n,!0),n.setBigUint64(z+8,0n,!0),n.setBigUint64(z+16,0n,!0),U.ghostty_terminal_get(r.term,9,z);const X=Number(n.getBigUint64(z,!0)&0xffffffffn)>>>0,G=Number(n.getBigUint64(z+8,!0)&0xffffffffn)>>>0,W=Number(n.getBigUint64(z+16,!0)&0xffffffffn)>>>0;let q=r.buf,H=0;const O=nt=>{if(H+nt<=q.length)return;let sr=q.length*2;for(;sr<H+nt;)sr*=2;const M=new Uint8Array(sr);M.set(q.subarray(0,H)),q=r.buf=M},K=nt=>{O(1),q[H++]=nt&255},re=nt=>{O(2),q[H++]=nt&255,q[H++]=nt>>>8&255},ue=nt=>{O(4),q[H++]=nt&255,q[H++]=nt>>>8&255,q[H++]=nt>>>16&255,q[H++]=nt>>>24&255};K(1),K(s===2?2:s===1?1:0),re(o),re(l),re(h),re(p),K(m>=0&&m<=3?m:1),K(N),re($),K(x),K(g),K(w),K(y),K(R),K(T),K(k),K(F),K(L),K(0),ue(X),ue(G),ue(W);const ce=H;re(0),ue(0);let se=0,Ee=!1;const _e=B+512,de=B+256,fe=B+160,me=B+176,xt=B+192,Ie=BigInt(Dm);if(s!==0&&(n.setUint32(B,r.rowIt,!0),U.ghostty_render_state_get(r.render,4,B)===0))for(;U.ghostty_render_state_row_iterator_next_dirty(r.rowIt,B);){n=new DataView(U.memory.buffer),a=new Uint8Array(U.memory.buffer);const nt=n.getUint16(B,!0);n.setUint32(de,8,!0);let sr=65535,M=65535;U.ghostty_render_state_row_get(r.rowIt,4,de)===0&&(sr=n.getUint16(de+4,!0),M=n.getUint16(de+6,!0)),re(nt),re(sr),re(M);const C=H;re(0);let ne=0;if(n.setUint32(B,r.cells,!0),U.ghostty_render_state_row_get(r.rowIt,3,B)===0){let P=0;for(;U.ghostty_render_state_row_cells_next(r.cells);){const S=P++;let I=0;if(U.ghostty_render_state_row_cells_get(r.cells,1,B)===0){const Bn=n.getBigUint64(B,!0);I=Number(Bn>>Ie&3n)}if(I===2||I===3)continue;n.setUint32(me,xt,!0),n.setUint32(me+4,64,!0),n.setUint32(me+8,0,!0);let Y=U.ghostty_render_state_row_cells_get(r.cells,9,me)===0?n.getUint32(me+8,!0):0;Y===1&&a[xt]===32&&(Y=0),Y>64&&(Y=64),a.fill(0,fe,fe+16),U.ghostty_render_state_row_cells_get(r.cells,2,fe);const le=n.getUint16(fe+12,!0)&2047,he=U.ghostty_render_state_row_cells_get(r.cells,6,B)===0,ie=he?a[B]:0,be=he?a[B+1]:0,Ue=he?a[B+2]:0,ke=U.ghostty_render_state_row_cells_get(r.cells,5,B)===0,$e=ke?a[B]:0,De=ke?a[B+1]:0,cr=ke?a[B+2]:0;let ga=!1,Gr=0,In=0,fr=0;const zr=a[fe+8];if(zr===2)Gr=a[fe+9],In=a[fe+10],fr=a[fe+11],ga=!0;else if(zr===1&&(Ee||(Ee=U.ghostty_render_state_get(r.render,9,_e)===0),Ee)){const Bn=a[fe+9]*3;Gr=a[_e+Bn],In=a[_e+Bn+1],fr=a[_e+Bn+2],ga=!0}if(Y===0&&!ke&&(le&2e3)===0)continue;let yt=le;he&&(yt|=2048),ke&&(yt|=4096),ga&&(yt|=8192),re(S),K(I===1?2:1),K(Y),re(yt),he&&(K(ie),K(be),K(Ue)),ke&&(K($e),K(De),K(cr)),ga&&(K(Gr),K(In),K(fr)),Y>0&&(O(Y),q.set(a.subarray(xt,xt+Y),H),H+=Y),ne++}}q[C]=ne&255,q[C+1]=ne>>>8&255,se++}return U.ghostty_render_state_clean(r.render),q[ce]=se&255,q[ce+1]=se>>>8&255,q.slice(0,H)};function mg(e,t,r){const n=B+88,a=new DataView(U.memory.buffer);if(new Uint8Array(U.memory.buffer).fill(0,n,n+24),t===0)a.setInt32(n,2,!0),a.setInt32(n+8,r|0,!0);else if(t===1)a.setInt32(n,0,!0);else if(t===2)a.setInt32(n,1,!0);else if(t===3)a.setInt32(n,3,!0),a.setUint32(n+8,r>0?r>>>0:0,!0);else return;U.ghostty_terminal_scroll_viewport(e.term,n)}v.termScroll=(e,t,r)=>{const n=Tr.get(e);if(!(!n||n.closed)){if(n.pending){n.pendingOps.push({op:"scroll",kind:t,value:r});return}U&&mg(n,t,r)}},v.termSelect=(e,t,r,n,a,o)=>{const l=Tr.get(e);if(!l||l.pending||l.closed||!U)return 0;const s=B+112;if(t===0)return l.dragActive=!1,U.ghostty_terminal_set(l.term,22,0),0;if(t===4)return l.dragActive=!1,new Uint8Array(U.memory.buffer).fill(0,s,s+20),U.ghostty_terminal_select_all(l.term,s)===0&&U.ghostty_terminal_set(l.term,22,s)===0?1:0;const c=new DataView(U.memory.buffer),u=new Uint8Array(U.memory.buffer);U.ghostty_terminal_get(l.term,1,B);const d=Math.max(1,c.getUint16(B,!0));U.ghostty_terminal_get(l.term,2,B);const m=Math.max(1,c.getUint16(B,!0)),h=(y,R)=>y<=0?0:y>=R?R-1:y|0,p=h(r,d),_=h(n,m),E=h(a,d),x=h(o,m),g=B+40,w=B+64,b=B+136;if(u.fill(0,g,g+48),c.setInt32(g,1,!0),c.setUint16(g+8,p,!0),c.setUint32(g+12,_,!0),t===2||t===3)return l.dragActive=!1,u.fill(0,b,b+24),U.ghostty_terminal_grid_ref(l.term,g,b+4)!==0?0:(c.setUint32(b,t===2?20:24,!0),u.fill(0,s,s+20),(t===2?U.ghostty_terminal_select_word(l.term,b,s):U.ghostty_terminal_select_line(l.term,b,s))===0&&U.ghostty_terminal_set(l.term,22,s)===0?1:0);if(t===1){if(!l.dragActive||l.dragX0!==r||l.dragY0!==n){const y=B+16;c.setBigUint64(y+8,0n,!0),U.ghostty_terminal_get(l.term,9,y);const R=Number(c.getBigUint64(y+8,!0)&0xffffffffn)>>>0;l.dragX0=r,l.dragY0=n,l.dragScreenX0=p,l.dragScreenY0=R+_,l.dragActive=!0}return u.fill(0,g,g+48),c.setInt32(g,2,!0),c.setUint16(g+8,l.dragScreenX0,!0),c.setUint32(g+12,l.dragScreenY0>>>0,!0),c.setInt32(w,1,!0),c.setUint16(w+8,E,!0),c.setUint32(w+12,x,!0),u.fill(0,s,s+20),U.ghostty_terminal_grid_ref(l.term,g,s)!==0||U.ghostty_terminal_grid_ref(l.term,w,s+8)!==0?0:U.ghostty_terminal_set(l.term,22,s)===0?1:0}return 0};function V2(e,t){if(U.ghostty_render_state_update(e.render,e.term)!==0)return"";let r=new DataView(U.memory.buffer),n=new Uint8Array(U.memory.buffer);if(r.setUint32(B,e.rowIt,!0),U.ghostty_render_state_get(e.render,4,B)!==0)return"";const a=B+256,o=B+176,l=B+192,s=BigInt(Dm),c=[];for(;U.ghostty_render_state_row_iterator_next(e.rowIt);){r=new DataView(U.memory.buffer),n=new Uint8Array(U.memory.buffer);let u=0,d=65534;if(t){if(r.setUint32(a,8,!0),U.ghostty_render_state_row_get(e.rowIt,4,a)!==0)continue;u=r.getUint16(a+4,!0),d=r.getUint16(a+6,!0)}if(r.setUint32(B,e.cells,!0),U.ghostty_render_state_row_get(e.rowIt,3,B)!==0)continue;let m=0,h="";for(;U.ghostty_render_state_row_cells_next(e.cells);){const p=m++;if(p<u||p>d)continue;if(U.ghostty_render_state_row_cells_get(e.cells,1,B)===0){const E=Number(r.getBigUint64(B,!0)>>s&3n);if(E===2||E===3)continue}r.setUint32(o,l,!0),r.setUint32(o+4,64,!0),r.setUint32(o+8,0,!0);const _=U.ghostty_render_state_row_cells_get(e.cells,9,o)===0?r.getUint32(o+8,!0):0;h+=_>0?Pm(n.subarray(l,l+Math.min(_,64))):" "}c.push(h.replace(/ +$/,""))}for(;!t&&c.length>0&&c[c.length-1]==="";)c.pop();return c.join(`
`)}v.termText=(e,t)=>{const r=Tr.get(e);if(!r||r.pending||r.closed||!U)return"";const n=B+112;if(t!==0&&U.ghostty_terminal_get(r.term,31,n)!==0)return"";if(t!==0&&U.ghostty_formatter_terminal_new&&U.ghostty_formatter_terminal_new(0,B,r.term)===0){let a=new DataView(U.memory.buffer),o=new Uint8Array(U.memory.buffer);const l=a.getUint32(B,!0);o[B]=1,U.ghostty_formatter_set(l,3,B),U.ghostty_formatter_set(l,2,B),U.ghostty_formatter_set(l,4,n);let s="";if(U.ghostty_formatter_format_alloc(l,0,B,B+4)===0){a=new DataView(U.memory.buffer),o=new Uint8Array(U.memory.buffer);const c=a.getUint32(B,!0),u=a.getUint32(B+4,!0);c&&u&&(s=Pm(o.subarray(c,c+u))),U.ghostty_free(0,c,u)}return U.ghostty_formatter_free(l),s}return V2(r,t!==0)},v.termMouse=(e,t,r,n,a,o,l,s,c,u)=>{const d=Tr.get(e);if(!d||d.pending||d.closed||!U||!d.mouse||!d.mouseEv)return new Uint8Array(0);(t!==2||!d.mouseSynced)&&(U.ghostty_mouse_encoder_set_from_terminal(d.mouse,d.term),d.mouseSynced=!0),r>=1&&r<=3&&(t===0?d.mouseButtons|=1<<r:t===1&&(d.mouseButtons&=~(1<<r)));const m=new DataView(U.memory.buffer),h=new Uint8Array(U.memory.buffer);h[B]=d.mouseButtons!==0?1:0,U.ghostty_mouse_encoder_set(d.mouse,4,B);const p=B+264;h.fill(0,p,p+36),m.setUint32(p,36,!0),m.setUint32(p+4,l>0?l:1,!0),m.setUint32(p+8,s>0?s:1,!0),m.setUint32(p+12,c>0?c:1,!0),m.setUint32(p+16,u>0?u:1,!0),U.ghostty_mouse_encoder_set(d.mouse,3,p),U.ghostty_mouse_event_set_action(d.mouseEv,t===1?1:t===2?2:0),r>=1&&r<=11?U.ghostty_mouse_event_set_button(d.mouseEv,r):U.ghostty_mouse_event_clear_button(d.mouseEv),U.ghostty_mouse_event_set_mods(d.mouseEv,n&15);const _=B+432;m.setFloat32(_,a<0?0:a,!0),m.setFloat32(_+4,o<0?0:o,!0),U.ghostty_mouse_event_set_position(d.mouseEv,_);const E=B+304;if(m.setUint32(B,0,!0),U.ghostty_mouse_encoder_encode(d.mouse,d.mouseEv,E,128,B)!==0)return new Uint8Array(0);const x=new DataView(U.memory.buffer).getUint32(B,!0);return x?new Uint8Array(U.memory.buffer).slice(E,E+x):new Uint8Array(0)},v.termClose=e=>{const t=Tr.get(e);t&&(Tr.delete(e),!(t.pending||t.closed||!U)&&(t.mouseEv&&U.ghostty_mouse_event_free(t.mouseEv),t.mouse&&U.ghostty_mouse_encoder_free(t.mouse),U.ghostty_render_state_row_cells_free(t.cells),U.ghostty_render_state_row_iterator_free(t.rowIt),U.ghostty_render_state_free(t.render),U.ghostty_terminal_free(t.term),Tr.delete(e)))};const Rw=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_SRC:1,Aw=typeof GPUTextureUsage<"u"?GPUTextureUsage.COPY_DST:2,pg=typeof GPUTextureUsage<"u"?GPUTextureUsage.RENDER_ATTACHMENT:16,Cm=3;function Fc(e){if(e){ge&&ge.cancelPendingMipmap&&ge.cancelPendingMipmap(e);try{e.destroy()}catch{}}}const hg=["compileCoreShader","createWebGPUBackend","destroyWgpuWin","destroyWgpuDevice","wgpuUploadRgbaTexture","wgpuUploadBitmapTexture","wgpuUploadStream","wgpuPutGlyph","wgpuAtlasPut","wgpuAtlasResizePages","wgpuLayerRender","wgpuLayerReadRgbaAsync","wgpuSetupPopupWindow"];let We=null,Lc=null,Um=null,ms=null;function Rr(e){if(!(!e||e.__invarDestroyed)){e.__invarDestroyed=!0;try{e.destroy()}catch{}}}function Y2(e){if(We)return We;if(typeof e!="function")return null;let t=null;try{t=e(Z2())}catch{return null}if(!t||typeof t!="object")return null;for(let r=0;r<hg.length;r++)if(typeof t[hg[r]]!="function")return null;return We=t,We}function _g(e,t){typeof t=="function"&&(Rt||V||te==="webgl2"||te==="none"||Sr&&Sr.settled||(Um=e,Lc=t,Sr&&!Sr.settled&&typeof Sr.onCompanion=="function"&&Sr.onCompanion(e===Cm?{ok:!0,factory:t}:{ok:!1,reason:"wgpu-module-abi-mismatch"})))}if(v._registerWebGPUFactory=(e,t)=>{_g(e,t)},typeof globalThis<"u"&&globalThis.__invarPendingWebGPU){const e=globalThis.__invarPendingWebGPU;try{delete globalThis.__invarPendingWebGPU}catch{globalThis.__invarPendingWebGPU=null}e&&typeof e.factory=="function"&&_g(e.abi,e.factory)}function j2(){const e=typeof location<"u"&&location.href?String(location.href):"";let t=typeof location<"u"&&location.origin&&location.origin!=="null"?String(location.origin):"";if(!t&&e&&typeof URL=="function")try{const n=new URL(e).origin;n&&n!=="null"&&(t=n)}catch{}const r=typeof globalThis<"u"&&typeof globalThis.__invarWebgpuUrl=="string"?globalThis.__invarWebgpuUrl.trim():"";if(r){if(typeof URL!="function")return null;try{const n=e?new URL(r,e):new URL(r);return n.protocol!=="http:"&&n.protocol!=="https:"&&n.protocol!=="file:"||t&&n.origin!==t?null:n.href}catch{return null}}if(Pc&&typeof URL=="function")try{const n=e?new URL(Pc,e):new URL(Pc),a=new URL("./host_webgpu.js",n);return n.search&&(a.search=n.search),a.href}catch{}return"./host_webgpu.js"}function gg(e){if(!e)return!1;const t=e.maxTextureDimension2D||0,r=e.maxTextureArrayLayers||0,n=e.maxStorageBufferBindingSize||0,a=e.maxUniformBufferBindingSize||0,o=e.maxBufferSize||0;return t>=4096&&r>=2&&n>=65536&&a>=64&&o>=262144}function Nm(e,t){return e&&e.cpuPixelsOwned&&e.cpuPixels&&(Gt=Math.max(0,Gt-e.cpuPixels.byteLength),e.cpuPixels=null,e.cpuPixelsOwned=!1),Gt+t<=Og?(Gt+=t,"ok"):(e&&(e.state=0,e.lostRecoverable=!0),!Rt&&!V&&te==="webgpu"?(Me(0,()=>ha("wgpu-image-pixels-budget",!0)),"fallback"):"fail")}function ps(){if(ms){const t=ms;ms=null,t({cancelled:!0})}if(!Sr)return;const e=Sr;if(Sr=null,e.cancelled=!0,e.onCompanion=null,e.timer&&(clearTimeout(e.timer),e.timer=0),e.script&&(e.script.onload=null,e.script.onerror=null,e.script=null),e.device){const t=e.device;e.device=null,Rr(t)}!e.settled&&typeof e.settle=="function"&&e.settle({ok:!1,reason:"wgpu-cancelled"})}const $2=/llvmpipe|swiftshader|lavapipe|microsoft basic render/i;function D0(){try{const e=typeof navigator<"u"?navigator.gpu:null;return!e||typeof e.requestAdapter!="function"?null:e}catch{return null}}function Q2(e){if(!e)return!1;if(e.isFallbackAdapter===!0)return!0;const t=e.info;if(t&&typeof t=="object"){if(t.isFallbackAdapter===!0)return!0;const r=[t.vendor,t.architecture,t.device,t.description];for(let n=0;n<r.length;n++)if(typeof r[n]=="string"&&$2.test(r[n]))return!0}return!1}function xg(){if(Sr||Rt||V||!Gc())return Sr;const e=D0();if(!e)return null;const t=Number(v.env("INVAR_WEBGPU_TIMEOUT_MS")),r=Number.isFinite(t)&&t>0?t:3e3;let n=null;const a={settled:!1,cancelled:!1,timedOut:!1,timer:0,device:null,script:null,promise:null,settle:null,onCompanion:null};a.promise=new Promise(u=>{n=u}),a.settle=u=>{if(a.settled){u&&u.device&&Rr(u.device);return}if(a.settled=!0,a.onCompanion=null,a.timer&&(clearTimeout(a.timer),a.timer=0),a.script&&(a.script.onload=null,a.script.onerror=null,a.script=null),!u||!u.ok){if(a.device){const d=a.device;a.device=null,Rr(d)}u&&u.device&&Rr(u.device)}n(u)},a.promise.catch(()=>{}),Sr=a;let o=null,l=null,s=!1;const c=()=>{if(s||a.settled||a.cancelled||V||!o||!l)return;s=!0;let u=null;try{u=l.compileCoreShader(o.device)}catch{a.settle({ok:!1,reason:"wgpu-shader-compile-error"});return}Promise.resolve(u).then(d=>{if(!(a.settled||a.cancelled||V)){if(!d||!d.ok){a.settle({ok:!1,reason:d&&d.reason||"wgpu-shader-compile-error"});return}a.settle({ok:!0,adapter:o.adapter,device:o.device,coreMod:d.mod,surfFmt:o.surfFmt})}},()=>{a.settled||a.cancelled||V||a.settle({ok:!1,reason:"wgpu-shader-compile-error"})})};if(a.onCompanion=u=>{if(a.settled||a.cancelled||V)return;if(!u||!u.ok||typeof u.factory!="function"){a.settle({ok:!1,reason:u&&u.reason||"wgpu-module-load-error"});return}const d=Y2(u.factory);if(!d){a.settle({ok:!1,reason:"wgpu-module-load-error"});return}l=d,c()},a.timer=setTimeout(()=>{a.timedOut=!0,a.timer=0,a.settle({ok:!1,reason:"wgpu-timeout"})},r),Lc)a.onCompanion(Um===Cm?{ok:!0,factory:Lc}:{ok:!1,reason:"wgpu-module-abi-mismatch"});else if(typeof document>"u"||typeof document.createElement!="function")a.settle({ok:!1,reason:"wgpu-module-load-error"});else{const u=j2();if(!u)a.settle({ok:!1,reason:"wgpu-module-load-error"});else try{const d=document.createElement("script");a.script=d,d.async=!0,d.src=u,d.onload=()=>{a.settled||a.cancelled||V||(Lc?a.onCompanion(Um===Cm?{ok:!0,factory:Lc}:{ok:!1,reason:"wgpu-module-abi-mismatch"}):a.settle({ok:!1,reason:"wgpu-module-load-error"}))},d.onerror=()=>{a.settled||a.cancelled||V||a.settle({ok:!1,reason:"wgpu-module-load-error"})};const m=document.head||document.documentElement||document.body;!m||typeof m.appendChild!="function"?a.settle({ok:!1,reason:"wgpu-module-load-error"}):m.appendChild(d)}catch{a.settle({ok:!1,reason:"wgpu-module-load-error"})}}return!a.settled&&!a.cancelled&&!V&&(async()=>{try{let u=null;try{u=await e.requestAdapter({powerPreference:"high-performance"})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||V)return;if(!u)try{u=await e.requestAdapter({})}catch{a.settle({ok:!1,reason:"wgpu-adapter-error"});return}if(a.settled||a.cancelled||V)return;if(!u){a.settle({ok:!1,reason:"wgpu-no-adapter"});return}const d=eu();if((!d||d==="auto")&&Q2(u)){a.settle({ok:!1,reason:"wgpu-fallback-adapter"});return}if(u.limits&&!gg(u.limits)){a.settle({ok:!1,reason:"wgpu-limits-insufficient"});return}let m=null;try{m=await u.requestDevice()}catch{a.settle({ok:!1,reason:"wgpu-device-error"});return}if(a.settled||a.cancelled||V){Rr(m);return}if(!m){a.settle({ok:!1,reason:"wgpu-no-device"});return}if(a.device=m,m.limits&&!gg(m.limits)){a.settle({ok:!1,reason:"wgpu-device-limits-insufficient"});return}typeof m.addEventListener=="function"&&m.addEventListener("uncapturederror",p=>{const _=p&&p.error?String(p.error.message||p.error):"uncaptured WebGPU error";v.log("invar webgpu uncapturederror: "+_)});const h=typeof e.getPreferredCanvasFormat=="function"?e.getPreferredCanvasFormat():"bgra8unorm";o={adapter:u,device:m,surfFmt:h},c()}catch{a.settle({ok:!1,reason:"wgpu-probe-error"})}})().catch(()=>{a.settle({ok:!1,reason:"wgpu-probe-error"})}),a}function J2(e){try{const t=e.width|0,r=e.height|0;if(!(t>0&&r>0))return null;const n=typeof OffscreenCanvas<"u"?new OffscreenCanvas(t,r):document.createElement("canvas");n.width=t,n.height=r;const a=n.getContext("2d");if(!a)return null;a.drawImage(e,0,0);const l=a.getImageData(0,0,t,r).data,s=new Uint8Array(t*r*4);for(let c=0;c<s.length;c+=4){const u=l[c+3];u===255?(s[c]=l[c],s[c+1]=l[c+1],s[c+2]=l[c+2],s[c+3]=255):u===0?(s[c]=0,s[c+1]=0,s[c+2]=0,s[c+3]=0):(s[c]=(l[c]*u+127)/255|0,s[c+1]=(l[c+1]*u+127)/255|0,s[c+2]=(l[c+2]*u+127)/255|0,s[c+3]=u)}return s}catch{return null}}function Z2(){return{AD_MAX:pt,AD_PEAK_W:vf,ATLAS:4096,BLUR_LAYERS:_f,FRAME_SNAP_ID_MAX:t_,FRAME_SNAP_ID_MIN:e_,GLASS_SLOTS:Wr,H:v,INST:D,LAYER_TEX:Xe,MB_BLUR_2D_PX:gh,MB_BLUR_2D_SG:qu,MB_BLUR_7X7_SG:Wu,MB_WINS:He,MB_X4_SG:Js,STREAM_TEX:Er,VEIL_MAX:$n,VEIL_SETTLE_SEC:vh,VEIL_TAU:xh,adAdvanceCurMask:yh,adCollectAndMatch:wh,adFillUniforms:Hu,adFinalizeFrame:ju,adNextDt:Vu,bandOut:za,bareTextBox:Ho,blur2dLooks:Ih,blurDownsamplePlan:ll,blurParams:Ys,boxHits:xo,captureKeys:tr,closeGlassParts:nd,computeDonorPlan:Ff,customShaders:Sn,cut:Z,damageBounds:Ml,damageHits:oc,damagePinnedSlots:vo,destroyDeviceOnce:Rr,donorEligTids:Ga,fallbackToWebGL2:ha,finishPresent:Zf,frameBoxes:ic,frameIndex:Al,freeVideoPicture:Wl,gadBox:Zn,ggb:$s,glassIdleTick:yf,gmap:Mt,grabLevels:ad,grabOf:go,grabSame:qh,blurLayerBounds:Mf,blurBitsShiftEq:fh,grabShiftSame:Wh,grad:Gu,gshape:Ou,guvc:lt,images:je,inWin:Me,invalidateWgpuSurfaces:Zu,isRedundantClearRect:cd,isSimpleRect:cc,isWgpuActive:ct,applyCurrentWinColorGamut:Oo,colorGamutRequested:()=>ti===1,surfaceGamutP3:()=>Ke===1,layers:ht,liquidKindFor:sf,mbBands:Zh,meshExactInt:Fi,mipCount:Ks,outsideCut:ld,plainBlurBits:ch,plainClip:Ws,progLevelPx:Au,rememberCapture:lc,resetsGlassBinding:td,rtH:bn,rtScale:Wn,rtW:vn,shiftStretched:Af,shotAt:it,slotGone:ni,slotsForget:ri,slotsInvalidate:wf,slotsInvalidateLayer:uo,streams:Ht,rideNext:Lh,rideShown:Ch,takeParts:Sh,texSourceOf:wo,underSame:Hh,underShiftSame:Xh,underTake:id,veilAssign:Ku,views:xe,webglBackend:Tf,webglGlassLightAngle:Ah,webglRenderDirty:Mh,webglRenderScrollShift:kh,wins:J,withVideoPictures:z_,writeRefFrameDataUrl:Od,get activeBackendKind(){return te},set activeBackendKind(e){te=e},get adCurDt(){return pl},set adCurDt(e){pl=e},get adCurMask(){return Zr},set adCurMask(e){Zr=e},get adFrameSerial(){return Qr},set adFrameSerial(e){Qr=e},get adMode(){return vr},set adMode(e){vr=e},get adSameAgain(){return _l},set adSameAgain(e){_l=e},get adSettling(){return Oa},set adSettling(e){Oa=e},get adSlots(){return Ge},set adSlots(e){Ge=e},get adStreamsSeen(){return hl},set adStreamsSeen(e){hl=e},get adToldSame(){return gl},set adToldSame(e){gl=e},get atlasPagesN(){return dr},set atlasPagesN(e){dr=e},get canvas(){return j},set canvas(e){j=e},get cb(){return Ae},set cb(e){Ae=e},get contextAnew(){return ds},set contextAnew(e){ds=e},get cssH(){return Dt},set cssH(e){Dt=e},get cssW(){return jt},set cssW(e){jt=e},get curH(){return Hr},set curH(e){Hr=e},get curScale(){return qn},set curScale(e){qn=e},get curW(){return Kr},set curW(e){Kr=e},get cutOn(){return Ne},set cutOn(e){Ne=e},get deviceGen(){return Ft},set deviceGen(e){Ft=e},get dirty(){return Ct},set dirty(e){Ct=e},get dirtyTold(){return Wt},set dirtyTold(e){Wt=e},get dirtyWhole(){return rt},set dirtyWhole(e){rt=e},get donorOfBuf(){return kn},set donorOfBuf(e){kn=e},get donorPlanReady(){return Sl},set donorPlanReady(e){Sl=e},get dpr(){return oe},set dpr(e){e!==oe&&Oi(),oe=e},get drewMissing(){return er},set drewMissing(e){er=e},get f32(){return f},set f32(e){f=e},get f32Gen(){return ta},set f32Gen(e){ta=e},get fallbackLocked(){return Rt},set fallbackLocked(e){Rt=e},get fastRectOn(){return sc},set fastRectOn(e){sc=e},get firstFrameSubmitted(){return $m},set firstFrameSubmitted(e){$m=e},get gadN(){return wl},set gadN(e){wl=e},get glassDrawn(){return Si},set glassDrawn(e){Si=e},get glassLightAngle(){return en},set glassLightAngle(e){en=e},get glassSlotsClock(){return ul},set glassSlotsClock(e){ul=e},get gn(){return Qs},set gn(e){Qs=e},get gthrough(){return jn},set gthrough(e){jn=e},get lastB(){return bl},set lastB(e){bl=e},get lastG(){return vl},set lastG(e){vl=e},get lastKept(){return Jr},set lastKept(e){Jr=e},get lastN(){return ki},set lastN(e){ki=e},get lastR(){return xl},set lastR(e){xl=e},get missing(){return Mn},set missing(e){Mn=e},get refFrameName(){return cn},set refFrameName(e){cn=e},get renderBackend(){return et},set renderBackend(e){et=e},get rendering(){return ea},set rendering(e){ea=e},get shiftCh(){return Rl},set shiftCh(e){Rl=e},get shiftCw(){return Tl},set shiftCw(e){Tl=e},get shiftCx(){return mo},set shiftCx(e){mo=e},get shiftCy(){return po},set shiftCy(e){po=e},get shiftDxPx(){return ho},set shiftDxPx(e){ho=e},get shiftDyPx(){return _o},set shiftDyPx(e){_o=e},get shiftHas(){return br},set shiftHas(e){br=e},get stopped(){return V},set stopped(e){V=e},get streamShows(){return Ya},set streamShows(e){Ya=e},get stripsOn(){return Lf},set stripsOn(e){Lf=e},get underIdx(){return jr},set underIdx(e){jr=e},get underNowN(){return Pa},set underNowN(e){Pa=e},get underPicked(){return Ca},set underPicked(e){Ca=e},get underRows(){return wt},set underRows(e){wt=e},get underRowsN(){return dl},set underRowsN(e){dl=e},get veil(){return ee},set veil(e){ee=e},get videoPending(){return a0},set videoPending(e){a0=e},get wgpuFramePipelinesPending(){return Ic},set wgpuFramePipelinesPending(e){Ic=e},get wgpuLayerGen(){return Qm},set wgpuLayerGen(e){Qm=e},get wgpuPipelinesPending(){return Q0},set wgpuPipelinesPending(e){Q0=e},get wgpuState(){return ge},set wgpuState(e){ge=e},get wgpuWin(){return Re},set wgpuWin(e){Re=e},get winActive(){return Q},set winActive(e){Q=e}}}function ew(e){We&&We.destroyWgpuWin(e)}function P0(){We?We.destroyWgpuDevice():(Q0=0,Ic=0)}function vg(e,t,r){return We?We.wgpuUploadRgbaTexture(e,t,r):null}function tw(e){return We?We.wgpuUploadBitmapTexture(e):null}function bg(e,t=null){return We?We.wgpuUploadStream(e,t):!1}function rw(e,t,r){return We?We.wgpuPutGlyph(e,t,r):!1}function nw(e,t,r,n,a){return We?We.wgpuAtlasPut(e,t,r,n,a):!1}function aw(e){return We?We.wgpuAtlasResizePages(e):!1}function iw(e,t,r,n,a,o){return We?We.wgpuLayerRender(e,t,r,n,a,o):0}function wg(e){return We?We.wgpuLayerReadRgbaAsync(e):Promise.resolve(null)}function ow(e){return We?We.wgpuSetupPopupWindow(e):!1}function Im(e,t){const n=(t||Ce||document).createElement("canvas");if(e){if(e.id&&(n.id=e.id),e.className&&(n.className=e.className),e.style&&n.style&&(n.style.cssText=e.style.cssText||""),e.attributes)for(const a of[...e.attributes])a&&a.name&&a.name!=="style"&&a.name!=="id"&&a.name!=="class"&&n.setAttribute(a.name,a.value);n.width=e.width,n.height=e.height,e.parentNode&&typeof e.parentNode.replaceChild=="function"?e.parentNode.replaceChild(n,e):e.parentNode&&typeof e.parentNode.insertBefore=="function"&&(e.parentNode.insertBefore(n,e),typeof e.remove=="function"&&e.remove())}return n}function lw(){if(Hn&&(ou(Hn),Hn=0),Kn=!1,ol(),zs(),Mi){try{cancelAnimationFrame(Mi)}catch{}Mi=0}for(let e=1;e<He;e++){const t=J[e];if(!(!t||t.closed)){try{t.raf&&t.win.cancelAnimationFrame(t.raf)}catch{}if(t.raf=0,t.pending=!1,af(t.prewarmTimer,t.prewarmIsIdle),lf(t.shaderWaitRaf,t.win),t.adRaf){try{t.win.cancelAnimationFrame(t.adRaf)}catch{}t.adRaf=0}}}}function yg(e,t,r=!1,n=Q){if(t&&t.pointerLockElement===e&&typeof t.exitPointerLock=="function")try{t.exitPointerLock()}catch{}if(ut&&ut.size>0){const a=[...ut.entries()];ut.clear(),Lr.clear();const o=[];for(const[l,s]of a){if(s&&s.el&&typeof s.el.releasePointerCapture=="function")try{s.el.releasePointerCapture(l)}catch{}s&&s.isTouch?o.push([13,l]):o.push([3,0])}if(o.length>0&&Ae&&typeof Ae.pointer=="function"){const l=n>0?J[n]:null,s=()=>{if(!(V||!Ae||typeof Ae.pointer!="function"))for(let c=0;c<o.length&&!(V||!Ae||typeof Ae.pointer!="function"||n>0&&(J[n]!==l||!l||l.closed||l.closing));c++){const[u,d]=o[c];try{Ae.pointer(u,0,0,d)}catch{}}};r?queueMicrotask(()=>{V||n>0&&(J[n]!==l||!l||l.closed||l.closing)||Me(n,s)}):s()}}}function sw(e,t,r,n){if(!e||e.isContextLost&&e.isContextLost()||!(t>0&&r>0)||!n||n.byteLength<t*r*4)return null;Va(e);const a=e.createTexture();return a?(e.bindTexture(e.TEXTURE_2D,a),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,r,0,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.generateMipmap(e.TEXTURE_2D),e.isContextLost&&e.isContextLost()||yc(e)?(e.deleteTexture(a),null):a):null}function ha(e,t,r=!1){if(Rt||V)return!1;const n=te==="webgpu",a=!!(r||Vn);Rt=!0,Ft++,ps(),Df(!0,a),lw(),P0();const o=j;if(t&&o){if(yg(o,Ce,a,0),mr){try{mr.abort()}catch{}mr=null}if(pr){try{pr.disconnect()}catch{}pr=null}j=Im(o,Ce),J[0]&&(J[0].canvas=j)}Fs=!1,$0=!1,et=Tf,n&&(dr=1,Bt=[[0,0]]);try{Ei()}catch(l){return i=null,te="none",Pe=e+"+webgl2-failed",pi("none",Pe),v.stop(),hi("invar:fatal",{backend:"none",reason:Pe,error:l}),!1}if(te="webgl2",Pe=e,pi("webgl2",e),Oo(),(t||Vc.get(j)!==j)&&typeof mi=="function"&&mi(j),n){El(),ht.clear();for(const s of Sn.values())s.prog=null,s.wgpu=null;fc=null,Ll=null,Dl=null,Pl=null,Cl=null,Ul=null,_t=null,Ut=-1,Nr();for(const s of Ht.values())s.tex=null,s.wgpuTex=null,s.wgpuView=null,Hl(s);const l=u0(i);for(const[s,c]of je)if(!(c.state!==1&&!c.lostRecoverable&&!(c.state===0&&(c.bytes||c.blob||c.pdf)))){if(c.state===1&&c.cpuPixels&&c.w>0&&c.h>0&&c.w<=l&&c.h<=l&&c.cpuPixels.byteLength>=c.w*c.h*4){const u=sw(i,c.w,c.h,c.cpuPixels);if(u){c.cpuPixelsOwned&&(Gt=Math.max(0,Gt-c.cpuPixels.byteLength)),Object.assign(c,{state:1,tex:u,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,mips:Ks(c.w,c.h),gamutP3:0,lostRecoverable:!1});continue}}c.gen=(c.gen||0)+1,c.cpuPixelsOwned&&c.cpuPixels&&(Gt=Math.max(0,Gt-c.cpuPixels.byteLength)),Object.assign(c,{state:0,tex:null,wgpuTex:null,wgpuView:null,cpuPixels:null,cpuPixelsOwned:!1,lostRecoverable:!1}),il.delete(Je+":"+s),c.pdf?$d(s,c):d0(s,c.bytes||c.blob,c.maxPx)}for(let s=1;s<He;s++){const c=J[s];if(!c||c.closed||c.closing)continue;let u=!1;if(Me(s,()=>{try{if(yg(j,Ce,a,s),mr){try{mr.abort()}catch{}mr=null}if(pr){try{pr.disconnect()}catch{}pr=null}j=Im(j,Ce),c.canvas=j,Ei(),El(),Ut=-1,c.texs.clear(),zm(),typeof mi=="function"&&mi(j),u=!0}catch(d){v.log("invar popup fallback rebuild failed ("+s+"): "+d)}}),!u){ni(c,!0);try{c.win.close()}catch{}}}ds=!0,ve&&(a?queueMicrotask(()=>{!V&&ve&&ve(uu,1,0)}):ve(uu,0,0))}else for(const l of Ht.values())l.shown&&!l.tex&&Hl(l);return hi("invar:backend",{backend:"webgl2",fallbackReason:e,gen:Ft}),rt=!0,ft=!1,v.requestFrame(),!0}function Bm(e,t){i=null,te="none",Pe=e,pi("none",Pe),v.stop(),hi("invar:fatal",{backend:"none",reason:Pe,error:t})}let hs=null;function Eg({warmPipelines:e=!1}={}){if(V)return Promise.resolve({backend:"none",fallbackReason:"stopped"});if(hs)return e?hs.then(async n=>V?{backend:"none",fallbackReason:"stopped"}:te==="webgpu"&&ge&&ge.backend?(await ge.backend.warmCorePipelines({requireKind0:!0}),V?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Pe}):n):hs;if(te!=="pending")return e&&te==="webgpu"&&ge&&ge.backend?ge.backend.warmCorePipelines({requireKind0:!0}).then(()=>V?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Pe}):Promise.resolve({backend:te,fallbackReason:Pe});const t=(async()=>{const n=++Ft,a=Oc();if(a==="webgpu"&&!Rt){const w=tu();w&&(Rt=!0,Pe=w)}if(a!=="webgpu"||Rt){if(ps(),te==="pending"){try{Ei()}catch(w){const b=Pe?Pe+"+webgl2-failed":"webgl2-failed";throw Bm(b,w),w}pi("webgl2",Pe),Pe&&hi("invar:backend",{backend:"webgl2",fallbackReason:Pe,gen:Ft})}return V?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Pe}}if(!D0()){if(!ha("wgpu-unsupported",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Pe}}const l=Sr||xg(),s=l?await l.promise:{ok:!1,reason:"wgpu-unsupported"};if(V)return s&&s.device&&Rr(s.device),{backend:"none",fallbackReason:"stopped"};if(Rt||Ft!==n)return s&&s.device&&Rr(s.device),{backend:te,fallbackReason:Pe};if(!s||!s.ok||!We){if(s&&s.device&&Rr(s.device),!ha(s&&s.reason||"wgpu-probe-failed",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Pe}}const{device:c,surfFmt:u}=s;let d=null;try{d=dp(j).getContext("webgpu")}catch{d=null}if(!d){if(Rr(c),!ha("wgpu-no-context",!1))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Pe}}Fs=!0;let m=null,h=null;const p=typeof c.pushErrorScope=="function"&&typeof c.popErrorScope=="function";let _=!1;const E=c.lost&&typeof c.lost.then=="function"?c.lost.then(w=>({lost:!0,info:w})):new Promise(()=>{});try{p&&(c.pushErrorScope("validation"),c.pushErrorScope("out-of-memory"),c.pushErrorScope("internal"),_=!0),d.configure({device:c,format:u,alphaMode:"premultiplied",usage:pg}),$0=!0;const w=c.createCommandEncoder();if(c.queue.submit([w.finish()]),_){_=!1;let b=null;const y=new Promise(L=>{b=L,ms=L}),R=Number(v.env("INVAR_WEBGPU_TIMEOUT_MS")),T=Number.isFinite(R)&&R>0?R:3e3;let A=0;const k=new Promise(L=>{A=setTimeout(()=>{A=0,L({timedOut:!0})},T)}),F=Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]);F.catch(()=>{});try{const L=await Promise.race([F.then(N=>({errs:N})),E,y,k]);if(!(L&&L.cancelled)){if(L&&L.timedOut)m="wgpu-init-scope-timeout";else if(L&&L.lost)h="wgpu-lost-before-frame:"+(L.info&&L.info.reason||"unknown");else if(L&&L.errs){const N=L.errs.find(Boolean);N&&(m="wgpu-init-scope-error:"+(N.message||String(N)))}}}finally{A&&(clearTimeout(A),A=0),ms===b&&(ms=null)}}}catch{_&&(_=!1,Promise.all([c.popErrorScope(),c.popErrorScope(),c.popErrorScope()]).catch(()=>{})),m="wgpu-configure-error"}if(V)return Rr(c),{backend:"none",fallbackReason:"stopped"};if(Rt||Ft!==n)return Rr(c),{backend:te,fallbackReason:Pe};if(m||h){if(Rr(c),!ha(m||h,!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Pe}}const x=n;let g=null;try{Y0=Math.min(256,(c.limits&&c.limits.maxTextureArrayLayers)|0||256),g=We.createWebGPUBackend(s)}catch{if(Rr(c),!ha("wgpu-setup-error",!0))throw new Error("Neither WebGPU nor WebGL2 is available.");return{backend:te,fallbackReason:Pe}}ge=g.state,l&&l.device===c&&(l.device=null),Re={ctx:d,cv:null,cv2:null,cvOk:!1,swapOk:!1,swapW:0,swapH:0,validatedW:0,validatedH:0,firstValidated:!1,blPyCache:null},J[0]&&(J[0].wgpuWin=Re),et=g,Xi=!1,Ke=0,c.lost&&typeof c.lost.then=="function"&&c.lost.then(w=>{V||c.__invarDestroyed||w&&w.reason==="destroyed"||Ft!==x||te!=="webgpu"||Me(0,()=>ha("wgpu-device-lost:"+(w&&w.reason||"unknown"),!0))}).catch(()=>{}),pi("webgpu",null),Oo(),hi("invar:backend",{backend:"webgpu",fallbackReason:null,gen:Ft});for(const w of Ht.values())w.shown&&!w.wgpuTex&&Hl(w);return e?await g.warmCorePipelines({requireKind0:!0}):g.warmCorePipelines({requireKind0:!1,minimal:!0}).catch(()=>{}),V?{backend:"none",fallbackReason:"stopped"}:{backend:te,fallbackReason:Pe}})();hs=t;const r=()=>{hs===t&&(hs=null)};return t.then(r,r),t}v.run=(e,t,r,n,a,o)=>{document.title=e,j=document.getElementById("c"),sa&&j&&j.style&&(j.style.zIndex="1"),at=document.getElementById("ime"),at&&at.style&&(at.style.whiteSpace="pre",at.style.overflowWrap="normal",at.style.pointerEvents="none",at.style.tabSize="8"),Ar=W1(document,at),Gl("graphics");let s=Oc()==="webgpu"&&!Rt,c=null;if(s){const d=tu();d?(Rt=!0,Pe=d,s=!1,c=d):D0()||(Rt=!0,Pe="wgpu-unsupported",s=!1,c="wgpu-unsupported")}let u=null;if(!s){ps();try{Ei()}catch(d){Bm(c?c+"+webgl2-failed":"webgl2-failed",d);return}pi(et.kind,Pe),Pe&&hi("invar:backend",{backend:"webgl2",fallbackReason:Pe,gen:Ft});for(const d of Ht.values())d.shown&&!d.tex&&Hl(d)}H1(),xe.size&&Kd(),_w(),J[0]={wid:0,win:window,closed:!1,closing:!1,wake:cu,texs:new Map,under:null,coverBoxes:[],takePresses:null,wgpuWin:null,canvasAbort:mr,rebindCanvasEl:mi,activePointers:ut},window.addEventListener("pagehide",()=>{for(let d=1;d<He;d++){const m=J[d];if(m&&!m.closed){ni(m,!1);try{m.win.close()}catch{}}}}),X0=0,Ae={frame:t,pointer:r,wheel:n,key:(d,m)=>{X0=m,a(d,m)},text:o},window.__mb=Ae,du(),Gl("firstFrame"),s?(u=Eg({warmPipelines:!1}).catch(d=>(v.log("invar graphics init fatal: "+d),{backend:"none",fallbackReason:"fatal"})),Promise.all([r1,u]).then(()=>{V||te==="none"||te==="pending"||(Ji=!0,v.requestFrame())})):r1.then(()=>{V||te==="none"||(Ji=!0,v.requestFrame())})};const cw=17,Tg=new Map;function fw(e){Object.assign(e,{canvas:j,gl:i,vs:zn,vsAd:dn,prog:V0,progs:vt,progFlat:fi,ufVp:ws,progRect:xa,urVp:ys,urScale:Es,urTop:Ts,urBlur:Rs,progGen:Tt,progNow:st,postProgs:va,adProg:Qn,adPeakProg:Jn,vao:ba,quadBuf:Nc,instTex:mn,instTexRows:Vo,blCompTex:Yo,glBound:As,maxTex2d:La,atlasTex:ur,standTex:Te,ta:at,pw:Ar,U:au,ADU:$r,ADPU:Ua,extParallel:Ms,pvs:jo,progsAll:$o,glGen:Xr,prewarmQueued:ui,prewarmTimer:wa,prewarmIsIdle:di,prewarmInFlight:ye,prewarmPlan:Fe,prewarmPolls:Ot,prewarmNeedIdle:ya,prewarmTarget:gn,shaderWaitRaf:St,shaderWaitStart:Yt,shaderWaitReadyCount:$i,shaderWaitHidden:Ea,shaderDeferred:bt,presentedOnce:Qi,lastPresentAt:ks,startNeededGen:xn,startNeededScale:_i,startNeededPending:Lt,pendingFences:gi,pendingProgs:At,pendingFlat:pn,pendingRect:hn,pendingPostProgs:_n,pendingAd:Mr,pendingAdPeak:kr,cssW:jt,cssH:Dt,dpr:oe,curW:Kr,curH:Hr,curScale:qn,rectLeft:Ls,rectTop:Ds,rectValid:Ta,sizeDirty:Jo,sizeObserver:pr,lv:ae,lvW:Sa,lvH:Fa,bdTex:ot,lensLv:dt,lensW:yn,lensH:En,lensOx:oo,lensOy:lo,lensVpW:Ti,lensVpH:Ri,lensPh:Ai,blTex:Yr,blFb:gr,blW:Hs,blH:Vs,blPy:Se,blPyW:Tn,blPyH:Rn,blPyCache:xr,glassSlots:mt,glassSlotsClock:ul,glassFrameSeq:js,adTex:Na,adFb:Ia,adPeakTex:Ba,adPeakFb:so,adCur:co,adSlots:Ge,veil:ee,adLastTime:ml,adFrameSerial:Qr,adSettling:Oa,adRaf:Mi,adStreamsSeen:hl,adSameAgain:_l,lastN:ki,lastR:xl,lastG:vl,lastB:bl,lastKept:Jr,f32:f,cv:pe,cv2:Ze,cvOk:ft,ufVpW:tc,ufVpH:rc,target:Ye,dirty:Ct,dirtyWhole:rt,dirtyTold:Wt,shiftHas:br,shiftCx:mo,shiftCy:po,shiftCw:Tl,shiftCh:Rl,shiftDxPx:ho,shiftDyPx:_o,missing:Mn,drewMissing:er,cutOn:Ne,glassLightAngle:en,uploadedFor:Ut,imeActive:Bo,composing:ma,compHasData:ei,imeX:is,imeY:M0,imeH:k0,imePendingPos:pa,taHad:Gi,imeKind:kc,viewLayer:sa,under:Ka,coverBoxes:Dn,takePresses:cs,doc:Ce,hostWin:Xn,glassIdle:yl,wgpuWin:Re,canvasAbort:mr,rebindCanvasEl:mi,activePointers:ut,surfaceGamutP3:Ke,glGamutApplied:Wi,wgpuGamutApplied:Xi})}function uw(e){({canvas:j,gl:i,vs:zn,vsAd:dn,prog:V0,progs:vt,progFlat:fi,ufVp:ws,progRect:xa,urVp:ys,urScale:Es,urTop:Ts,urBlur:Rs,progGen:Tt,progNow:st,postProgs:va,adProg:Qn,adPeakProg:Jn,vao:ba,quadBuf:Nc,instTex:mn,instTexRows:Vo,blCompTex:Yo,glBound:As,maxTex2d:La,atlasTex:ur,standTex:Te,ta:at,pw:Ar,U:au,ADU:$r,ADPU:Ua,extParallel:Ms,pvs:jo,progsAll:$o,glGen:Xr,prewarmQueued:ui,prewarmTimer:wa,prewarmIsIdle:di,prewarmInFlight:ye,prewarmPlan:Fe,prewarmPolls:Ot,prewarmNeedIdle:ya,prewarmTarget:gn,shaderWaitRaf:St,shaderWaitStart:Yt,shaderWaitReadyCount:$i,shaderWaitHidden:Ea,shaderDeferred:bt,presentedOnce:Qi,lastPresentAt:ks,startNeededGen:xn,startNeededScale:_i,startNeededPending:Lt,pendingFences:gi,pendingProgs:At,pendingFlat:pn,pendingRect:hn,pendingPostProgs:_n,pendingAd:Mr,pendingAdPeak:kr,cssW:jt,cssH:Dt,dpr:oe,curW:Kr,curH:Hr,curScale:qn,rectLeft:Ls,rectTop:Ds,rectValid:Ta,sizeDirty:Jo,sizeObserver:pr,lv:ae,lvW:Sa,lvH:Fa,bdTex:ot,lensLv:dt,lensW:yn,lensH:En,lensOx:oo,lensOy:lo,lensVpW:Ti,lensVpH:Ri,lensPh:Ai,blTex:Yr,blFb:gr,blW:Hs,blH:Vs,blPy:Se,blPyW:Tn,blPyH:Rn,blPyCache:xr,glassSlots:mt,glassSlotsClock:ul,glassFrameSeq:js,adTex:Na,adFb:Ia,adPeakTex:Ba,adPeakFb:so,adCur:co,adSlots:Ge,veil:ee,adLastTime:ml,adFrameSerial:Qr,adSettling:Oa,adRaf:Mi,adStreamsSeen:hl,adSameAgain:_l,lastN:ki,lastR:xl,lastG:vl,lastB:bl,lastKept:Jr,f32:f,cv:pe,cv2:Ze,cvOk:ft,ufVpW:tc,ufVpH:rc,target:Ye,dirty:Ct,dirtyWhole:rt,dirtyTold:Wt,shiftHas:br,shiftCx:mo,shiftCy:po,shiftCw:Tl,shiftCh:Rl,shiftDxPx:ho,shiftDyPx:_o,missing:Mn,drewMissing:er,cutOn:Ne,glassLightAngle:en,uploadedFor:Ut,imeActive:Bo,composing:ma,compHasData:ei,imeX:is,imeY:M0,imeH:k0,imePendingPos:pa,taHad:Gi,imeKind:kc,viewLayer:sa,under:Ka,coverBoxes:Dn,takePresses:cs,doc:Ce,hostWin:Xn,glassIdle:yl,wgpuWin:Re,canvasAbort:mr,rebindCanvasEl:mi,activePointers:ut,surfaceGamutP3:Ke,glGamutApplied:Wi,wgpuGamutApplied:Xi}=e)}function Om(e){if(e===Q)return!0;const t=J[e],r=J[Q];return!t||!r||e!==0&&t.closed?!1:(fw(r),uw(t),Q=e,!0)}function Me(e,t){if(e===Q)return t();const r=Q;if(Om(e))try{return t()}finally{Om(r)}}const fn=()=>Q===0||!J[0]?i:J[0].gl,Ki=e=>{const t=e>0&&e<He?J[e]:null;return t&&!t.closed&&!t.closing?t:null},Rg=()=>it<0&&!globalThis.__mbrender&&typeof window<"u"&&typeof window.open=="function";function Ag(e,t,r,n,a){if(!e||!t||r<=0||n<=0||e.isContextLost())return null;const o=e.getParameter(e.FRAMEBUFFER_BINDING),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l),a===void 0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,t,0,a);let s=null;return e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE&&(s=new Uint8Array(r*n*4),e.readPixels(0,0,r,n,e.RGBA,e.UNSIGNED_BYTE,s)),e.bindFramebuffer(e.FRAMEBUFFER,o),e.deleteFramebuffer(l),s}function Gm(){const e=i.createTexture();return e?(i.bindTexture(i.TEXTURE_2D,e),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),e):null}function dw(e,t,r){if(!e||!i)return null;let n=e.texs.get(t);if(t>Er&&t<=Xe){if(!r.shown)return null;const m=r.shownGen||0;if(n&&n.gen===m)return n.tex;if(i.isContextLost&&i.isContextLost())return null;if(i.activeTexture(i.TEXTURE1),!n){const h=Gm();if(!h)return null;n={tex:h,gen:-1},e.texs.set(t,n)}return i.bindTexture(i.TEXTURE_2D,n.tex),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r.shown),n.gen=m,n.gamutP3=i.unpackColorSpace==="display-p3"?1:0,n.tex}if(n)return n.tex||null;if(i.isContextLost&&i.isContextLost())return null;const a=t<=Er?r.gamutP3?1:0:r.gamutP3,o=Ag(J[0].gl,r.tex,r.w,r.h);if(!o)return null;const l=u0(i);let s=r.w,c=r.h,u=o;if(s>l||c>l){const m=l/Math.max(s,c);s=Math.max(1,Math.min(l,Math.round(r.w*m))),c=Math.max(1,Math.min(l,Math.round(r.h*m)));const h=i,p=r.tex,_={tex:null,pending:!0,gen:e.texGen=(e.texGen||0)+1,gamutP3:a};e.texs.set(t,_);const E=()=>!e.closed&&e.texs.get(t)===_&&wo(t)===r&&r.tex===p;return Yd(o,r.w,r.h,s,c,E).then(x=>{if(!x||!E()){e.texs.get(t)===_&&e.texs.delete(t);return}const g=e.gl||h;if(!g||g.isContextLost&&g.isContextLost()){e.texs.get(t)===_&&e.texs.delete(t);return}try{g.activeTexture(g.TEXTURE1),Va(g);const w=g.createTexture();if(!w){e.texs.get(t)===_&&e.texs.delete(t);return}if(g.bindTexture(g.TEXTURE_2D,w),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),g.pixelStorei(g.UNPACK_ALIGNMENT,4),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,s,c,0,g.RGBA,g.UNSIGNED_BYTE,x),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.generateMipmap(g.TEXTURE_2D),yc(g)||g.isContextLost&&g.isContextLost()){g.deleteTexture(w),e.texs.get(t)===_&&e.texs.delete(t);return}if(_.tex=w,_.pending=!1,e.cvOk=!1,e.glassSlots){const b=Math.fround(t);for(let y=0;y<Wr;y++)fo(e.glassSlots[y],b)&&(e.glassSlots[y].valid=!1,e.glassSlots[y].refs=null)}v.requestFrame()}catch{e.texs.get(t)===_&&e.texs.delete(t)}}).catch(()=>{e.texs.get(t)===_&&e.texs.delete(t)}),null}i.activeTexture(i.TEXTURE1),Va(i);const d=Gm();return d?(i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,s,c,0,i.RGBA,i.UNSIGNED_BYTE,u),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.generateMipmap(i.TEXTURE_2D),yc(i)||i.isContextLost&&i.isContextLost()?(i.deleteTexture(d),null):(e.texs.set(t,{tex:d,gen:0,gamutP3:a}),d)):null}function C0(e){if(!Fr)return;const t=Math.fround(e),r=[];for(let n=1;n<He;n++){const a=J[n];if(!a||a.closed||a.closing)continue;let o=!!(a.texs&&a.texs.has(e));if(!o){const l=n===Q?mt:a.glassSlots;if(l){for(let s=0;s<l.length;s++)if(fo(l[s],t)){o=!0;break}}}if(!o){const l=n===Q?Re:a.wgpuWin;if(l&&l.glassSlots){for(let s=0;s<l.glassSlots.length;s++)if(fo(l.glassSlots[s],t)){o=!0;break}}}o&&r.push(n)}ri(e),uo(e);for(let n=0;n<r.length;n++){const a=r[n];if(a===Q)ft=!1,xr=null,Re&&(Re.blPyCache=null);else{const o=J[a];o.cvOk=!1,o.blPyCache=null,o.wgpuWin&&(o.wgpuWin.blPyCache=null)}}}function ri(e){if(Fr)for(let t=1;t<He;t++){const r=J[t],n=r&&r.texs.get(e);if(n&&(r.texs.delete(e),n.tex))try{(t===Q?i:r.gl).deleteTexture(n.tex)}catch{}}}function zm(){if(!(!J[0]||!J[0].atlasTex||!ur))for(let e=0;e<Bt.length&&e<dr;e++){const[t,r]=Bt[e];if(!t||!r)continue;const n=Ag(J[0].gl,J[0].atlasTex,t,r,e);n&&(i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D_ARRAY,ur),i.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,e,t,r,1,i.RGBA,i.UNSIGNED_BYTE,n))}}function ni(e,t){if(e.closed)return;Q===e.wid&&Om(0),e.closed=!0;for(const[n,a]of zl)a.owner===e.wid&&zl.delete(n);Fr--;try{const n=e.win.innerWidth,a=e.win.innerHeight;e.role&&n>0&&a>0&&Tg.set(e.role,{w:n,h:a,left:e.win.screenX,top:e.win.screenY})}catch{}try{e.raf&&e.win.cancelAnimationFrame(e.raf)}catch{}e.raf=0;try{e.canvasAbort&&e.canvasAbort.abort()}catch{}e.canvasAbort=null;try{e.sizeObserver&&e.sizeObserver.disconnect()}catch{}e.sizeObserver=null,rg(e),e.wgpuWin&&(ew(e.wgpuWin),e.wgpuWin=null);for(const n of e.texs.values())if(n.tex)try{e.gl.deleteTexture(n.tex)}catch{}e.texs.clear(),e.blPyCache=null;const r=e.gl;if(r)try{for(const a of[e.atlasTex,e.standTex])a&&r.deleteTexture(a);for(const a of e.lv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.lensLv||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blPy||[])r.deleteTexture(a.t),r.deleteFramebuffer(a.fb);for(const a of e.blTex||[])a&&r.deleteTexture(a);for(const a of e.blFb||[])a&&r.deleteFramebuffer(a);for(const a of e.glassSlots||[])a.bt&&(r.deleteFramebuffer(a.bfb),r.deleteTexture(a.bt));for(const a of e.adFb||[])a&&r.deleteFramebuffer(a);for(const a of e.adTex||[])a&&r.deleteTexture(a);e.adPeakFb&&r.deleteFramebuffer(e.adPeakFb),e.adPeakTex&&r.deleteTexture(e.adPeakTex),e.cv&&(r.deleteTexture(e.cv.t),r.deleteFramebuffer(e.cv.fb)),e.cv2&&(r.deleteTexture(e.cv2.t),r.deleteFramebuffer(e.cv2.fb)),e.quadBuf&&r.deleteBuffer(e.quadBuf),e.vao&&r.deleteVertexArray(e.vao),e.instTex&&r.deleteTexture(e.instTex),e.blCompTex&&r.deleteTexture(e.blCompTex),e.prewarmTarget&&(r.deleteFramebuffer(e.prewarmTarget.fb),r.deleteTexture(e.prewarmTarget.t));for(const a of e.progs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.postProgs||[])a&&a.p&&r.deleteProgram(a.p);for(const a of e.pendingProgs||[])Vr(a,r);for(const a of e.pendingPostProgs||[])Vr(a,r);qs(e.pendingFences,r);for(const a of[e.pendingFlat,e.pendingRect,e.pendingAd,e.pendingAdPeak])Vr(a,r);if(e.pvs&&r.deleteShader(e.pvs),e.progFlat&&r.deleteProgram(e.progFlat),e.progRect&&r.deleteProgram(e.progRect),e.adProg&&r.deleteProgram(e.adProg),e.adPeakProg&&r.deleteProgram(e.adPeakProg),e.veil){Vr(e.veil.pending,r),e.veil.prog&&r.deleteProgram(e.veil.prog);for(const a of e.veil.fb)a&&r.deleteFramebuffer(a);for(const a of e.veil.tex)a&&r.deleteTexture(a)}if(e.vs&&r.deleteShader(e.vs),e.vsAd)for(const a of e.vsAd.values())r.deleteShader(a);const n=r.getExtension("WEBGL_lose_context");n&&n.loseContext()}catch{}af(e.prewarmTimer,e.prewarmIsIdle),lf(e.shaderWaitRaf,e.win),Object.assign(e,{gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Gn).fill(null),postProgs:new Array(un+1).fill(null),progFlat:null,ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(un+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:(e.glGen||0)+1,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Gn).fill(null),progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:H0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Xu(),veil:bf(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(D),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,glassLightAngle:0});for(const n of xe.values())n.wid===e.wid&&(Mo(n)&&Wl(n),n.clip.remove(),n.layer=null,n.seen=null,n.kind===3&&n.port&&(n.port.close(),n.port=null));if(oa(),!t){J[e.wid]===e&&(J[e.wid]=null),v.tellState&&v.tellState();return}queueMicrotask(()=>{J[e.wid]===e&&(J[e.wid]=null),ve&&ve(cw,e.wid,-1),v.tellState&&v.tellState(),v.requestFrame()})}function mw(){for(let e=1;e<He;e++){const t=J[e];if(!(!t||t.closed||t.closing||t.pending)){if(t.win.closed){ni(t,!0);continue}t.pending=!0,t.raf=t.win.requestAnimationFrame(r=>Mg(t,r))}}}function Mg(e,t){if(e.pending=!1,e.raf=0,!(V||e.closed||e.closing)){if(e.win.closed){ni(e,!0);return}!Ji||!Ae||window.__done!==void 0||Me(e.wid,()=>{du(),Vn=!0,I1();const r=mp(Mm(t,e.win),e.frame);e.wake.at=-1,bi=r;try{Ae.frame(jt,Math.max(1,Dt),oe,r)}finally{bi=-1,Vn=!1}})}}function pw(e){if(!Rg()||!J[0]||!Ae||te==="pending"||te==="none")return 0;let t=1;for(;t<He&&J[t];)t++;if(t>=He)return 0;let r={};if(e.startsWith("{"))try{const F=JSON.parse(e);F&&typeof F=="object"&&(r=F)}catch{}if(r&&r.overlay===!0)return 0;const n=F=>typeof F=="number"&&F>0&&Number.isFinite(F)?Math.round(F):0,a=typeof r.role=="string"?r.role:"",o=a?Tg.get(a):null,l=o?o.w:n(r.w)||Math.round(jt||900),s=o?o.h:n(r.h)||Math.round(Dt||700),c=n(r.minW),u=n(r.minH);let d=o?o.left:null,m=o?o.top:null;for(let F=1;F<He;F++){const L=Ki(F);if(!(!L||!a||L.role!==a))try{d=L.win.screenX+28,m=L.win.screenY+28}catch{}}const h=d===null||m===null?"":`,left=${Math.round(d)},top=${Math.round(m)}`;let p=null;try{p=window.open("about:blank","",`popup=yes,width=${l},height=${s}${h}`)}catch{p=null}if(!p)return 0;let _=null;try{_=p.document}catch{_=null}if(!_||!_.body){try{p.close()}catch{}return 0}const E=J[0],x=document;let g="";try{g=window.getComputedStyle(x.body).backgroundColor||""}catch{g=""}_.title=String(r.title||x.title||"");const w=_.createElement("style");w.textContent=`html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none;background:${g||"#F5F5F7"}}canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none;display:block;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;z-index:1}textarea{position:fixed;left:0;top:0;width:2px;height:20px;opacity:0;padding:0;border:0;resize:none;white-space:pre;overflow-wrap:normal;overflow:hidden;font-size:16px;tab-size:8;pointer-events:none;caret-color:transparent;color:transparent;background:transparent;outline:none}`,(_.head||_.documentElement).appendChild(w);const b=_.createElement("canvas"),y=_.createElement("textarea"),R=Q===0?at:E.ta;for(const F of R&&R.attributes?[...R.attributes]:[])F.name!=="id"&&F.name!=="style"&&y.setAttribute(F.name,F.value);_.body.appendChild(b),_.body.appendChild(y);const T=W1(_,y),A={wid:t,win:p,role:a,minW:c,minH:u,closed:!1,closing:!1,pending:!1,raf:0,wake:{at:-1},frame:{at:-1},texs:new Map,canvas:b,gl:null,vs:null,vsAd:null,prog:null,progs:new Array(Gn).fill(null),postProgs:new Array(un+1).fill(null),progFlat:null,extParallel:null,pvs:null,progsAll:!1,pendingFlat:null,pendingRect:null,pendingPostProgs:new Array(un+1).fill(null),pendingAd:null,pendingAdPeak:null,glGen:0,prewarmQueued:!1,prewarmTimer:0,prewarmIsIdle:!1,prewarmInFlight:null,prewarmPlan:null,prewarmPolls:0,prewarmNeedIdle:!1,prewarmTarget:null,shaderWaitRaf:0,shaderWaitStart:0,shaderWaitReadyCount:0,shaderWaitHidden:!1,shaderDeferred:!1,presentedOnce:!1,lastPresentAt:0,startNeededGen:-1,startNeededScale:0,startNeededPending:[],pendingFences:[],pendingProgs:new Array(Gn).fill(null),ufVp:null,progRect:null,urVp:null,urScale:null,urTop:null,urBlur:null,progGen:0,progNow:null,vao:null,quadBuf:null,instTex:null,instTexRows:0,blCompTex:null,glBound:null,maxTex2d:2048,atlasTex:null,standTex:null,ta:y,pw:T,U:{},cssW:0,cssH:0,dpr:p.devicePixelRatio||1,rectLeft:0,rectTop:0,rectValid:!1,sizeDirty:!0,sizeObserver:null,lv:null,lvW:0,lvH:0,bdTex:null,lensLv:null,lensW:0,lensH:0,lensOx:0,lensOy:0,lensVpW:0,lensVpH:0,lensPh:0,blTex:[null,null,null,null],blFb:[null,null,null,null],blW:0,blH:0,blPy:null,blPyW:0,blPyH:0,blPyCache:null,glassSlots:H0(),glassSlotsClock:0,glassFrameSeq:0,adProg:null,ADU:{},adPeakProg:null,ADPU:{},adTex:[null,null],adFb:[null,null],adPeakTex:null,adPeakFb:null,adCur:0,adSlots:Xu(),veil:bf(),adLastTime:0,adFrameSerial:0,adSettling:!1,adRaf:0,adStreamsSeen:0,adSameAgain:!1,lastN:0,lastR:0,lastG:0,lastB:0,lastKept:!1,f32:new Float32Array(D*256),cv:null,cv2:null,cvOk:!1,ufVpW:-1,ufVpH:-1,target:null,dirty:[],dirtyWhole:!1,dirtyTold:!1,shiftHas:!1,shiftCx:0,shiftCy:0,shiftCw:0,shiftCh:0,shiftDxPx:0,shiftDyPx:0,missing:!1,drewMissing:!1,cutOn:!1,glassLightAngle:0,uploadedFor:-1,imeActive:!1,composing:!1,compHasData:!1,imeX:0,imeY:0,imeH:20,imePendingPos:null,taHad:"",imeKind:0,viewLayer:null,under:null,coverBoxes:[],takePresses:null,doc:_,hostWin:p,glassIdle:0,wgpuWin:null,canvasAbort:null,rebindCanvasEl:null,activePointers:new Map,surfaceGamutP3:0,glGamutApplied:!1,wgpuGamutApplied:!1};J[t]=A,Fr++;let k=!1;if(Me(t,()=>{try{if(te==="webgpu"){if(!ow(A))throw new Error("WebGPU popup context setup failed")}else Ei(),zm();H1(p,t),hw(A),k=!0}catch(F){v.log("window "+t+": "+F)}}),!k){ni(A,!1);try{p.close()}catch{}return 0}return v.tellState&&v.tellState(),v.requestFrame(),t}function hw(e){const t=e.win,r=e.wid,n=l=>{gs=(l.shiftKey?1:0)|(l.ctrlKey?2:0)|(l.altKey?4:0)|(l.metaKey?8:0)};for(const l of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])t.addEventListener(l,n,{capture:!0,passive:!0});t.addEventListener("blur",()=>{gs=0});const a=()=>{v.tellState&&v.tellState()};t.addEventListener("focus",a),t.addEventListener("blur",a);try{e.doc.addEventListener("visibilitychange",a)}catch{}ti===1&&tg(e),t.addEventListener("keydown",l=>{l.key==="Escape"&&!l.isComposing&&l.keyCode!==229&&!l.defaultPrevented&&(U0=l,l.preventDefault())},{capture:!0}),(e.minW||e.minH)&&t.addEventListener("resize",()=>{const l=Math.max(0,e.minW-t.innerWidth),s=Math.max(0,e.minH-t.innerHeight);if(l||s)try{t.resizeBy(l,s)}catch{}}),t.addEventListener("message",Y_),t.addEventListener("message",j_);const o=()=>{e.closed||ni(e,!0)};t.addEventListener("pagehide",o),t.addEventListener("unload",o)}const _s=e=>{try{return e.visibilityState==="visible"?1|(e.hasFocus()?2:0):0}catch{return 0}};v.windowsNow=()=>{let e=_s(document);for(let t=1;t<He;t++){const r=Ki(t);r&&(e|=_s(r.doc))}return e},v.windowsSaid=()=>{let e=String(_s(document));for(let t=1;t<He;t++){const r=Ki(t);r&&(e+=","+t+":"+_s(r.doc))}return e},v.windows=(e,t,r)=>{if(e===0)return Rg()?1:0;if(e===1)return pw(String(r||""));if(e===2){if(t===0){try{window.focus()}catch{}return 1}const n=Ki(t);if(!n)return 0;if(n.win.closed)return ni(n,!0),0;try{n.win.focus()}catch{}return 1}if(e===3){const n=Ki(t);return n?(n.closing=!0,queueMicrotask(()=>{ni(n,!1);try{n.win.close()}catch{}}),1):0}if(e===4)return Q;if(e===5){const n=t<0?Q:t,a=String(r||"");if(n===0)return document.title=a,1;const o=Ki(n);if(!o)return 0;try{o.doc.title=a}catch{return 0}return 1}if(e===8){if(t===0)return 8|_s(document);const n=Ki(t);return n?8|_s(n.doc):0}return 0};let gs=0,U0=null,qm=0;const Wm=new Map;v.modsHeld=()=>gs,v.nonModKeysHeld=()=>{let e=0;for(const t of Wm.values())e+=t.size;return e},v.nonModKeyDownSeq=()=>qm;let xs=null,kg="0,0,0,0",Sg=!1;function N0(){if(!xs&&document.body&&document.body.appendChild){xs=document.createElement("div");const s=xs.style;s.position="fixed",s.left=s.top="0",s.width=s.height="0",s.visibility="hidden",s.pointerEvents="none",s.paddingTop="env(safe-area-inset-top, 0px)",s.paddingRight="env(safe-area-inset-right, 0px)",s.paddingBottom="env(safe-area-inset-bottom, 0px)",s.paddingLeft="env(safe-area-inset-left, 0px)",document.body.appendChild(xs)}if(!xs||!window.getComputedStyle)return;const e=window.getComputedStyle(xs),t=s=>{const c=parseFloat(s);return c>0?c:0},r=t(e.paddingTop),n=t(e.paddingRight),a=t(e.paddingLeft),o=I0()>0?0:t(e.paddingBottom),l=[r,o,a,n].join(",");l!==kg&&(kg=l,v.post("system",JSON.stringify({bars:{top:r,bottom:o,left:a,right:n}})))}v.barsNow=N0;const Fg=()=>location.pathname+location.search+location.hash;v.historyLocation=Fg,v.historyPush=e=>{history.pushState(null,"",e)},v.historyReplace=e=>{history.replaceState(null,"",e)},v.historyBack=()=>{history.back()},v.setPageTitle=e=>{document.title=e},v.loadedTitle=()=>Ig,v.setThemeColor=e=>{const t=document.querySelector&&document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",e),document.documentElement.style.backgroundColor=e,document.body&&(document.body.style.backgroundColor=e)};function _w(){const e=n=>{gs=(n.shiftKey?1:0)|(n.ctrlKey?2:0)|(n.altKey?4:0)|(n.metaKey?8:0)};for(const n of["pointerdown","pointermove","pointerup","keydown","keyup","wheel"])window.addEventListener(n,e,{capture:!0,passive:!0});const t=()=>{gs=0};window.addEventListener("blur",t),document.addEventListener("visibilitychange",t),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.isComposing&&n.keyCode!==229&&!n.defaultPrevented&&(U0=n,n.preventDefault())},{capture:!0});const r=()=>{N0()};window.addEventListener("orientationchange",r),window.visualViewport?.addEventListener("resize",r),window.addEventListener("popstate",()=>{v.post("history",JSON.stringify({location:Fg()}))}),Sg=!0,N0()}v.renderInit=(e,t,r)=>{Ft++,ps(),P0(),ea=!0,j=document.getElementById("c"),Fs&&j&&(j=Im(j,Ce),J[0]&&(J[0].canvas=j)),sa&&j&&j.style&&(j.style.zIndex="1"),Fs=!1,$0=!1,jt=e,Dt=t,oe!==r&&Oi(),oe=r,j.width=Math.round(e*r),j.height=Math.round(t*r),j.style.width=e+"px",j.style.height=t+"px",Rt=!0,et=Tf;try{Ei()}catch(n){throw Bm("webgl2-failed",n),n}pi(et.kind,null)},v.renderInitAsync=async(e,t,r)=>(ea=!0,j=document.getElementById("c"),sa&&j&&j.style&&(j.style.zIndex="1"),jt=e,Dt=t,oe!==r&&Oi(),oe=r,j.width=Math.round(e*r),j.height=Math.round(t*r),j.style.width=e+"px",j.style.height=t+"px",te==="webgpu"&&Re&&(Re.cvOk=!1,Re.swapOk=!1,Jr=!1),Eg({warmPipelines:!0})),v.renderPixels=()=>et.readCanvasRgba(),v.renderPixelsAsync=async()=>et.kind==="webgpu"&&typeof et.readCanvasRgbaAsync=="function"?et.readCanvasRgbaAsync():et.readCanvasRgba(),v.renderInfo=()=>et.info(),v.renderGrabOf=(e,t,r,n)=>{const a=n*D,o=f;f=new Float32Array(a+D),f.set(e.subarray(0,a));try{const l=go(t,r,n);return l?{dualScale:l.dualScale,dualW:l.dualW,dualWsp:l.dualWsp,k:l.k,sg:l.sg,sp:l.sp}:null}finally{f=o}};let Hi=!1;v.keyCatch=e=>{Hi=!!e};function I0(){if(Q!==0)return 0;const e=window.visualViewport;if(!e||Math.abs(e.scale-1)>.001)return 0;const t=Dt-e.height-e.offsetTop;return t>=1?t:0}v.imeInset=I0;const Lg=1<<30,gw=32<<20,xw=16*1024*1024,_a=new Map;let vw=1,Xm=null;const ai=()=>/mac|iphone|ipad|ipod|ios/i.test(navigator.userAgentData&&navigator.userAgentData.platform||navigator.platform||"")?8:2;async function bw(e){if(e.type==="image/png")return e.size<=Lg?[1,new Uint8Array(await e.arrayBuffer())]:[2,null];if(e.size>gw)return[2,null];const t=await createImageBitmap(e),r=document.createElement("canvas");try{if(t.width*t.height>xw)return[2,null];r.width=t.width,r.height=t.height,r.getContext("2d").drawImage(t,0,0)}finally{t.close()}const n=await new Promise(a=>r.toBlob(a,"image/png"));return n?n.size<=Lg?[1,new Uint8Array(await n.arrayBuffer())]:[2,null]:[3,null]}v.clipRead=()=>{const e=vw++,t={state:0,text:"",picture:0,png:new Uint8Array(0),files:[]};_a.set(e,t);const r=Xm;return Xm=null,(async()=>{const n=navigator.clipboard;try{if(r){t.text=r.text;for(const a of r.files)a.size>1024*1024*1024||t.files.push([a.name||(a.type.startsWith("image/")?"image.png":"file"),new Uint8Array(await a.arrayBuffer())])}else if(n&&n.read)for(const a of await n.read()){a.types.includes("text/plain")&&(t.text=await(await a.getType("text/plain")).text());const o=a.types.find(l=>l.startsWith("image/"));if(o)try{const[l,s]=await bw(await a.getType(o));t.picture=l,s&&(t.png=s)}catch{t.picture=3}break}else n&&n.readText&&(t.text=await n.readText())}catch{if(!r&&!t.text&&!t.picture&&n&&n.readText)try{t.text=await n.readText()}catch{}}t.state=1,Oe(cx,e,1),v.requestFrame()})(),e},v.clipState=e=>_a.has(e)?_a.get(e).state:-1,v.clipPicture=e=>(_a.get(e)||{}).picture||0,v.clipText=e=>(_a.get(e)||{}).text||"",v.clipPng=e=>(_a.get(e)||{}).png||new Uint8Array(0),v.clipFiles=e=>(_a.get(e)||{}).files?.length||0,v.clipFileName=(e,t)=>(_a.get(e)||{}).files?.[t]?.[0]||"",v.clipFile=(e,t)=>(_a.get(e)||{}).files?.[t]?.[1]||new Uint8Array(0),v.clipEnd=e=>{_a.delete(e)},v.clipSet=(e,t,r)=>{const n=navigator.clipboard;if(!n)return Promise.resolve(!1);try{return t&&t.length&&typeof ClipboardItem<"u"&&n.write?n.write([new ClipboardItem({"image/png":new Blob([t],{type:"image/png"})})]).then(()=>!0,()=>!1):n.writeText?n.writeText(e).then(()=>!0,()=>!1):Promise.resolve(!1)}catch{return Promise.resolve(!1)}};let Vi=null,Km=!1;v.keepAwake=e=>{Km=!!e,e&&!Vi&&navigator.wakeLock?navigator.wakeLock.request("screen").then(t=>{if(!Km){t.release();return}Vi=t,t.addEventListener("release",()=>{Vi===t&&(Vi=null)})}).catch(()=>{}):!e&&Vi&&(Vi.release().catch(()=>{}),Vi=null)},document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Km&&!Vi&&v.keepAwake(!0)}),v.haptic=()=>{},globalThis.__mbhost=v,Gc()&&D0()&&xg()})();
