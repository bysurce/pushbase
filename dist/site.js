var R;(()=>{const s=matchMedia("(prefers-reduced-motion: reduce)").matches,i=(t,a=document)=>a.querySelector(t),p=(t,a=document)=>[...a.querySelectorAll(t)],d=()=>document.
documentElement.style.setProperty("--pw",document.documentElement.clientWidth+"px");d(),addEventListener("resize",d);const u=i("#navwrap");if(u&&addEventListener(
"scroll",()=>u.classList.toggle("stuck",scrollY>50),{passive:!0}),i("#grid")){const t=i("#grid"),a=+(t.dataset.h||520);let r="";for(let c=64,f=0;c<1440;c+=128,f++)
r+=`<i class="v" style="left:${c}px;animation-delay:${.05*f}s"></i>`;[0,128,256,384,512].filter(c=>c<a).forEach((c,f)=>r+=`<i class="h" style="top:${c}px;animat\
ion-delay:${.1+.08*f}s"></i>`),[[424,104],[968,104]].forEach(([c,f])=>r+=`<span class="ring" style="left:${c}px;top:${f}px"><svg class="i"><use href="#i-plus"/>\
</svg></span>`),[[172,236],[1228,364],[300,364]].forEach(([c,f],w)=>{[[0,0],[0,28],[14,14],[28,0],[28,28]].forEach(([x,S],T)=>r+=`<i class="px" style="left:${c+
x}px;top:${f+S}px;--d:${(w*.7+T*.25).toFixed(2)}s"></i>`)}),[["[ 200 OK ]",88,20],["[ .SQL ]",1320,20],["[ REST ]",88,a-32],["[ .JSON ]",1306,a-32]].forEach(([c,
f,w])=>r+=`<span class="tag" style="left:${f}px;top:${w}px">${c}</span>`),t.innerHTML=r}if(i("#h1")){let t=0;p("#h1 [data-w]").forEach(a=>{a.innerHTML=a.dataset.
w.split(" ").map(r=>`<span class="w"><span style="--i:${t++}">${r}</span></span>`).join(" ")})}function h(t,a,r,c){const f=i(r,t),w=p(a,t),x=T=>{f.style.left=T.
offsetLeft+(T.parentElement!==t?T.parentElement.offsetLeft:0)+"px",f.style.width=T.offsetWidth+"px"},S=(T,A)=>{w.forEach(I=>I.classList.toggle("on",I===T)),x(T),
c&&c(T,A)};return w.forEach(T=>T.addEventListener("click",()=>S(T,!0))),addEventListener("resize",()=>x(w.find(T=>T.classList.contains("on")))),document.fonts&&
document.fonts.ready.then(()=>x(w.find(T=>T.classList.contains("on")))),x(w[0]),{btns:w,pick:S}}let b=!s,l=0;const g=i("#seg")?h(i("#seg"),"button",".thumb",(t,a)=>{
a&&(b=!1)}):null;if(g&&setInterval(()=>{b&&(l=(l+1)%4,g.pick(g.btns[l]))},2600),i("#pin")){const t=i("#pin"),a=["A todo app with teams and file uploads","A SaaS\
 dashboard with Stripe billing","An AI agent with long-term vector memory","A realtime chat with presence and typing"];s||(async()=>{const r=f=>new Promise(w=>setTimeout(
w,f));let c=0;for(await r(3200);;){const f=a[c%a.length],w=a[++c%a.length];for(let x=f.length;x>=0;x--)t.placeholder=f.slice(0,x),await r(18);await r(250);for(let x=0;x<=
w.length;x++)t.placeholder=w.slice(0,x),await r(42);await r(2800)}})(),i("#prompt").addEventListener("submit",()=>{i("#mock").scrollIntoView({behavior:"smooth",
block:"center"}),typeof runJSON=="function"&&runJSON(!0)})}if(i("#json")){const t=["[","  {",'    "id": 18,','    "task": <s>"Ship branching 2.0"</s>,','    "do\
ne": false,','    "owner": <s>"tim@persim.co"</s>',"  }","]"],a=i("#json"),r=i("#done");let c=0;async function f(){const w=++c,x=I=>new Promise(B=>setTimeout(B,
I));r.classList.remove("show");const S=t.join(`
`),T=S.replace(/<\/?s>/g,""),A=I=>{let B="",M=0,$=!1;for(let H=0;H<S.length&&M<I;){if(S.startsWith("<s>",H)){B+='<span class="s">',$=!0,H+=3;continue}if(S.startsWith(
"</s>",H)){B+="</span>",$=!1,H+=4;continue}B+=S[H].replace("<","&lt;"),H++,M++}return $&&(B+="</span>"),B};if(s){a.innerHTML=A(T.length),r.classList.add("show");
return}await x(700);for(let I=0;I<=T.length;I+=2){if(w!==c)return;a.innerHTML=A(I)+'<span class="cur"></span>',await x(14)}a.innerHTML=A(T.length),await x(200),
r.classList.add("show")}}if(i("#srcpre")){let x=function(S,T){let A="",I=0,B=0;for(let M=0;M<S.length&&I<T;){if(S[M]==="<"){const $=S.indexOf(">",M),H=S.slice(M,
$+1);B+=H[1]==="/"?-1:1,A+=H,M=$+1;continue}if(S[M]==="&"){const $=S.indexOf(";",M);A+=S.slice(M,$+1),M=$+1,I++;continue}A+=S[M++],I++}return A+"</span>".repeat(
Math.max(0,B))};var n=x;const t={js:`<span class="c">// npm install @pushbase/pushbase-js</span>
import { createClient } from <span class="s">'@pushbase/pushbase-js'</span>

const qb = <span class="k">createClient</span>(URL, KEY)

<span class="c">// Query your data</span>
const { data } = await qb.<span class="k">from</span>(<span class="s">'todos'</span>).<span class="k">select</span>(<span class="s">'*'</span>).<span class="k">\
eq</span>(<span class="s">'done'</span>, false)
`,py:`<span class="c"># pip install pushbase</span>
from pushbase import <span class="k">create_client</span>

qb = <span class="k">create_client</span>(URL, KEY)

<span class="c"># Query your data</span>
data = qb.<span class="k">table</span>(<span class="s">'todos'</span>).<span class="k">select</span>(<span class="s">'*'</span>).<span class="k">eq</span>(<span\
 class="s">'done'</span>, False).<span class="k">execute</span>()
`,swift:`<span class="c">// .package(url: "github.com/pushbase/pushbase-swift")</span>
import Pushbase

let qb = <span class="k">PushbaseClient</span>(url: URL, key: KEY)

<span class="c">// Query your data</span>
let data = try await qb.<span class="k">from</span>(<span class="s">"todos"</span>).<span class="k">select</span>().<span class="k">eq</span>(<span class="s">"d\
one"</span>, value: false)
`,cli:`<span class="c"># npm install -g pushbase</span>
pushbase <span class="k">login</span>

pushbase <span class="k">init</span> <span class="s">my-app</span>

<span class="c"># Query your data</span>
pushbase <span class="k">db query</span> <span class="s">"select * from todos where done = false"</span>
`},a=i("#srcpre"),r=i("#jout");let c=0,f="js";async function w(S){f=S;const T=++c,A=t[S],I=$=>new Promise(H=>setTimeout(H,$));if(s){a.innerHTML=A;return}const B=document.
createElement("pre");B.innerHTML=A;const M=B.textContent.length;r.style.opacity=.35;for(let $=0;$<=M;$+=3){if(T!==c)return;a.innerHTML=x(A,$)+'<span class="cur"\
></span>',await I(12)}a.innerHTML=A,r.style.opacity=1}h(i("#tabs"),"button",".tthumb",S=>w(S.dataset.l)),a.innerHTML=t.js,i("#copy").addEventListener("click",async S=>{
const T=document.createElement("pre");T.innerHTML=t[f];try{await navigator.clipboard.writeText(T.textContent.trim())}catch{}const A=S.currentTarget,I=i("span",A);
A.classList.add("ok"),I.textContent="Copied",setTimeout(()=>{A.classList.remove("ok"),I.textContent="Copy code"},1600)})}if(i("#cells")){const t=i("#cells"),a=i(
".hi",t),r=p(".cell",t),c=f=>{a.style.left=f.offsetLeft+"px",a.style.width=f.offsetWidth+"px"};r.forEach(f=>f.addEventListener("mouseenter",()=>c(f))),t.addEventListener(
"mouseleave",()=>c(r[0])),addEventListener("resize",()=>c(r[0])),c(r[0])}if(p(".fgrid .blk").forEach(t=>t.addEventListener("pointermove",a=>{const r=t.getBoundingClientRect();
t.style.setProperty("--mx",a.clientX-r.left+"px"),t.style.setProperty("--my",a.clientY-r.top+"px")})),i("#lat")){const t=p("#lat .tr").slice(1);let a=1;s||setInterval(
()=>{a=(a+1)%t.length,t.forEach((r,c)=>r.classList.toggle("on",c===a))},2200)}if(i("#maskline")){const t=i("#maskline"),a=t.textContent,r="abcdefghijklmnopqrstu\
vwxyz0123456789*#";s||setInterval(()=>{let c=0;const f=setInterval(()=>{t.textContent=a.split("").map((w,x)=>w===" "||w==="\xB7"||x<c?w:r[Math.random()*r.length|
0]).join(""),(c+=1)>a.length&&clearInterval(f)},28)},5200)}p(".qa button").forEach(t=>t.addEventListener("click",()=>{const a=t.parentElement,r=a.classList.contains(
"open");p(".qa",a.closest(".qs")).forEach(c=>c.classList.remove("open")),r||a.classList.add("open")}));function m(t){const a=+t.dataset.count,r=+t.dataset.dec,c=t.
dataset.suf;if(s)return;const f=performance.now(),w=1800,x=S=>{const T=Math.min(1,(S-f)/w),A=1-Math.pow(1-T,4);t.textContent=(a*A).toFixed(r)+c,T<1&&requestAnimationFrame(
x)};requestAnimationFrame(x)}function y(t){t.innerHTML=`<div class="row"></div><div class="cl"></div><div class="scan"></div><div class="tick"></div>
    <div class="lab"><span>[</span><span class="n">${t.dataset.i}</span><span>/ 07 ]  \xB7</span><span class="nm"></span></div>`}async function k(t){const a=i("\
.nm",t),r=t.dataset.n;if(s){a.textContent=r;return}t.classList.add("typing"),await new Promise(c=>setTimeout(c,350));for(let c=0;c<=r.length;c++)a.textContent=r.
slice(0,c),await new Promise(f=>setTimeout(f,45));setTimeout(()=>t.classList.remove("typing"),900)}p(".divider").forEach(y);const C=["                          \
                                                          ","                                                                                    ","            \
                                                                   .--::","                                                                         :-.:-=::==-",
"                                                         .. -- .-:::-: :--==-.=.-x--","                                                      :-::-=.:=.-+::+::.\
-=-+xXxXXXXx","                        . .   .                     ::::=-.-x+---xXx-x-.X-=:=:XX+XXx","    .....  .. ..  .. ...:::.:::...                .::-+=x+\
=xxx==XXXX+x:X+x+X:+:X=+X+","  :.: .-.:::. :: . .- ==-===- ---.:..           .:-:=+.X+==:X+.X:xXxxXX:.:xXX=Xx:+Xx","::-:=:--:+=:: :-:.==-:=-.++x+.:=- :: ...    \
  ..:=++X==:x.XX+.XXxx:XxXxX=X+.xX.X=X+.","-:-==-x+xx++.=-:+=:=-X=-=X.=X=-Xx-:=:::. :.:-.: .-=.X+=Xx:X=XXXXX+:+:XxXXX=+XXx=X+XX","++=XxXXx++X.+=x=.XX-XXxxX=x+.X\
.X+:xx=.+.:=. :=++.=.+XxXXX:+X.=:X+XX+x+xXXX+X=X=:XXxX","=XXXXx+Xx=X+X:+X=XXx++XXX.+xX+XxX=x+X=----===-.XxXXXXXX.XX:X+XXX.x.=+xxXXxX+X:x+:Xxx"],q=" .:-=+xX",X=C.
map(t=>[...t].map(a=>Math.max(0,q.indexOf(a)))),L=C[0].length,E=p(".ascii");E.forEach((t,a)=>{t.textContent=C.join(`
`),t._ph=a*17,t._sp=.55+a%3*.12});const v=new Set,o=new IntersectionObserver(t=>t.forEach(a=>a.isIntersecting?v.add(a.target):v.delete(a.target)),{rootMargin:"1\
00px"});if(E.forEach(t=>o.observe(t)),!s){let t=0;const a=r=>{requestAnimationFrame(a),!(r-t<70)&&(t=r,v.forEach(c=>{const f=(r/1e3*c._sp*24+c._ph)%(L+30)-15;c.
textContent=X.map((w,x)=>w.map((S,T)=>{if(!S)return" ";const A=T-f-(12-x)*.9;let I=S+Math.round(2.4*Math.exp(-(A*A)/40));return Math.random()<.015&&(I+=Math.random()<
.5?-1:1),q[Math.max(1,Math.min(7,I))]}).join("")).join(`
`)}))};requestAnimationFrame(a)}const e=new IntersectionObserver(t=>t.forEach(a=>{if(!a.isIntersecting)return;const r=a.target;r.classList.add("in"),e.unobserve(
r),r.classList.contains("divider")&&k(r),r.id==="mock"&&typeof runJSON=="function"&&runJSON(),p(".fill",r).forEach(c=>c.style.width=c.dataset.w+"%"),p("[data-co\
unt]",r).forEach(m)}),{threshold:.18,rootMargin:"0px 0px -6% 0px"});p(".io, footer").forEach(t=>e.observe(t))})(),(()=>{var q,X;const s=document.getElementById(
"navwrap");if(!s)return;const i=document.getElementById("scrim"),p=[...s.querySelectorAll(".mtrig")];let d=null,u=null;document.querySelectorAll(".mega").forEach(
L=>L.querySelectorAll(".mh,.mi,.feat,.story,.sec").forEach((E,v)=>E.style.setProperty("--k",v)));const h=L=>{clearTimeout(u),d=L,p.forEach(E=>E.setAttribute("ar\
ia-expanded",String(E.dataset.menu===L))),document.querySelectorAll(".mega").forEach(E=>E.classList.toggle("show",E.id===L)),i.classList.toggle("show",!!L),s.classList.
toggle("open",!!L)},b=()=>{clearTimeout(u),u=setTimeout(()=>h(null),160)},l=matchMedia("(hover: hover)").matches;p.forEach(L=>{L.addEventListener("click",()=>h(
d===L.dataset.menu?null:L.dataset.menu)),l&&(L.addEventListener("mouseenter",()=>h(L.dataset.menu)),L.addEventListener("mouseleave",b))}),document.querySelectorAll(
".mega").forEach(L=>{l&&(L.addEventListener("mouseenter",()=>clearTimeout(u)),L.addEventListener("mouseleave",b))}),i.addEventListener("click",()=>h(null));const g=()=>{
i.style.top=Math.max(0,s.getBoundingClientRect().bottom)+"px"};addEventListener("scroll",()=>{d&&g()},{passive:!0});const m=h;s.querySelectorAll(".chip").forEach(
L=>{const E=v=>{v.preventDefault(),v.stopPropagation(),location.href=L.dataset.href};L.addEventListener("click",E),L.addEventListener("keydown",v=>{v.key==="Ent\
er"&&E(v)})}),p.forEach(L=>L.addEventListener("mouseenter",g)),p.forEach(L=>L.addEventListener("click",g)),addEventListener("keydown",L=>{L.key==="Escape"&&(h(null),
C())});const y=document.getElementById("sheet"),k=()=>{y.classList.add("show"),y.setAttribute("aria-hidden","false"),document.body.classList.add("lock")},C=()=>{
y&&(y.classList.remove("show"),y.setAttribute("aria-hidden","true"),document.body.classList.remove("lock"))};(q=document.getElementById("burger"))==null||q.addEventListener(
"click",k),(X=document.getElementById("sheet-x"))==null||X.addEventListener("click",C)})(),(()=>{const s=document.getElementById("mrange");if(!s)return;const i=[
{mau:1e4,plan:"free",label:"Free: $0/month"},{mau:5e4,plan:"pro",label:"Pro: $20/month"},{mau:1e5,plan:"pro",label:"Pro: $20/month"},{mau:5e5,plan:"team",label:"\
Team: $479/month"},{mau:1e6,plan:"team",label:"Team: $479/month"},{mau:null,plan:"ent",label:"Enterprise: custom pricing"}],p={USD:["$",1],EUR:["\u20AC",.92],GBP:[
"\xA3",.79]},d={free:[0,0],pro:[20,23.33],team:[479,558.83],compute:[8,8],pitr:[80,80]},u={pro:!0,team:!0};let h="USD",b=1e5;const l=document.getElementById("ma\
u"),g=document.getElementById("mfill"),m=document.getElementById("mknob"),y=document.getElementById("mplan"),k=[...document.querySelectorAll("#mticks button")],
C=E=>{const[v,o]=p[h];return v+Math.round(E*o).toLocaleString("en-US")},q=E=>{if(E==null){l.textContent="Custom";return}const v=typeof b=="number"?b:0,o=performance.
now(),e=n=>{const t=Math.min(1,(n-o)/500),a=1-Math.pow(1-t,3);l.textContent=Math.round(v+(E-v)*a).toLocaleString("en-US"),t<1&&requestAnimationFrame(e)};requestAnimationFrame(
e),b=E},X=E=>{const v=i[E],o=E/5*100;g.style.width=o+"%",m.style.left=o+"%",k.forEach((n,t)=>n.classList.toggle("on",t===E)),q(v.mau),v.mau==null&&(b=null);const e=d[v.
plan];y.textContent=v.plan==="ent"?v.label:v.label.split(":")[0]+": "+C(e?e[0]:0)+"/month",document.querySelectorAll(".plan").forEach(n=>n.classList.toggle("sel",
n.dataset.plan===v.plan))};s.addEventListener("input",()=>X(+s.value)),k.forEach(E=>E.addEventListener("click",()=>{s.value=E.dataset.i,X(+E.dataset.i)}));const L=E=>{
document.querySelectorAll("[data-price]").forEach(v=>{const o=v.dataset.price,e=d[o];if(!e)return;const n=o==="compute"||o==="pitr"?"from "+C(e[0]):C(u[o]===!1?
e[1]:e[0]);v.textContent!==n&&(v.textContent=n,E&&(v.classList.remove("flash"),v.offsetWidth,v.classList.add("flash")))}),document.querySelectorAll("[data-save]").
forEach(v=>{const o=v.dataset.save,e=d[o];v.textContent="Save "+C((e[1]-e[0])*12),v.style.opacity=u[o]?1:0}),X(+s.value)};document.querySelectorAll("[data-bill]").
forEach(E=>{const v=()=>{const o=E.dataset.bill;u[o]=!u[o],E.setAttribute("aria-checked",String(u[o])),L(!0)};E.closest("label").addEventListener("click",o=>{o.
preventDefault(),v()}),E.addEventListener("keydown",o=>{(o.key===" "||o.key==="Enter")&&(o.preventDefault(),v())})}),document.getElementById("cur").addEventListener(
"change",E=>{h=E.target.value,L(!0)}),document.querySelectorAll(".plan").forEach(E=>E.querySelectorAll(".fl").forEach((v,o)=>v.style.setProperty("--k",o))),L(!1)})(),
(()=>{const s=matchMedia("(prefers-reduced-motion: reduce)").matches,i=l=>{if(l._typed||s)return;l._typed=!0;const g=l.innerHTML,m=document.createElement("div");
m.innerHTML=g;const y=m.textContent.length;let k=0;const C=(X,L)=>{let E="",v=0,o=0;for(let e=0;e<X.length&&v<L;){if(X[e]==="<"){const n=X.indexOf(">",e),t=X.slice(
e,n+1);o+=t[1]==="/"?-1:1,E+=t,e=n+1;continue}if(X[e]==="&"){const n=X.indexOf(";",e);E+=X.slice(e,n+1),e=n+1,v++;continue}E+=X[e++],v++}return E+"</span>".repeat(
Math.max(0,o))};l.style.minHeight=l.offsetHeight+"px";const q=()=>{k+=3,l.innerHTML=C(g,k)+'<span class="cur" style="display:inline-block;width:7px;height:15px;\
background:var(--accent);vertical-align:-2px"></span>',k<y?setTimeout(q,14):l.innerHTML=g};q()},p=new IntersectionObserver(l=>l.forEach(g=>{g.isIntersecting&&(i(
g.target),p.unobserve(g.target))}),{threshold:.4});document.querySelectorAll("[data-type]").forEach(l=>p.observe(l));const d=document.getElementById("dbrows");if(!d)
return;d.addEventListener("click",l=>{const g=l.target.closest(".bool");if(!g)return;const m=g.textContent==="true"?"false":"true";g.textContent=m,g.classList.toggle(
"t",m==="true")});const u=[["Add pgvector index","lena.park"],["Enable PITR backups","tim.parker"],["Invite design team","nancy.chen"],["Rotate API keys","sam.r\
eyes"]];let h=6,b=0;s||setInterval(()=>{if(document.hidden||d.getBoundingClientRect().bottom<0||d.getBoundingClientRect().top>innerHeight)return;const[l,g]=u[b++%
u.length],y=new Date(2026,10,8+h,9+h%8,h*7%60).toISOString().slice(0,16).replace("T"," "),k=document.createElement("tr");k.className="new",k.style.cssText="opac\
ity:1;transform:none",k.innerHTML=`<td class="m">${h++}</td><td>${l}</td><td class="m"><span class="bool">false</span></td><td class="m">${g}</td><td class="m">${y}\
</td>`,d.appendChild(k),d.firstElementChild.remove()},3200)})(),document.querySelectorAll("[data-form]").forEach(s=>{s.addEventListener("submit",i=>{i.preventDefault();
let p=null;s.querySelectorAll("[required]").forEach(h=>{const b=h.type==="email"?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(h.value):h.value.trim()!=="";h.classList.toggle(
"err",!b),!b&&!p&&(p=h)});const d=s.querySelector(".fmsg");if(p){d&&(d.textContent=p.type==="email"?"Please enter a valid work email.":"Please fill in the highl\
ighted fields."),p.focus();return}d&&(d.textContent="");const u=s.querySelector("button[type=submit]");u.disabled=!0,u.textContent="Sending\u2026",setTimeout(()=>{
var h;return(h=s.querySelector(".done-state"))==null?void 0:h.classList.add("show")},700)}),s.addEventListener("input",i=>i.target.classList.remove("err"))}),window.
pbToast=s=>{let i=document.querySelector(".toast");i||(i=document.createElement("div"),i.className="toast",document.body.appendChild(i)),i.innerHTML='<svg class\
="i"><use href="#i-check"/></svg>'+s,i.classList.add("show"),clearTimeout(i._h),i._h=setTimeout(()=>i.classList.remove("show"),2200)},(()=>{const s=document.getElementById(
"rolef");s&&s.addEventListener("click",p=>{const d=p.target.closest("[data-f]");d&&(s.querySelectorAll(".pill-f").forEach(u=>u.classList.toggle("on",u===d)),document.
querySelectorAll("#roles a").forEach(u=>{const h=d.dataset.f==="All"||u.dataset.dep===d.dataset.f;u.style.display=h?"":"none",h&&(u.style.animation="none",u.offsetWidth,
u.style.animation="rowin .4s var(--ease) both")}))});const i=document.getElementById("regf");i&&i.addEventListener("click",p=>{const d=p.target.closest("[data-r\
]");d&&(i.querySelectorAll(".pill-f").forEach(u=>u.classList.toggle("on",u===d)),document.querySelectorAll("#svcs .svc").forEach(u=>u.classList.toggle("hide",d.
dataset.r!=="all"&&!u.dataset.regions.includes(d.dataset.r))))})})(),(()=>{var h;const s=document.getElementById("svcs");if(!s)return;s.querySelectorAll(".bars9\
0").forEach(b=>{const l=(b.dataset.d||"").split(",").filter(Boolean).map(Number),g=(b.dataset.o||"").split(",").filter(Boolean).map(Number);let m="";for(let y=0;y<
90;y++)m+=`<i style="--k:${y}" class="${l.includes(y)?"d":g.includes(y)?"o":""}" data-day="${89-y}"></i>`;b.innerHTML=m});const i=document.createElement("div");
i.className="tip",document.body.appendChild(i);const p=b=>new Date(2026,10,28-b).toLocaleDateString("en-US",{month:"short",day:"numeric"});s.addEventListener("m\
ousemove",b=>{const l=b.target.closest(".bars90 i");if(!l){i.classList.remove("show");return}const g=l.classList.contains("o")?"Outage \xB7 18 min":l.classList.
contains("d")?"Degraded \xB7 42 min":"No downtime";i.textContent=p(+l.dataset.day)+" \u2014 "+g;const m=l.getBoundingClientRect();i.style.left=m.left+m.width/2+
"px",i.style.top=m.top+"px",i.classList.add("show")}),s.addEventListener("mouseleave",()=>i.classList.remove("show")),(h=document.getElementById("subbtn"))==null||
h.addEventListener("click",()=>pbToast("Subscribed to status updates"));const d=document.getElementById("upd");let u=2;setInterval(()=>{u++,d.textContent=u+" mi\
nutes"},6e4)})(),(()=>{const s=document.getElementById("q");if(!s)return;const i=document.getElementById("hl"),p=document.getElementById("lns"),d=document.getElementById(
"res"),u=document.getElementById("rstat"),h=document.getElementById("rmeta"),b=/\b(select|from|join|on|where|group by|order by|desc|asc|as|and|or|false|true|null|alter|table|enable|row|level|security|create|index|using|policy|for|to|limit|insert|into|values)\b/gi,
l=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;"),g=e=>l(e).split(`
`).map(n=>{const t=n.indexOf("--");let a=t>=0?n.slice(0,t):n,r=t>=0?'<span class="cm">'+n.slice(t)+"</span>":"";return a=a.replace(/('[^']*')/g,"$1").replace(
b,c=>'<span class="kw">'+c+"</span>").replace(/\b(count|sum|avg|now|to_tsvector)\b(?=\()/g,'<span class="fn">$1</span>').replace(/\u0001([^\u0002]*)\u0002/g,'<s\
pan class="sx">$1</span>'),a+r}).join(`
`),m=()=>{i.innerHTML=g(s.value)+`
`,p.innerHTML=s.value.split(`
`).map((e,n)=>n+1).join("<br>"),s.style.height="auto"};s.addEventListener("input",m),s.addEventListener("scroll",()=>{i.scrollTop=s.scrollTop,i.scrollLeft=s.scrollLeft}),
s.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key==="Enter"&&(e.preventDefault(),X()),e.key==="Tab"){e.preventDefault();const n=s.selectionStart;
s.setRangeText("  ",n,s.selectionEnd,"end"),m()}});const y={base:{sql:`-- Open todos per owner, highest priority first
select p.username, count(*) as open_todos
from todos t
join profiles p on p.id = t.owner
where t.done = false
group by p.username
order by open_todos desc;`,cols:["username","open_todos"],rows:[["tim",5],["nancy",3],["emma",2],["lena",1]],ms:11},byprio:{sql:`-- Count todos by priority
select priority, count(*) as total
from todos
group by priority
order by total desc;`,cols:["priority","total"],rows:[["high",5],["medium",4],["low",3]],ms:7},rls:{sql:`-- Enable Row Level Security on todos
alter table todos enable row level security;

create policy "Owners can read their todos"
on todos for select
using ( auth.uid() = owner );`,cols:["status"],rows:[["ALTER TABLE"],["CREATE POLICY"]],ms:4},fts:{sql:`-- Add a full-text index on task
create index todos_task_fts
on todos using gin ( to_tsvector('english', task) );`,cols:["status"],rows:[["CREATE INDEX"]],ms:38},rt:{sql:`-- Realtime: listen to inserts
alter publication pushbase_realtime add table todos;

-- then in your app:
-- pushbase.channel('todos').on('INSERT', handle).subscribe()`,cols:["status"],rows:[["ALTER PUBLICATION"]],ms:6}};let k=y.base,C="table";const q=()=>{const{cols:e,
rows:n}=k;if(C==="json")d.innerHTML="<pre>"+l(JSON.stringify(n.map(t=>Object.fromEntries(e.map((a,r)=>[a,t[r]]))),null,2))+"</pre>";else if(C==="explain")d.innerHTML=
"<pre>"+l(`Sort  (cost=24.31..24.32 rows=4 width=40) (actual time=0.081..0.082 rows=${n.length} loops=1)
  ->  HashAggregate  (cost=24.20..24.27 rows=4 width=40)
        ->  Hash Join  (cost=1.09..23.95 rows=50 width=32)
              Hash Cond: (t.owner = p.id)
              ->  Seq Scan on todos t  (cost=0.00..18.50 rows=425 width=16)
                    Filter: (NOT done)
Planning Time: 0.142 ms
Execution Time: ${k.ms}.0 ms`)+"</pre>";else if(C==="chart"){const t=n.filter(r=>typeof r[1]=="number"),a=Math.max(1,...t.map(r=>r[1]));d.innerHTML=t.length?'<d\
iv class="bars">'+t.map((r,c)=>`<div><span>${l(String(r[0]))}</span><i style="width:${r[1]/a*100}%;animation-delay:${c*60}ms"></i><span>${r[1]}</span></div>`).join(
"")+"</div>":"<pre>No numeric column to chart.</pre>"}else d.innerHTML="<table><thead><tr>"+e.map(t=>"<th>"+t+"</th>").join("")+"</tr></thead><tbody>"+n.map((t,a)=>'\
<tr style="--k:'+a+'">'+t.map(r=>typeof r=="number"?'<td class="n">'+r+"</td>":"<td>"+l(String(r))+"</td>").join("")+"</tr>").join("")+"</tbody></table>";h.textContent=
n.length+(n.length===1?" row":" rows")+" \xB7 "+k.ms+" ms"},X=()=>{const e=s.value.trim().toLowerCase(),n=Object.values(y).find(t=>t.sql.trim().toLowerCase()===
e);d.classList.add("loading"),u.textContent="RUNNING",setTimeout(()=>{d.classList.remove("loading"),n?(k=n,u.textContent="SUCCESS"):/^\s*(--.*\n\s*)*select\b/i.
test(e)?(k={cols:["id","task","done","priority"],rows:[[1,"Design onboarding flow","true","high"],[2,"Ship pricing page","false","high"],[3,"Write RLS policies",
"true","medium"],[4,"Set up edge function","false","low"]],ms:9},u.textContent="SUCCESS"):(k={cols:["status"],rows:[["OK"]],ms:3},u.textContent="SUCCESS"),q()},
450)};document.getElementById("run").addEventListener("click",X),document.getElementById("fmt").addEventListener("click",()=>{s.value=s.value.replace(/[ \t]+/g,
" ").replace(/ *\n */g,`
`).trim(),m(),pbToast("Formatted")}),document.getElementById("explain").addEventListener("click",()=>{C="explain",E(),q()}),document.getElementById("newtab").addEventListener(
"click",()=>{s.value=`-- New query
select * from todos limit 10;`,m(),s.focus()}),document.querySelectorAll(".tries [data-q]").forEach(e=>e.addEventListener("click",()=>{s.value=y[e.dataset.q].sql,
m(),X()}));const L=document.getElementById("rtabs"),E=()=>L.querySelectorAll("[data-v]").forEach(e=>e.classList.toggle("on",e.dataset.v===C));L.addEventListener(
"click",e=>{const n=e.target.closest("[data-v]");n&&(C=n.dataset.v,E(),q())}),document.querySelectorAll(".tblrow").forEach(e=>e.addEventListener("click",()=>{const n=e.
classList.contains("on");e.classList.toggle("on",!n),n||(s.value=`select * from ${e.dataset.t} limit 10;`,m())})),document.querySelectorAll("[data-pt]").forEach(
e=>e.addEventListener("click",()=>{document.querySelectorAll("[data-pt]").forEach(n=>n.classList.toggle("on",n===e)),e.dataset.pt!=="SQL"&&pbToast(e.dataset.pt+
" playground \u2014 coming soon in this demo")})),document.getElementById("share").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.
href)}catch{}pbToast("Sandbox link copied")}),document.querySelectorAll("[data-copy]").forEach(e=>e.addEventListener("click",async()=>{try{await navigator.clipboard.
writeText(e.closest("div").nextElementSibling.textContent)}catch{}pbToast("Copied")})),document.querySelector(".schema .sh button").addEventListener("click",()=>pbToast(
"Schema refreshed"));const v=document.getElementById("sbx");let o=23*3600+2460+8;setInterval(()=>{o=Math.max(0,o-1);const e=String(o/3600|0).padStart(2,"0"),n=String(
o%3600/60|0).padStart(2,"0"),t=String(o%60).padStart(2,"0");v.textContent=`SANDBOX \xB7 EXPIRES IN ${e}:${n}:${t}`},1e3),s.value=y.base.sql,m(),q()})(),document.
addEventListener("keydown",s=>{const i=s.target.closest&&s.target.closest("a[role=link]:not([href])");i&&(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),i.click())}),
document.addEventListener("click",s=>{s.target.closest("[data-soon]")&&(s.preventDefault(),pbToast("That page isn\u2019t part of this demo yet"))}),(()=>{const s=p=>p.
replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),i={js:/\b(import|from|export|default|async|function|const|let|await|return|new|true|false|null)\b/g,
sql:/\b(create|policy|on|for|select|insert|update|delete|to|using|with|check|alter|table|enable|row|level|security|authenticated|and|or|where|from)\b/gi,sh:/^(npx|npm|pnpm|pushbase)\b/gm,
toml:/^\[[^\]]+\]/gm};document.querySelectorAll("pre[data-hl]").forEach(p=>{const d=p.dataset.hl,u=p.textContent,h=[],b=g=>"\0"+(h.push(g)-1)+"";let l=s(u);l=l.
replace(/(\/\/[^\n]*|--[^\n]*|#[^\n]*)/g,g=>d==="sh"&&g[0]==="-"?g:b(`<span class="cm">${g}</span>`)),l=l.replace(/('[^'\n]*'|"[^"\n]*")/g,g=>b(`<span class="sx\
">${g}</span>`)),i[d]&&(l=l.replace(i[d],g=>b(`<span class="kw">${g}</span>`))),d==="js"&&(l=l.replace(/\.([a-zA-Z]+)(?=\()/g,(g,m)=>"."+b(`<span class="fn">${m}\
</span>`))),l=l.replace(/\u0000(\d+)\u0001/g,(g,m)=>h[m]).replace(/\u0000(\d+)\u0001/g,(g,m)=>h[m]),p.innerHTML=l}),document.querySelectorAll(".cb-h button").forEach(
p=>p.addEventListener("click",async()=>{const d=p.closest(".cb").querySelector("pre").textContent;try{await navigator.clipboard.writeText(d)}catch{}p.classList.
add("ok"),p.innerHTML='<svg class="i"><use href="#i-check"/></svg>',setTimeout(()=>{p.classList.remove("ok"),p.innerHTML='<svg class="i"><use href="#i-copy"/></\
svg>'},1600),pbToast("Copied to clipboard")}))})(),(()=>{if(!document.getElementById("dtop"))return;const i=document.getElementById("dnav");document.getElementById(
"dburger").addEventListener("click",()=>i.classList.toggle("show")),i.addEventListener("click",o=>{o.target.closest("a:not([data-soon])")&&i.classList.remove("s\
how")});const p=[...document.querySelectorAll(".toc a[data-to]")],d=p.map(o=>document.getElementById(o.dataset.to)).filter(Boolean);if(p.forEach(o=>o.addEventListener(
"click",()=>{const e=document.getElementById(o.dataset.to);e&&e.scrollIntoView({behavior:"smooth",block:"start"})})),d.length){const o=()=>{let e=d[0];d.forEach(
n=>{n.getBoundingClientRect().top<200&&(e=n)}),innerHeight+scrollY>=document.documentElement.scrollHeight-4&&(e=d[d.length-1]),p.forEach(n=>n.classList.toggle("\
on",n.dataset.to===e.id))};addEventListener("scroll",o,{passive:!0}),o()}document.querySelectorAll("[data-fb]").forEach(o=>o.addEventListener("click",()=>{o.parentElement.
innerHTML='<span style="color:var(--fg-accent)">Thanks for the feedback!</span>'}));const u=document.getElementById("runq");u&&u.addEventListener("click",()=>{const o=document.
getElementById("resp"),e=o._h||(o._h=o.innerHTML);o.innerHTML='<span class="pr">// running\u2026</span>',u.disabled=!0,setTimeout(()=>{o.innerHTML=e,o._typed=!1,
o.style.minHeight="",u.disabled=!1,document.getElementById("rstat").textContent="200 OK \xB7 "+(38+Math.round(Math.random()*40))+" ms"},520)});const h=[["Guides",
"Introduction","Start \u203A Overview","Learn how to get up and running with Pushbase.","/docs","docs"],["Guides","Use Pushbase with Next.js","Start \u203A Quickstar\
ts","Create a project, add sample data and query it from Next.js.","/docs/getting-started","docs"],["Guides","Row Level Security","Database \u203A Security","Se\
cure your data with Postgres policies. RLS decides which rows each user can read and write.","/docs/row-level-security","docs"],["Guides","Testing row level pol\
icies","Database \u203A Security","Check policies as different roles before shipping.","/docs/row-level-security","docs"],["Guides","RLS performance recommendat\
ions","Database \u203A Troubleshooting","Wrap auth.uid() in a select and index policy columns.","/docs/row-level-security","docs"],["Guides","Server-side auth",
"Auth \u203A Guides","Cookie-based sessions for SSR frameworks.","/docs/server-side-auth","docs"],["Guides","Data branching","Database \u203A Branching","A full\
 copy of your database for every pull request.","/product/branching","docs"],["Guides","Pricing and plans","Platform \u203A Billing","Free, Pro, Team and Enterp\
rise plans.","/pricing","docs"],["Reference","Fetch data","JavaScript \u203A select()","Perform a SELECT query on the table or view.","/docs/api","code"],["Refe\
rence","enable row level security","SQL \u203A ALTER TABLE","alter table todos enable row level security;","/docs/row-level-security","code"],["Reference","auth\
.uid()","Auth \u203A Helper functions","Returns the ID of the user making the request.","/docs/row-level-security","code"],["Reference","createServerClient()","\
SSR \u203A Clients","Create a client per request that reads and writes auth cookies.","/docs/server-side-auth","code"],["Reference","Changelog","Platform \u203A Rele\
ases","New updates and improvements to Pushbase.","/changelog","list"],["Reference","API status","Platform \u203A Status","Live uptime for every region.","/stat\
us","activity"],["Reference","SQL playground","Tools \u203A Playground","Run queries against a sandbox database in the browser.","/playground","term"]],b=document.
createElement("div");b.className="ksc",b.setAttribute("role","dialog"),b.setAttribute("aria-label","Search docs"),b.innerHTML='<div class="kbox"><div class="kin\
"><svg class="i"><use href="#i-search"/></svg><input id="kq" placeholder="Search docs\u2026" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div><div class="kr\
es" id="kres"></div><div class="kft"><span><kbd>\u2191</kbd><kbd>\u2193</kbd>navigate</span><span><kbd>\u21B5</kbd>open</span><span><kbd>\u2318</kbd><kbd>I</kbd>ask AI</span></div>\
</div>',document.body.appendChild(b);const l=b.querySelector("#kq"),g=b.querySelector("#kres");let m=[],y=0;const k=o=>o.replace(/[&<>]/g,e=>({"&":"&amp;","<":"\
&lt;",">":"&gt;"})[e]),C=(o,e)=>{if(!e)return k(o);const n=o.toLowerCase().indexOf(e.toLowerCase());return n<0?k(o):k(o.slice(0,n))+"<mark>"+k(o.slice(n,n+e.length))+
"</mark>"+k(o.slice(n+e.length))},q=()=>{const o=l.value.trim(),e=o.toLowerCase().split(/\s+/).filter(Boolean),n=h.filter(r=>!e.length||e.every(c=>(r[1]+" "+r[2]+
" "+r[3]).toLowerCase().includes(c))).sort((r,c)=>c[1].toLowerCase().includes(o.toLowerCase())-r[1].toLowerCase().includes(o.toLowerCase()));let t="",a="";m=[],
n.slice(0,7).forEach(r=>{r[0]!==a&&(a=r[0],t+=`<div class="kg">[ ${a.toUpperCase()} ]</div>`),m.push(r[4]),t+=`<div class="kr" data-k="${m.length-1}"><span clas\
s="ki"><svg class="i"><use href="#i-${r[5]}"/></svg></span><span><b>${C(r[1],o)}</b><small>${r[2].replace("\u203A","&rsaquo;")}</small><em>${k(r[3])}</em></span\
><svg class="i"><use href="#i-arrow-r"/></svg></div>`}),n.length||(t+=`<div class="kempty">No results for \u201C${k(o)}\u201D</div>`),o&&(t+='<div class="kg">[ \
ASK AI ]</div>',m.push("ai"),t+=`<div class="kr" data-k="${m.length-1}"><span class="ki"><svg class="i"><use href="#i-sparkles"/></svg></span><span><b>Ask the A\
ssistant: \u201C${k(o)}\u201D</b><small>Get an answer written from the docs</small></span><svg class="i"><use href="#i-arrow-r"/></svg></div>`),g.innerHTML=t,y=
0,X()},X=()=>g.querySelectorAll(".kr").forEach(o=>{const e=+o.dataset.k===y;o.classList.toggle("on",e),e&&o.scrollIntoView({block:"nearest"})}),L=o=>{const e=m[o];
if(e){if(e==="ai"){v(),pbToast("The Assistant isn\u2019t connected in this demo");return}location.href=e}},E=()=>{b.classList.add("show"),l.value="",q(),l.focus()},
v=()=>b.classList.remove("show");document.getElementById("dsearch").addEventListener("click",E),b.addEventListener("click",o=>{o.target===b&&v();const e=o.target.
closest(".kr");e&&L(+e.dataset.k)}),g.addEventListener("mousemove",o=>{const e=o.target.closest(".kr");e&&+e.dataset.k!==y&&(y=+e.dataset.k,X())}),l.addEventListener(
"input",q),addEventListener("keydown",o=>{if((o.metaKey||o.ctrlKey)&&o.key.toLowerCase()==="k"){o.preventDefault(),b.classList.contains("show")?v():E();return}if(!b.
classList.contains("show")){o.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&(o.preventDefault(),E());return}o.key==="Escape"?v():o.key==="A\
rrowDown"?(o.preventDefault(),y=Math.min(m.length-1,y+1),X()):o.key==="ArrowUp"?(o.preventDefault(),y=Math.max(0,y-1),X()):o.key==="Enter"?(o.preventDefault(),L(
y)):(o.metaKey||o.ctrlKey)&&o.key.toLowerCase()==="i"&&(o.preventDefault(),m.length&&L(m.length-1))})})(),(R=document.getElementById("clsub"))==null||R.addEventListener(
"submit",s=>{s.preventDefault();const i=s.target.querySelector("input");if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)){i.classList.add("err"),i.focus();return}
i.classList.remove("err"),i.value="",pbToast("You\u2019re subscribed to the changelog")}),(()=>{const s=document.getElementById("blf");if(s){const d=[...document.
querySelectorAll("#posts .post")],u=document.getElementById("blmore");let h=6,b="All";const l=g=>{const m=d.filter(y=>b==="All"||y.dataset.c===b);d.forEach(y=>y.
classList.add("hide")),m.slice(0,h).forEach((y,k)=>{y.classList.remove("hide"),g&&(y.classList.remove("pop"),y.offsetWidth,y.style.animationDelay=k*.04+"s",y.classList.
add("pop"))}),u.style.display=m.length>h?"":"none",document.getElementById("blnone").style.display=m.length?"none":""};s.addEventListener("click",g=>{const m=g.
target.closest("button");m&&(s.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y===m)),b=m.dataset.c,h=6,l(!0))}),u.addEventListener("click",()=>{
h+=3,l(!0)}),l(!1)}const i=document.querySelector(".prog"),p=document.querySelector(".bp article");i&&p&&addEventListener("scroll",()=>{const d=p.getBoundingClientRect();
i.style.transform=`scaleX(${Math.min(1,Math.max(0,-d.top/(d.height-innerHeight)))})`},{passive:!0}),document.querySelectorAll("[data-share]").forEach(d=>d.addEventListener(
"click",async()=>{if(d.dataset.share==="copy"){try{await navigator.clipboard.writeText(location.href)}catch{}pbToast("Link copied")}else open("https://x.com/int\
ent/post?url="+encodeURIComponent(location.href)+"&text="+encodeURIComponent(document.title),"_blank","noopener")}))})(),(()=>{if(!document.querySelector(".au"))
return;const s=(e,n=document)=>n.querySelector(e),i=(e,n=document)=>[...n.querySelectorAll(e)],p={get:e=>{try{return sessionStorage.getItem("pb_"+e)||""}catch{return""}},
set:(e,n)=>{try{sessionStorage.setItem("pb_"+e,n)}catch{}}},d=e=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e),u=(e,n=650)=>setTimeout(()=>{location.href=e},n),h=(e,n)=>{
e.disabled=!0,e._t=e._t||e.innerHTML,e.innerHTML='<span class="spin"></span>'+(n||e.textContent)},b=e=>{e.disabled=!1,e._t&&(e.innerHTML=e._t)},l=e=>{var n;e.classList.
add("err"),(n=e.closest(".fld, .otp"))==null||n.classList.remove("shake"),e.offsetWidth,(e.closest(".fld")||e).classList.add("shake"),e.focus()};document.addEventListener(
"input",e=>{var n;return(n=e.target.classList)==null?void 0:n.remove("err")}),i("[data-keep]").forEach(e=>{e.value||(e.value=p.get(e.dataset.keep)),e.addEventListener(
"input",()=>p.set(e.dataset.keep,e.value.trim()))}),i("[data-fill]").forEach(e=>{const n=p.get(e.dataset.fill);n&&(e.textContent=n)}),i("[data-toast]").forEach(
e=>e.addEventListener("click",()=>pbToast(e.dataset.toast))),i("[data-eye]").forEach(e=>e.addEventListener("click",()=>{const n=e.previousElementSibling,t=n.type===
"password";n.type=t?"text":"password",e.innerHTML=`<svg class="i"><use href="#i-${t?"x":"eye"}"/></svg>`,e.setAttribute("aria-label",t?"Hide password":"Show pas\
sword")})),i("[data-opts]").forEach(e=>e.addEventListener("click",n=>{const t=n.target.closest(".opt");t&&i(".opt",e).forEach(a=>a.classList.toggle("on",a===t))}));
const g=s("#pass"),m=s("#meter"),y=s("#rules"),k=e=>{const n={len:e.length>=8,case:/[a-z]/.test(e)&&/[A-Z]/.test(e),num:/\d/.test(e),sym:/[^A-Za-z0-9]/.test(e)};
return[n,Object.values(n).filter(Boolean).length]};g&&m&&g.addEventListener("input",()=>{const e=g.value;m.hidden=y.hidden=!e;const[n,t]=k(e),a=["#e5372b","#e53\
72b","#c98204","#c98204","var(--info)"],r=["Too weak","Weak","Fair","Good","Strong"];i(".bars i",m).forEach((x,S)=>x.style.background=S<t?a[t]:"");const c={len:"\
use 8 or more characters",case:"mix upper and lowercase",num:"add a number",sym:"add a special character"},f=Object.keys(n).find(x=>!n[x]),w=s("small",m);w.textContent=
r[t]+(f?" \xB7 "+c[f]:""),w.style.color=t?a[t]:"",i("li",y).forEach(x=>{const S=n[x.dataset.r];x.classList.toggle("ok",S),s("use",x).setAttribute("href",S?"#i-c\
heck-circle":"#i-x")})});let C=3;i("form[data-auth]").forEach(e=>e.addEventListener("submit",n=>{n.preventDefault();const t=e.dataset.auth,a=s("button[type=subm\
it]",e),r=s("#email",e);if(r&&!d(r.value.trim()))return l(r);if(t==="signin"){const c=s("#pass",e);if(!c.value)return l(c);h(a,"Signing in"),setTimeout(()=>{if(c.
value.length<8){b(a),C=Math.max(0,C-1),s("#err").hidden=!1;const f=s("#perr");f.hidden=!1,f.textContent=C?`Incorrect password. ${C} attempt${C>1?"s":""} left.`:
"Too many attempts. Reset your password to continue.",l(c);return}u("/two-factor",0)},700)}else if(t==="otp"){const c=i("#otp input");if(c.map(w=>w.value).join(
"").length<6){s("#otp").classList.add("err"),c.find(w=>!w.value).focus();return}h(a,"Verifying"),u("/onboarding/organization",800)}else if(t==="sso")h(a,"Redire\
cting"),setTimeout(()=>{b(a),pbToast("SSO isn\u2019t connected in this demo")},900);else if(t==="signup"){const c=s("#pass",e);if(k(c.value)[1]<3)return y.hidden=
m.hidden=!1,c.dispatchEvent(new Event("input")),l(c);h(a,"Creating account"),u("/check-email")}else if(t==="forgot")h(a,"Sending"),u("/reset-link-sent");else if(t===
"reset"){const c=s("#pass",e),f=s("#pass2",e);if(k(c.value)[1]<3)return y.hidden=m.hidden=!1,c.dispatchEvent(new Event("input")),l(c);if(c.value!==f.value)return s(
"#merr").hidden=!1,l(f);s("#merr").hidden=!0,h(a,"Updating"),u("/password-updated")}else if(t==="org"){const c=s("#org");if(!c.value.trim())return l(c);h(a,"Cre\
ating"),u("/onboarding/project")}else if(t==="project"){const c=s("#proj"),f=s("#dbpass");if(!c.value.trim())return l(c);if(f.value.length<8)return s("#dbhint").
textContent="Use at least 8 characters.",s("#dbhint").className="hint bad",l(f);h(a,"Creating project"),u("/onboarding/invite",1100)}else if(t==="invite"){const c=i(
"#invs input").find(w=>w.value.trim()&&!d(w.value.trim()));if(c)return l(c);const f=i("#invs input").filter(w=>w.value.trim()).length;if(!f){pbToast("Add at lea\
st one email, or skip for now"),s("#invs input").focus();return}h(a,"Sending"),setTimeout(()=>pbToast(`${f} invite${f>1?"s":""} sent`),500),u("/onboarding/done",
1200)}}));const q=s("form[data-auth=sso] #email");if(q){const e=()=>{const n=(q.value.split("@")[1]||"").split(".")[0],t=s("#idp"),a=s("#ssobtn");if(d(q.value.trim())&&
n){const r=n[0].toUpperCase()+n.slice(1);t.textContent=`We found ${r} \xB7 Okta SAML`,t.className="hint good",a.textContent="Continue to Okta"}else t.textContent=
"We\u2019ll look up your company\u2019s identity provider.",t.className="hint",a.textContent="Continue"};q.addEventListener("input",e),e()}const X=s("#otp");if(X){
const e=i("input",X);e[0].focus(),e.forEach((n,t)=>{n.addEventListener("input",()=>{X.classList.remove("err"),s("#oerr").hidden=!0,n.value=n.value.replace(/\D/g,
"").slice(-1),n.value&&(n.classList.add("f"),setTimeout(()=>n.classList.remove("f"),160),e[t+1]?e[t+1].focus():s("form[data-auth=otp]").requestSubmit())}),n.addEventListener(
"keydown",a=>{a.key==="Backspace"&&!n.value&&e[t-1]&&(e[t-1].focus(),e[t-1].value=""),a.key==="ArrowLeft"&&e[t-1]&&e[t-1].focus(),a.key==="ArrowRight"&&e[t+1]&&
e[t+1].focus()}),n.addEventListener("paste",a=>{const r=(a.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);r&&(a.preventDefault(),[...r].forEach(
(c,f)=>{e[f]&&(e[f].value=c)}),(e[r.length]||e[5]).focus(),r.length===6&&s("form[data-auth=otp]").requestSubmit())})})}const L=s("[data-count-down]");if(L){let e=+L.
dataset.countDown;const n=setInterval(()=>{e--,L.textContent=`0:${String(e).padStart(2,"0")}`,e<=0&&(clearInterval(n),s("#resend").innerHTML='Didn\u2019t get it? Che\
ck spam, or <button class="lk" type="button" id="rs">resend the email</button>.',s("#rs").addEventListener("click",()=>pbToast("Confirmation email sent again")))},
1e3)}const E=s("#cprov");if(E){const e=new URLSearchParams(location.search).get("p")==="google",n=e?"Google":"GitHub";e&&(E.innerHTML='<svg class="i"><use href=\
"#i-google"/></svg>',document.title="Connecting to Google \u2014 Pushbase"),s("#ctitle").textContent=`Connecting to ${n}`,s("#csub").textContent=`Authorize Push\
base in the ${n} window to continue.`,s("#creopen").textContent=`Reopen ${n} window`,s("#creopen").addEventListener("click",()=>pbToast(`${n} window reopened`)),
setTimeout(()=>{const t=s("#cwait");t.innerHTML='<svg class="i"><use href="#i-check-circle"/></svg><span><b>Authorized</b><small>Taking you to your workspace\u2026</\
small></span>',s(".dots").style.opacity=.3,u("/onboarding/organization",900)},3600)}const v=s("#addinv");v&&v.addEventListener("click",()=>{const e=i("#invs .in\
v");if(e.length>=8)return pbToast("You can invite more people later");const n=e[e.length-1].cloneNode(!0);s("input",n).value="",s("#invs").appendChild(n),s("inp\
ut",n).focus()});const o=s("#gen");o&&o.addEventListener("click",()=>{const e="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!#%+",n=new Uint32Array(18);
crypto.getRandomValues(n);const t=[...n].map(c=>e[c%e.length]).join(""),a=s("#dbpass");a.value=t,a.type="text",a.classList.remove("err");const r=s("#dbhint");r.
textContent="Strong \xB7 copy it somewhere safe. You can reset it later.",r.className="hint good";try{navigator.clipboard.writeText(t)}catch{}}),i(".au-tb").forEach(
e=>{const n=i("div",e),t=matchMedia("(prefers-reduced-motion: reduce)").matches;n.forEach((a,r)=>t?a.classList.add("on"):setTimeout(()=>a.classList.add("on"),400+
r*550))})})();
