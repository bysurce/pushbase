var R,N;(()=>{const n=matchMedia("(prefers-reduced-motion: reduce)").matches,o=(s,e=document)=>e.querySelector(s),l=(s,e=document)=>[...e.querySelectorAll(s)],i=()=>document.
documentElement.style.setProperty("--pw",document.documentElement.clientWidth+"px");i(),addEventListener("resize",i);const u=o("#navwrap");if(u&&addEventListener(
"scroll",()=>u.classList.toggle("stuck",scrollY>50),{passive:!0}),o("#grid")){const s=o("#grid"),e=+(s.dataset.h||520);let a="";for(let c=64,p=0;c<1440;c+=128,p++)
a+=`<i class="v" style="left:${c}px;animation-delay:${.05*p}s"></i>`;[0,128,256,384,512].filter(c=>c<e).forEach((c,p)=>a+=`<i class="h" style="top:${c}px;animat\
ion-delay:${.1+.08*p}s"></i>`),[[424,104],[968,104]].forEach(([c,p])=>a+=`<span class="ring" style="left:${c}px;top:${p}px"><svg class="i"><use href="#i-plus"/>\
</svg></span>`),[[172,236],[1228,364],[300,364]].forEach(([c,p],L)=>{[[0,0],[0,28],[14,14],[28,0],[28,28]].forEach(([v,S],T)=>a+=`<i class="px" style="left:${c+
v}px;top:${p+S}px;--d:${(L*.7+T*.25).toFixed(2)}s"></i>`)}),[["[ 200 OK ]",88,20],["[ .SQL ]",1320,20],["[ REST ]",88,e-32],["[ .JSON ]",1306,e-32]].forEach(([c,
p,L])=>a+=`<span class="tag" style="left:${p}px;top:${L}px">${c}</span>`),s.innerHTML=a}if(o("#h1")){let s=0;l("#h1 [data-w]").forEach(e=>{e.innerHTML=e.dataset.
w.split(" ").map(a=>`<span class="w"><span style="--i:${s++}">${a}</span></span>`).join(" ")})}function m(s,e,a,c){const p=o(a,s),L=l(e,s),v=T=>{p.style.left=T.
offsetLeft+(T.parentElement!==s?T.parentElement.offsetLeft:0)+"px",p.style.width=T.offsetWidth+"px"},S=(T,q)=>{L.forEach(I=>I.classList.toggle("on",I===T)),v(T),
c&&c(T,q)};return L.forEach(T=>T.addEventListener("click",()=>S(T,!0))),addEventListener("resize",()=>v(L.find(T=>T.classList.contains("on")))),document.fonts&&
document.fonts.ready.then(()=>v(L.find(T=>T.classList.contains("on")))),v(L[0]),{btns:L,pick:S}}let k=!n,d=0;const g=o("#seg")?m(o("#seg"),"button",".thumb",(s,e)=>{
e&&(k=!1)}):null;if(g&&setInterval(()=>{k&&(d=(d+1)%4,g.pick(g.btns[d]))},2600),o("#pin")){const s=o("#pin"),e=["A todo app with teams and file uploads","A SaaS\
 dashboard with Stripe billing","An AI agent with long-term vector memory","A realtime chat with presence and typing"];n||(async()=>{const a=p=>new Promise(L=>setTimeout(
L,p));let c=0;for(await a(3200);;){const p=e[c%e.length],L=e[++c%e.length];for(let v=p.length;v>=0;v--)s.placeholder=p.slice(0,v),await a(18);await a(250);for(let v=0;v<=
L.length;v++)s.placeholder=L.slice(0,v),await a(42);await a(2800)}})(),o("#prompt").addEventListener("submit",()=>{o("#mock").scrollIntoView({behavior:"smooth",
block:"center"}),typeof runJSON=="function"&&runJSON(!0)})}if(o("#json")){const s=["[","  {",'    "id": 18,','    "task": <s>"Ship branching 2.0"</s>,','    "do\
ne": false,','    "owner": <s>"tim@persim.co"</s>',"  }","]"],e=o("#json"),a=o("#done");let c=0;async function p(){const L=++c,v=I=>new Promise(M=>setTimeout(M,
I));a.classList.remove("show");const S=s.join(`
`),T=S.replace(/<\/?s>/g,""),q=I=>{let M="",B=0,$=!1;for(let H=0;H<S.length&&B<I;){if(S.startsWith("<s>",H)){M+='<span class="s">',$=!0,H+=3;continue}if(S.startsWith(
"</s>",H)){M+="</span>",$=!1,H+=4;continue}M+=S[H].replace("<","&lt;"),H++,B++}return $&&(M+="</span>"),M};if(n){e.innerHTML=q(T.length),a.classList.add("show");
return}await v(700);for(let I=0;I<=T.length;I+=2){if(L!==c)return;e.innerHTML=q(I)+'<span class="cur"></span>',await v(14)}e.innerHTML=q(T.length),await v(200),
a.classList.add("show")}}if(o("#srcpre")){let v=function(S,T){let q="",I=0,M=0;for(let B=0;B<S.length&&I<T;){if(S[B]==="<"){const $=S.indexOf(">",B),H=S.slice(B,
$+1);M+=H[1]==="/"?-1:1,q+=H,B=$+1;continue}if(S[B]==="&"){const $=S.indexOf(";",B);q+=S.slice(B,$+1),B=$+1,I++;continue}q+=S[B++],I++}return q+"</span>".repeat(
Math.max(0,M))};var r=v;const s={js:`<span class="c">// npm install @pushbase/pushbase-js</span>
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
`},e=o("#srcpre"),a=o("#jout");let c=0,p="js";async function L(S){p=S;const T=++c,q=s[S],I=$=>new Promise(H=>setTimeout(H,$));if(n){e.innerHTML=q;return}const M=document.
createElement("pre");M.innerHTML=q;const B=M.textContent.length;a.style.opacity=.35;for(let $=0;$<=B;$+=3){if(T!==c)return;e.innerHTML=v(q,$)+'<span class="cur"\
></span>',await I(12)}e.innerHTML=q,a.style.opacity=1}m(o("#tabs"),"button",".tthumb",S=>L(S.dataset.l)),e.innerHTML=s.js,o("#copy").addEventListener("click",async S=>{
const T=document.createElement("pre");T.innerHTML=s[p];try{await navigator.clipboard.writeText(T.textContent.trim())}catch{}const q=S.currentTarget,I=o("span",q);
q.classList.add("ok"),I.textContent="Copied",setTimeout(()=>{q.classList.remove("ok"),I.textContent="Copy code"},1600)})}if(o("#cells")){const s=o("#cells"),e=o(
".hi",s),a=l(".cell",s),c=p=>{e.style.left=p.offsetLeft+"px",e.style.width=p.offsetWidth+"px"};a.forEach(p=>p.addEventListener("mouseenter",()=>c(p))),s.addEventListener(
"mouseleave",()=>c(a[0])),addEventListener("resize",()=>c(a[0])),c(a[0])}if(l(".fgrid .blk").forEach(s=>s.addEventListener("pointermove",e=>{const a=s.getBoundingClientRect();
s.style.setProperty("--mx",e.clientX-a.left+"px"),s.style.setProperty("--my",e.clientY-a.top+"px")})),o("#lat")){const s=l("#lat .tr").slice(1);let e=1;n||setInterval(
()=>{e=(e+1)%s.length,s.forEach((a,c)=>a.classList.toggle("on",c===e))},2200)}if(o("#maskline")){const s=o("#maskline"),e=s.textContent,a="abcdefghijklmnopqrstu\
vwxyz0123456789*#";n||setInterval(()=>{let c=0;const p=setInterval(()=>{s.textContent=e.split("").map((L,v)=>L===" "||L==="\xB7"||v<c?L:a[Math.random()*a.length|
0]).join(""),(c+=1)>e.length&&clearInterval(p)},28)},5200)}l(".qa button").forEach(s=>s.addEventListener("click",()=>{const e=s.parentElement,a=e.classList.contains(
"open");l(".qa",e.closest(".qs")).forEach(c=>c.classList.remove("open")),a||e.classList.add("open")}));function b(s){const e=+s.dataset.count,a=+s.dataset.dec,c=s.
dataset.suf;if(n)return;const p=performance.now(),L=1800,v=S=>{const T=Math.min(1,(S-p)/L),q=1-Math.pow(1-T,4);s.textContent=(e*q).toFixed(a)+c,T<1&&requestAnimationFrame(
v)};requestAnimationFrame(v)}function f(s){s.innerHTML=`<div class="row"></div><div class="cl"></div><div class="scan"></div><div class="tick"></div>
    <div class="lab"><span>[</span><span class="n">${s.dataset.i}</span><span>/ 07 ]  \xB7</span><span class="nm"></span></div>`}async function x(s){const e=o("\
.nm",s),a=s.dataset.n;if(n){e.textContent=a;return}s.classList.add("typing"),await new Promise(c=>setTimeout(c,350));for(let c=0;c<=a.length;c++)e.textContent=a.
slice(0,c),await new Promise(p=>setTimeout(p,45));setTimeout(()=>s.classList.remove("typing"),900)}l(".divider").forEach(f);const C=["                          \
                                                          ","                                                                                    ","            \
                                                                   .--::","                                                                         :-.:-=::==-",
"                                                         .. -- .-:::-: :--==-.=.-x--","                                                      :-::-=.:=.-+::+::.\
-=-+xXxXXXXx","                        . .   .                     ::::=-.-x+---xXx-x-.X-=:=:XX+XXx","    .....  .. ..  .. ...:::.:::...                .::-+=x+\
=xxx==XXXX+x:X+x+X:+:X=+X+","  :.: .-.:::. :: . .- ==-===- ---.:..           .:-:=+.X+==:X+.X:xXxxXX:.:xXX=Xx:+Xx","::-:=:--:+=:: :-:.==-:=-.++x+.:=- :: ...    \
  ..:=++X==:x.XX+.XXxx:XxXxX=X+.xX.X=X+.","-:-==-x+xx++.=-:+=:=-X=-=X.=X=-Xx-:=:::. :.:-.: .-=.X+=Xx:X=XXXXX+:+:XxXXX=+XXx=X+XX","++=XxXXx++X.+=x=.XX-XXxxX=x+.X\
.X+:xx=.+.:=. :=++.=.+XxXXX:+X.=:X+XX+x+xXXX+X=X=:XXxX","=XXXXx+Xx=X+X:+X=XXx++XXX.+xX+XxX=x+X=----===-.XxXXXXXX.XX:X+XXX.x.=+xxXXxX+X:x+:Xxx"],A=" .:-=+xX",X=C.
map(s=>[...s].map(e=>Math.max(0,A.indexOf(e)))),h=C[0].length,y=l(".ascii");y.forEach((s,e)=>{s.textContent=C.join(`
`),s._ph=e*17,s._sp=.55+e%3*.12});const E=new Set,w=new IntersectionObserver(s=>s.forEach(e=>e.isIntersecting?E.add(e.target):E.delete(e.target)),{rootMargin:"1\
00px"});if(y.forEach(s=>w.observe(s)),!n){let s=0;const e=a=>{requestAnimationFrame(e),!(a-s<70)&&(s=a,E.forEach(c=>{const p=(a/1e3*c._sp*24+c._ph)%(h+30)-15;c.
textContent=X.map((L,v)=>L.map((S,T)=>{if(!S)return" ";const q=T-p-(12-v)*.9;let I=S+Math.round(2.4*Math.exp(-(q*q)/40));return Math.random()<.015&&(I+=Math.random()<
.5?-1:1),A[Math.max(1,Math.min(7,I))]}).join("")).join(`
`)}))};requestAnimationFrame(e)}const t=new IntersectionObserver(s=>s.forEach(e=>{if(!e.isIntersecting)return;const a=e.target;a.classList.add("in"),t.unobserve(
a),a.classList.contains("divider")&&x(a),a.id==="mock"&&typeof runJSON=="function"&&runJSON(),l(".fill",a).forEach(c=>c.style.width=c.dataset.w+"%"),l("[data-co\
unt]",a).forEach(b)}),{threshold:.18,rootMargin:"0px 0px -6% 0px"});l(".io, footer").forEach(s=>t.observe(s))})(),(()=>{const n=document.getElementById("navwrap");
if(!n)return;const o=document.getElementById("scrim"),l=[...n.querySelectorAll(".mtrig")];let i=null,u=null;document.querySelectorAll(".mega").forEach(h=>h.querySelectorAll(
".mh,.mi,.feat,.story,.sec").forEach((y,E)=>y.style.setProperty("--k",E)));const m=h=>{clearTimeout(u),i=h,l.forEach(y=>y.setAttribute("aria-expanded",String(y.
dataset.menu===h))),document.querySelectorAll(".mega").forEach(y=>y.classList.toggle("show",y.id===h)),o.classList.toggle("show",!!h),n.classList.toggle("open",
!!h)},k=()=>{clearTimeout(u),u=setTimeout(()=>m(null),160)},d=matchMedia("(hover: hover)").matches;l.forEach(h=>{h.addEventListener("click",()=>m(i===h.dataset.
menu?null:h.dataset.menu)),d&&(h.addEventListener("mouseenter",()=>m(h.dataset.menu)),h.addEventListener("mouseleave",k))}),document.querySelectorAll(".mega").forEach(
h=>{d&&(h.addEventListener("mouseenter",()=>clearTimeout(u)),h.addEventListener("mouseleave",k))}),o.addEventListener("click",()=>m(null));const g=()=>{o.style.
top=Math.max(0,n.getBoundingClientRect().bottom)+"px"};addEventListener("scroll",()=>{i&&g()},{passive:!0});const b=m;n.querySelectorAll(".chip").forEach(h=>{const y=E=>{
E.preventDefault(),E.stopPropagation(),location.href=h.dataset.href};h.addEventListener("click",y),h.addEventListener("keydown",E=>{E.key==="Enter"&&y(E)})}),l.
forEach(h=>h.addEventListener("mouseenter",g)),l.forEach(h=>h.addEventListener("click",g)),addEventListener("keydown",h=>{h.key==="Escape"&&(m(null),X())});const f=document.
getElementById("sheet"),x=document.getElementById("burger"),C=()=>{f.style.top=Math.max(0,n.getBoundingClientRect().bottom)+"px"},A=()=>{C(),f.classList.add("sh\
ow"),f.setAttribute("aria-hidden","false"),document.body.classList.add("lock","mopen"),x.setAttribute("aria-expanded","true"),x.setAttribute("aria-label","Close\
 menu")},X=()=>{f&&(f.classList.remove("show"),f.setAttribute("aria-hidden","true"),document.body.classList.remove("lock","mopen"),x==null||x.setAttribute("aria\
-expanded","false"),x==null||x.setAttribute("aria-label","Open menu"))};x==null||x.addEventListener("click",()=>f.classList.contains("show")?X():A()),addEventListener(
"resize",()=>{f.classList.contains("show")&&(innerWidth>900?X():C())}),f==null||f.addEventListener("click",h=>{h.target.closest("a")&&X()}),f==null||f.querySelectorAll(
"details").forEach(h=>h.addEventListener("toggle",()=>{h.open&&f.querySelectorAll("details").forEach(y=>{y!==h&&(y.open=!1)})})),document.querySelectorAll(".mfo\
ot details").forEach(h=>h.addEventListener("toggle",()=>{h.open&&document.querySelectorAll(".mfoot details").forEach(y=>{y!==h&&(y.open=!1)})}))})(),(()=>{const n=document.
getElementById("mrange");if(!n)return;const o=[{mau:1e4,plan:"free",label:"Free: $0/month"},{mau:5e4,plan:"pro",label:"Pro: $20/month"},{mau:1e5,plan:"pro",label:"\
Pro: $20/month"},{mau:5e5,plan:"team",label:"Team: $479/month"},{mau:1e6,plan:"team",label:"Team: $479/month"},{mau:null,plan:"ent",label:"Enterprise: custom pr\
icing"}],l={USD:["$",1],EUR:["\u20AC",.92],GBP:["\xA3",.79]},i={free:[0,0],pro:[20,23.33],team:[479,558.83],compute:[8,8],pitr:[80,80]},u={pro:!0,team:!0};let m="\
USD",k=1e5;const d=document.getElementById("mau"),g=document.getElementById("mfill"),b=document.getElementById("mknob"),f=document.getElementById("mplan"),x=[...document.
querySelectorAll("#mticks button")],C=y=>{const[E,w]=l[m];return E+Math.round(y*w).toLocaleString("en-US")},A=y=>{if(y==null){d.textContent="Custom";return}const E=typeof k==
"number"?k:0,w=performance.now(),t=r=>{const s=Math.min(1,(r-w)/500),e=1-Math.pow(1-s,3);d.textContent=Math.round(E+(y-E)*e).toLocaleString("en-US"),s<1&&requestAnimationFrame(
t)};requestAnimationFrame(t),k=y},X=y=>{const E=o[y],w=y/5*100;g.style.width=w+"%",b.style.left=w+"%",x.forEach((r,s)=>r.classList.toggle("on",s===y)),A(E.mau),
E.mau==null&&(k=null);const t=i[E.plan];f.textContent=E.plan==="ent"?E.label:E.label.split(":")[0]+": "+C(t?t[0]:0)+"/month",document.querySelectorAll(".plan").
forEach(r=>r.classList.toggle("sel",r.dataset.plan===E.plan))};n.addEventListener("input",()=>X(+n.value)),x.forEach(y=>y.addEventListener("click",()=>{n.value=
y.dataset.i,X(+y.dataset.i)}));const h=y=>{document.querySelectorAll("[data-price]").forEach(E=>{const w=E.dataset.price,t=i[w];if(!t)return;const r=w==="comput\
e"||w==="pitr"?"from "+C(t[0]):C(u[w]===!1?t[1]:t[0]);E.textContent!==r&&(E.textContent=r,y&&(E.classList.remove("flash"),E.offsetWidth,E.classList.add("flash")))}),
document.querySelectorAll("[data-save]").forEach(E=>{const w=E.dataset.save,t=i[w];E.textContent="Save "+C((t[1]-t[0])*12),E.style.opacity=u[w]?1:0}),X(+n.value)};
document.querySelectorAll("[data-bill]").forEach(y=>{const E=()=>{const w=y.dataset.bill;u[w]=!u[w],y.setAttribute("aria-checked",String(u[w])),h(!0)};y.closest(
"label").addEventListener("click",w=>{w.preventDefault(),E()}),y.addEventListener("keydown",w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),E())})}),document.
getElementById("cur").addEventListener("change",y=>{m=y.target.value,h(!0)}),document.querySelectorAll(".plan").forEach(y=>y.querySelectorAll(".fl").forEach((E,w)=>E.
style.setProperty("--k",w))),h(!1)})(),(()=>{const n=matchMedia("(prefers-reduced-motion: reduce)").matches,o=d=>{if(d._typed||n)return;d._typed=!0;const g=d.innerHTML,
b=document.createElement("div");b.innerHTML=g;const f=b.textContent.length;let x=0;const C=(X,h)=>{let y="",E=0,w=0;for(let t=0;t<X.length&&E<h;){if(X[t]==="<"){
const r=X.indexOf(">",t),s=X.slice(t,r+1);w+=s[1]==="/"?-1:1,y+=s,t=r+1;continue}if(X[t]==="&"){const r=X.indexOf(";",t);y+=X.slice(t,r+1),t=r+1,E++;continue}y+=
X[t++],E++}return y+"</span>".repeat(Math.max(0,w))};d.style.minHeight=d.offsetHeight+"px";const A=()=>{x+=3,d.innerHTML=C(g,x)+'<span class="cur" style="displa\
y:inline-block;width:7px;height:15px;background:var(--accent);vertical-align:-2px"></span>',x<f?setTimeout(A,14):d.innerHTML=g};A()},l=new IntersectionObserver(
d=>d.forEach(g=>{g.isIntersecting&&(o(g.target),l.unobserve(g.target))}),{threshold:.4});document.querySelectorAll("[data-type]").forEach(d=>l.observe(d));const i=document.
getElementById("dbrows");if(!i)return;i.addEventListener("click",d=>{const g=d.target.closest(".bool");if(!g)return;const b=g.textContent==="true"?"false":"true";
g.textContent=b,g.classList.toggle("t",b==="true")});const u=[["Add pgvector index","lena.park"],["Enable PITR backups","tim.parker"],["Invite design team","nan\
cy.chen"],["Rotate API keys","sam.reyes"]];let m=6,k=0;n||setInterval(()=>{if(document.hidden||i.getBoundingClientRect().bottom<0||i.getBoundingClientRect().top>
innerHeight)return;const[d,g]=u[k++%u.length],f=new Date(2026,10,8+m,9+m%8,m*7%60).toISOString().slice(0,16).replace("T"," "),x=document.createElement("tr");x.className=
"new",x.style.cssText="opacity:1;transform:none",x.innerHTML=`<td class="m">${m++}</td><td>${d}</td><td class="m"><span class="bool">false</span></td><td class=\
"m">${g}</td><td class="m">${f}</td>`,i.appendChild(x),i.firstElementChild.remove()},3200)})(),document.querySelectorAll("[data-form]").forEach(n=>{n.addEventListener(
"submit",o=>{o.preventDefault();let l=null;n.querySelectorAll("[required]").forEach(m=>{const k=m.type==="email"?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value):m.value.
trim()!=="";m.classList.toggle("err",!k),!k&&!l&&(l=m)});const i=n.querySelector(".fmsg");if(l){i&&(i.textContent=l.type==="email"?"Please enter a valid work em\
ail.":"Please fill in the highlighted fields."),l.focus();return}i&&(i.textContent="");const u=n.querySelector("button[type=submit]");u.disabled=!0,u.textContent=
"Sending\u2026",setTimeout(()=>{var m;return(m=n.querySelector(".done-state"))==null?void 0:m.classList.add("show")},700)}),n.addEventListener("input",o=>o.target.
classList.remove("err"))}),window.pbToast=n=>{let o=document.querySelector(".toast");o||(o=document.createElement("div"),o.className="toast",document.body.appendChild(
o)),o.innerHTML='<svg class="i"><use href="#i-check"/></svg>'+n,o.classList.add("show"),clearTimeout(o._h),o._h=setTimeout(()=>o.classList.remove("show"),2200)},
(()=>{const n=document.getElementById("rolef");n&&n.addEventListener("click",l=>{const i=l.target.closest("[data-f]");i&&(n.querySelectorAll(".pill-f").forEach(
u=>u.classList.toggle("on",u===i)),document.querySelectorAll("#roles a").forEach(u=>{const m=i.dataset.f==="All"||u.dataset.dep===i.dataset.f;u.style.display=m?
"":"none",m&&(u.style.animation="none",u.offsetWidth,u.style.animation="rowin .4s var(--ease) both")}))});const o=document.getElementById("regf");o&&o.addEventListener(
"click",l=>{const i=l.target.closest("[data-r]");i&&(o.querySelectorAll(".pill-f").forEach(u=>u.classList.toggle("on",u===i)),document.querySelectorAll("#svcs .\
svc").forEach(u=>u.classList.toggle("hide",i.dataset.r!=="all"&&!u.dataset.regions.includes(i.dataset.r))))})})(),(()=>{var m;const n=document.getElementById("s\
vcs");if(!n)return;n.querySelectorAll(".bars90").forEach(k=>{const d=(k.dataset.d||"").split(",").filter(Boolean).map(Number),g=(k.dataset.o||"").split(",").filter(
Boolean).map(Number);let b="";for(let f=0;f<90;f++)b+=`<i style="--k:${f}" class="${d.includes(f)?"d":g.includes(f)?"o":""}" data-day="${89-f}"></i>`;k.innerHTML=
b});const o=document.createElement("div");o.className="tip",document.body.appendChild(o);const l=k=>new Date(2026,10,28-k).toLocaleDateString("en-US",{month:"sh\
ort",day:"numeric"});n.addEventListener("mousemove",k=>{const d=k.target.closest(".bars90 i");if(!d){o.classList.remove("show");return}const g=d.classList.contains(
"o")?"Outage \xB7 18 min":d.classList.contains("d")?"Degraded \xB7 42 min":"No downtime";o.textContent=l(+d.dataset.day)+" \u2014 "+g;const b=d.getBoundingClientRect();
o.style.left=b.left+b.width/2+"px",o.style.top=b.top+"px",o.classList.add("show")}),n.addEventListener("mouseleave",()=>o.classList.remove("show")),(m=document.
getElementById("subbtn"))==null||m.addEventListener("click",()=>pbToast("Subscribed to status updates"));const i=document.getElementById("upd");let u=2;setInterval(
()=>{u++,i.textContent=u+" minutes"},6e4)})(),(()=>{const n=document.getElementById("q");if(!n)return;const o=document.getElementById("hl"),l=document.getElementById(
"lns"),i=document.getElementById("res"),u=document.getElementById("rstat"),m=document.getElementById("rmeta"),k=/\b(select|from|join|on|where|group by|order by|desc|asc|as|and|or|false|true|null|alter|table|enable|row|level|security|create|index|using|policy|for|to|limit|insert|into|values)\b/gi,
d=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;"),g=t=>d(t).split(`
`).map(r=>{const s=r.indexOf("--");let e=s>=0?r.slice(0,s):r,a=s>=0?'<span class="cm">'+r.slice(s)+"</span>":"";return e=e.replace(/('[^']*')/g,"$1").replace(
k,c=>'<span class="kw">'+c+"</span>").replace(/\b(count|sum|avg|now|to_tsvector)\b(?=\()/g,'<span class="fn">$1</span>').replace(/\u0001([^\u0002]*)\u0002/g,'<s\
pan class="sx">$1</span>'),e+a}).join(`
`),b=()=>{o.innerHTML=g(n.value)+`
`,l.innerHTML=n.value.split(`
`).map((t,r)=>r+1).join("<br>"),n.style.height="auto"};n.addEventListener("input",b),n.addEventListener("scroll",()=>{o.scrollTop=n.scrollTop,o.scrollLeft=n.scrollLeft}),
n.addEventListener("keydown",t=>{if((t.metaKey||t.ctrlKey)&&t.key==="Enter"&&(t.preventDefault(),X()),t.key==="Tab"){t.preventDefault();const r=n.selectionStart;
n.setRangeText("  ",r,n.selectionEnd,"end"),b()}});const f={base:{sql:`-- Open todos per owner, highest priority first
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
-- pushbase.channel('todos').on('INSERT', handle).subscribe()`,cols:["status"],rows:[["ALTER PUBLICATION"]],ms:6}};let x=f.base,C="table";const A=()=>{const{cols:t,
rows:r}=x;if(C==="json")i.innerHTML="<pre>"+d(JSON.stringify(r.map(s=>Object.fromEntries(t.map((e,a)=>[e,s[a]]))),null,2))+"</pre>";else if(C==="explain")i.innerHTML=
"<pre>"+d(`Sort  (cost=24.31..24.32 rows=4 width=40) (actual time=0.081..0.082 rows=${r.length} loops=1)
  ->  HashAggregate  (cost=24.20..24.27 rows=4 width=40)
        ->  Hash Join  (cost=1.09..23.95 rows=50 width=32)
              Hash Cond: (t.owner = p.id)
              ->  Seq Scan on todos t  (cost=0.00..18.50 rows=425 width=16)
                    Filter: (NOT done)
Planning Time: 0.142 ms
Execution Time: ${x.ms}.0 ms`)+"</pre>";else if(C==="chart"){const s=r.filter(a=>typeof a[1]=="number"),e=Math.max(1,...s.map(a=>a[1]));i.innerHTML=s.length?'<d\
iv class="bars">'+s.map((a,c)=>`<div><span>${d(String(a[0]))}</span><i style="width:${a[1]/e*100}%;animation-delay:${c*60}ms"></i><span>${a[1]}</span></div>`).join(
"")+"</div>":"<pre>No numeric column to chart.</pre>"}else i.innerHTML="<table><thead><tr>"+t.map(s=>"<th>"+s+"</th>").join("")+"</tr></thead><tbody>"+r.map((s,e)=>'\
<tr style="--k:'+e+'">'+s.map(a=>typeof a=="number"?'<td class="n">'+a+"</td>":"<td>"+d(String(a))+"</td>").join("")+"</tr>").join("")+"</tbody></table>";m.textContent=
r.length+(r.length===1?" row":" rows")+" \xB7 "+x.ms+" ms"},X=()=>{const t=n.value.trim().toLowerCase(),r=Object.values(f).find(s=>s.sql.trim().toLowerCase()===
t);i.classList.add("loading"),u.textContent="RUNNING",setTimeout(()=>{i.classList.remove("loading"),r?(x=r,u.textContent="SUCCESS"):/^\s*(--.*\n\s*)*select\b/i.
test(t)?(x={cols:["id","task","done","priority"],rows:[[1,"Design onboarding flow","true","high"],[2,"Ship pricing page","false","high"],[3,"Write RLS policies",
"true","medium"],[4,"Set up edge function","false","low"]],ms:9},u.textContent="SUCCESS"):(x={cols:["status"],rows:[["OK"]],ms:3},u.textContent="SUCCESS"),A()},
450)};document.getElementById("run").addEventListener("click",X),document.getElementById("fmt").addEventListener("click",()=>{n.value=n.value.replace(/[ \t]+/g,
" ").replace(/ *\n */g,`
`).trim(),b(),pbToast("Formatted")}),document.getElementById("explain").addEventListener("click",()=>{C="explain",y(),A()}),document.getElementById("newtab").addEventListener(
"click",()=>{n.value=`-- New query
select * from todos limit 10;`,b(),n.focus()}),document.querySelectorAll(".tries [data-q]").forEach(t=>t.addEventListener("click",()=>{n.value=f[t.dataset.q].sql,
b(),X()}));const h=document.getElementById("rtabs"),y=()=>h.querySelectorAll("[data-v]").forEach(t=>t.classList.toggle("on",t.dataset.v===C));h.addEventListener(
"click",t=>{const r=t.target.closest("[data-v]");r&&(C=r.dataset.v,y(),A())}),document.querySelectorAll(".tblrow").forEach(t=>t.addEventListener("click",()=>{const r=t.
classList.contains("on");t.classList.toggle("on",!r),r||(n.value=`select * from ${t.dataset.t} limit 10;`,b())})),document.querySelectorAll("[data-pt]").forEach(
t=>t.addEventListener("click",()=>{document.querySelectorAll("[data-pt]").forEach(r=>r.classList.toggle("on",r===t)),t.dataset.pt!=="SQL"&&pbToast(t.dataset.pt+
" playground \u2014 coming soon in this demo")})),document.getElementById("share").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.
href)}catch{}pbToast("Sandbox link copied")}),document.querySelectorAll("[data-copy]").forEach(t=>t.addEventListener("click",async()=>{try{await navigator.clipboard.
writeText(t.closest("div").nextElementSibling.textContent)}catch{}pbToast("Copied")})),document.querySelector(".schema .sh button").addEventListener("click",()=>pbToast(
"Schema refreshed"));const E=document.getElementById("sbx");let w=23*3600+2460+8;setInterval(()=>{w=Math.max(0,w-1);const t=String(w/3600|0).padStart(2,"0"),r=String(
w%3600/60|0).padStart(2,"0"),s=String(w%60).padStart(2,"0");E.textContent=`SANDBOX \xB7 EXPIRES IN ${t}:${r}:${s}`},1e3),n.value=f.base.sql,b(),A()})(),document.
addEventListener("keydown",n=>{const o=n.target.closest&&n.target.closest("a[role=link]:not([href])");o&&(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),o.click())}),
document.addEventListener("click",n=>{n.target.closest("[data-soon]")&&(n.preventDefault(),pbToast("That page isn\u2019t part of this demo yet"))}),(()=>{const n=l=>l.
replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),o={js:/\b(import|from|export|default|async|function|const|let|await|return|new|true|false|null)\b/g,
sql:/\b(create|policy|on|for|select|insert|update|delete|to|using|with|check|alter|table|enable|row|level|security|authenticated|and|or|where|from)\b/gi,sh:/^(npx|npm|pnpm|pushbase)\b/gm,
toml:/^\[[^\]]+\]/gm};document.querySelectorAll("pre[data-hl]").forEach(l=>{const i=l.dataset.hl,u=l.textContent,m=[],k=g=>"\0"+(m.push(g)-1)+"";let d=n(u);d=d.
replace(/(\/\/[^\n]*|--[^\n]*|#[^\n]*)/g,g=>i==="sh"&&g[0]==="-"?g:k(`<span class="cm">${g}</span>`)),d=d.replace(/('[^'\n]*'|"[^"\n]*")/g,g=>k(`<span class="sx\
">${g}</span>`)),o[i]&&(d=d.replace(o[i],g=>k(`<span class="kw">${g}</span>`))),i==="js"&&(d=d.replace(/\.([a-zA-Z]+)(?=\()/g,(g,b)=>"."+k(`<span class="fn">${b}\
</span>`))),d=d.replace(/\u0000(\d+)\u0001/g,(g,b)=>m[b]).replace(/\u0000(\d+)\u0001/g,(g,b)=>m[b]),l.innerHTML=d}),document.querySelectorAll(".cb-h button").forEach(
l=>l.addEventListener("click",async()=>{const i=l.closest(".cb").querySelector("pre").textContent;try{await navigator.clipboard.writeText(i)}catch{}l.classList.
add("ok"),l.innerHTML='<svg class="i"><use href="#i-check"/></svg>',setTimeout(()=>{l.classList.remove("ok"),l.innerHTML='<svg class="i"><use href="#i-copy"/></\
svg>'},1600),pbToast("Copied to clipboard")}))})(),(()=>{if(!document.getElementById("dtop"))return;const o=document.getElementById("dnav"),l=document.getElementById(
"dburger"),i=e=>{o.classList.toggle("show",e),l.classList.toggle("x",e),document.body.classList.toggle("dlock",e)};if(l.addEventListener("click",()=>i(!o.classList.
contains("show"))),!o.querySelector(".dn-h")){const e=document.createElement("div");e.className="dn-h",e.innerHTML='<b>Docs</b><button aria-label="Close docs me\
nu"><svg class="i"><use href="#i-x"/></svg></button>',e.querySelector("button").onclick=()=>i(!1);const a=document.createElement("div");a.className="dn-s",a.innerHTML=
'<button data-ksearch><svg class="i"><use href="#i-search"/></svg>Search docs\u2026</button>';const c=document.createElement("div");c.className="dn-t",document.
querySelectorAll(".d-tabs a").forEach((p,L)=>{if(L<3){const v=p.cloneNode(!0);c.appendChild(v)}}),o.prepend(e,a,c)}const u=document.querySelector(".d-art .crumb"),
m=document.querySelector(".toc");if(u){const e=document.createElement("div");e.className="d-mbar";const a=u.textContent.split(/\s{2,}|\n/).map(v=>v.trim()).filter(
Boolean),p=u.innerHTML.split(/<svg[^]*?<\/svg>/).map(v=>v.trim()).filter(Boolean).slice(-2);e.innerHTML='<div class="mc">'+(p.length>1?"<span>"+p[0]+'</span><sv\
g class="i"><use href="#i-chev-r"/></svg>':"")+"<b>"+p[p.length-1].replace(/<\/?b>/g,"")+"</b></div>"+(m?'<button class="mt" aria-expanded="false">On this page<\
svg class="i"><use href="#i-chev-d"/></svg></button><div class="mtl"></div>':"");const L=u.closest(".d-art");if(L.parentNode.insertBefore(e,L),m){const v=e.querySelector(
".mtl");m.querySelectorAll("a[data-to]").forEach(T=>{const q=document.createElement("a");q.textContent=T.textContent,q.href="#"+T.dataset.to,q.onclick=I=>{var M;
I.preventDefault(),e.classList.remove("open"),(M=document.getElementById(T.dataset.to))==null||M.scrollIntoView({behavior:"smooth",block:"start"})},v.appendChild(
q)});const S=e.querySelector(".mt");S.onclick=()=>{const T=e.classList.toggle("open");S.setAttribute("aria-expanded",T)}}}o.addEventListener("click",e=>{e.target.
closest("a:not([data-soon])")&&o.classList.remove("show")});const k=[...document.querySelectorAll(".toc a[data-to]")],d=k.map(e=>document.getElementById(e.dataset.
to)).filter(Boolean);if(k.forEach(e=>e.addEventListener("click",()=>{const a=document.getElementById(e.dataset.to);a&&a.scrollIntoView({behavior:"smooth",block:"\
start"})})),d.length){const e=()=>{let a=d[0];d.forEach(c=>{c.getBoundingClientRect().top<200&&(a=c)}),innerHeight+scrollY>=document.documentElement.scrollHeight-
4&&(a=d[d.length-1]),k.forEach(c=>c.classList.toggle("on",c.dataset.to===a.id))};addEventListener("scroll",e,{passive:!0}),e()}document.querySelectorAll("[data-\
fb]").forEach(e=>e.addEventListener("click",()=>{e.parentElement.innerHTML='<span style="color:var(--fg-accent)">Thanks for the feedback!</span>'}));const g=document.
getElementById("runq");g&&g.addEventListener("click",()=>{const e=document.getElementById("resp"),a=e._h||(e._h=e.innerHTML);e.innerHTML='<span class="pr">// ru\
nning\u2026</span>',g.disabled=!0,setTimeout(()=>{e.innerHTML=a,e._typed=!1,e.style.minHeight="",g.disabled=!1,document.getElementById("rstat").textContent="200\
 OK \xB7 "+(38+Math.round(Math.random()*40))+" ms"},520)});const b=[["Guides","Introduction","Start \u203A Overview","Learn how to get up and running with Pushb\
ase.","/docs","docs"],["Guides","Use Pushbase with Next.js","Start \u203A Quickstarts","Create a project, add sample data and query it from Next.js.","/docs/get\
ting-started","docs"],["Guides","Row Level Security","Database \u203A Security","Secure your data with Postgres policies. RLS decides which rows each user can r\
ead and write.","/docs/row-level-security","docs"],["Guides","Testing row level policies","Database \u203A Security","Check policies as different roles before s\
hipping.","/docs/row-level-security","docs"],["Guides","RLS performance recommendations","Database \u203A Troubleshooting","Wrap auth.uid() in a select and inde\
x policy columns.","/docs/row-level-security","docs"],["Guides","Server-side auth","Auth \u203A Guides","Cookie-based sessions for SSR frameworks.","/docs/serve\
r-side-auth","docs"],["Guides","Data branching","Database \u203A Branching","A full copy of your database for every pull request.","/product/branching","docs"],
["Guides","Pricing and plans","Platform \u203A Billing","Free, Pro, Team and Enterprise plans.","/pricing","docs"],["Reference","Fetch data","JavaScript \u203A selec\
t()","Perform a SELECT query on the table or view.","/docs/api","code"],["Reference","enable row level security","SQL \u203A ALTER TABLE","alter table todos ena\
ble row level security;","/docs/row-level-security","code"],["Reference","auth.uid()","Auth \u203A Helper functions","Returns the ID of the user making the requ\
est.","/docs/row-level-security","code"],["Reference","createServerClient()","SSR \u203A Clients","Create a client per request that reads and writes auth cookie\
s.","/docs/server-side-auth","code"],["Reference","Changelog","Platform \u203A Releases","New updates and improvements to Pushbase.","/changelog","list"],["Refe\
rence","API status","Platform \u203A Status","Live uptime for every region.","/status","activity"],["Reference","SQL playground","Tools \u203A Playground","Run \
queries against a sandbox database in the browser.","/playground","term"]],f=document.createElement("div");f.className="ksc",f.setAttribute("role","dialog"),f.setAttribute(
"aria-label","Search docs"),f.innerHTML='<div class="kbox"><div class="kin"><svg class="i"><use href="#i-search"/></svg><input id="kq" placeholder="Search docs\u2026\
" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div><div class="kres" id="kres"></div><div class="kft"><span><kbd>\u2191</kbd><kbd>\u2193</kbd>navigate</span><spa\
n><kbd>\u21B5</kbd>open</span><span><kbd>\u2318</kbd><kbd>I</kbd>ask AI</span></div></div>',document.body.appendChild(f);const x=f.querySelector("#kq"),C=f.querySelector(
"#kres");let A=[],X=0;const h=e=>e.replace(/[&<>]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[a]),y=(e,a)=>{if(!a)return h(e);const c=e.toLowerCase().indexOf(a.toLowerCase());
return c<0?h(e):h(e.slice(0,c))+"<mark>"+h(e.slice(c,c+a.length))+"</mark>"+h(e.slice(c+a.length))},E=()=>{const e=x.value.trim(),a=e.toLowerCase().split(/\s+/).
filter(Boolean),c=b.filter(v=>!a.length||a.every(S=>(v[1]+" "+v[2]+" "+v[3]).toLowerCase().includes(S))).sort((v,S)=>S[1].toLowerCase().includes(e.toLowerCase())-
v[1].toLowerCase().includes(e.toLowerCase()));let p="",L="";A=[],c.slice(0,7).forEach(v=>{v[0]!==L&&(L=v[0],p+=`<div class="kg">[ ${L.toUpperCase()} ]</div>`),A.
push(v[4]),p+=`<div class="kr" data-k="${A.length-1}"><span class="ki"><svg class="i"><use href="#i-${v[5]}"/></svg></span><span><b>${y(v[1],e)}</b><small>${v[2].
replace("\u203A","&rsaquo;")}</small><em>${h(v[3])}</em></span><svg class="i"><use href="#i-arrow-r"/></svg></div>`}),c.length||(p+=`<div class="kempty">No resu\
lts for \u201C${h(e)}\u201D</div>`),e&&(p+='<div class="kg">[ ASK AI ]</div>',A.push("ai"),p+=`<div class="kr" data-k="${A.length-1}"><span class="ki"><svg clas\
s="i"><use href="#i-sparkles"/></svg></span><span><b>Ask the Assistant: \u201C${h(e)}\u201D</b><small>Get an answer written from the docs</small></span><svg class="i\
"><use href="#i-arrow-r"/></svg></div>`),C.innerHTML=p,X=0,w()},w=()=>C.querySelectorAll(".kr").forEach(e=>{const a=+e.dataset.k===X;e.classList.toggle("on",a),
a&&e.scrollIntoView({block:"nearest"})}),t=e=>{const a=A[e];if(a){if(a==="ai"){s(),pbToast("The Assistant isn\u2019t connected in this demo");return}location.href=
a}},r=()=>{f.classList.add("show"),x.value="",E(),x.focus()},s=()=>f.classList.remove("show");document.getElementById("dsearch").addEventListener("click",r),document.
addEventListener("click",e=>{e.target.closest("[data-ksearch]")&&(i(!1),r())}),f.addEventListener("click",e=>{e.target===f&&s();const a=e.target.closest(".kr");
a&&t(+a.dataset.k)}),C.addEventListener("mousemove",e=>{const a=e.target.closest(".kr");a&&+a.dataset.k!==X&&(X=+a.dataset.k,w())}),x.addEventListener("input",E),
addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault(),f.classList.contains("show")?s():r();return}if(!f.classList.
contains("show")){e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&(e.preventDefault(),r());return}e.key==="Escape"?s():e.key==="ArrowDown"?
(e.preventDefault(),X=Math.min(A.length-1,X+1),w()):e.key==="ArrowUp"?(e.preventDefault(),X=Math.max(0,X-1),w()):e.key==="Enter"?(e.preventDefault(),t(X)):(e.metaKey||
e.ctrlKey)&&e.key.toLowerCase()==="i"&&(e.preventDefault(),A.length&&t(A.length-1))})})(),(R=document.getElementById("clsub"))==null||R.addEventListener("submit",
n=>{n.preventDefault();const o=n.target.querySelector("input");if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.value)){o.classList.add("err"),o.focus();return}o.classList.
remove("err"),o.value="",pbToast("You\u2019re subscribed to the changelog")}),(()=>{const n=document.getElementById("blf");if(n){const i=[...document.querySelectorAll(
"#posts .post")],u=document.getElementById("blmore");let m=6,k="All";const d=g=>{const b=i.filter(f=>k==="All"||f.dataset.c===k);i.forEach(f=>f.classList.add("h\
ide")),b.slice(0,m).forEach((f,x)=>{f.classList.remove("hide"),g&&(f.classList.remove("pop"),f.offsetWidth,f.style.animationDelay=x*.04+"s",f.classList.add("pop"))}),
u.style.display=b.length>m?"":"none",document.getElementById("blnone").style.display=b.length?"none":""};n.addEventListener("click",g=>{const b=g.target.closest(
"button");b&&(n.querySelectorAll("button").forEach(f=>f.classList.toggle("on",f===b)),k=b.dataset.c,m=6,d(!0))}),u.addEventListener("click",()=>{m+=3,d(!0)}),d(
!1)}const o=document.querySelector(".prog"),l=document.querySelector(".bp article");o&&l&&addEventListener("scroll",()=>{const i=l.getBoundingClientRect();o.style.
transform=`scaleX(${Math.min(1,Math.max(0,-i.top/(i.height-innerHeight)))})`},{passive:!0}),document.querySelectorAll("[data-share]").forEach(i=>i.addEventListener(
"click",async()=>{if(i.dataset.share==="copy"){try{await navigator.clipboard.writeText(location.href)}catch{}pbToast("Link copied")}else open("https://x.com/int\
ent/post?url="+encodeURIComponent(location.href)+"&text="+encodeURIComponent(document.title),"_blank","noopener")}))})(),(()=>{if(!document.querySelector(".au"))
return;const n=(t,r=document)=>r.querySelector(t),o=(t,r=document)=>[...r.querySelectorAll(t)],l={get:t=>{try{return sessionStorage.getItem("pb_"+t)||""}catch{return""}},
set:(t,r)=>{try{sessionStorage.setItem("pb_"+t,r)}catch{}}},i=t=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t),u=(t,r=650)=>setTimeout(()=>{location.href=t},r),m=(t,r)=>{
t.disabled=!0,t._t=t._t||t.innerHTML,t.innerHTML='<span class="spin"></span>'+(r||t.textContent)},k=t=>{t.disabled=!1,t._t&&(t.innerHTML=t._t)},d=t=>{var r;t.classList.
add("err"),(r=t.closest(".fld, .otp"))==null||r.classList.remove("shake"),t.offsetWidth,(t.closest(".fld")||t).classList.add("shake"),t.focus()};document.addEventListener(
"input",t=>{var r;return(r=t.target.classList)==null?void 0:r.remove("err")}),o("[data-keep]").forEach(t=>{t.value||(t.value=l.get(t.dataset.keep)),t.addEventListener(
"input",()=>l.set(t.dataset.keep,t.value.trim()))}),o("[data-fill]").forEach(t=>{const r=l.get(t.dataset.fill);r&&(t.textContent=r)}),o("[data-toast]").forEach(
t=>t.addEventListener("click",()=>pbToast(t.dataset.toast))),o("[data-eye]").forEach(t=>t.addEventListener("click",()=>{const r=t.previousElementSibling,s=r.type===
"password";r.type=s?"text":"password",t.innerHTML=`<svg class="i"><use href="#i-${s?"x":"eye"}"/></svg>`,t.setAttribute("aria-label",s?"Hide password":"Show pas\
sword")})),o("[data-opts]").forEach(t=>t.addEventListener("click",r=>{const s=r.target.closest(".opt");s&&o(".opt",t).forEach(e=>e.classList.toggle("on",e===s))}));
const g=n("#pass"),b=n("#meter"),f=n("#rules"),x=t=>{const r={len:t.length>=8,case:/[a-z]/.test(t)&&/[A-Z]/.test(t),num:/\d/.test(t),sym:/[^A-Za-z0-9]/.test(t)};
return[r,Object.values(r).filter(Boolean).length]};g&&b&&g.addEventListener("input",()=>{const t=g.value;b.hidden=f.hidden=!t;const[r,s]=x(t),e=["#e5372b","#e53\
72b","#c98204","#c98204","var(--info)"],a=["Too weak","Weak","Fair","Good","Strong"];o(".bars i",b).forEach((v,S)=>v.style.background=S<s?e[s]:"");const c={len:"\
use 8 or more characters",case:"mix upper and lowercase",num:"add a number",sym:"add a special character"},p=Object.keys(r).find(v=>!r[v]),L=n("small",b);L.textContent=
a[s]+(p?" \xB7 "+c[p]:""),L.style.color=s?e[s]:"",o("li",f).forEach(v=>{const S=r[v.dataset.r];v.classList.toggle("ok",S),n("use",v).setAttribute("href",S?"#i-c\
heck-circle":"#i-x")})});let C=3;o("form[data-auth]").forEach(t=>t.addEventListener("submit",r=>{r.preventDefault();const s=t.dataset.auth,e=n("button[type=subm\
it]",t),a=n("#email",t);if(a&&!i(a.value.trim()))return d(a);if(s==="signin"){const c=n("#pass",t);if(!c.value)return d(c);m(e,"Signing in"),setTimeout(()=>{if(c.
value.length<8){k(e),C=Math.max(0,C-1),n("#err").hidden=!1;const p=n("#perr");p.hidden=!1,p.textContent=C?`Incorrect password. ${C} attempt${C>1?"s":""} left.`:
"Too many attempts. Reset your password to continue.",d(c);return}u("/two-factor",0)},700)}else if(s==="otp"){const c=o("#otp input");if(c.map(L=>L.value).join(
"").length<6){n("#otp").classList.add("err"),c.find(L=>!L.value).focus();return}m(e,"Verifying"),u("/onboarding/organization",800)}else if(s==="sso")m(e,"Redire\
cting"),setTimeout(()=>{k(e),pbToast("SSO isn\u2019t connected in this demo")},900);else if(s==="signup"){const c=n("#pass",t);if(x(c.value)[1]<3)return f.hidden=
b.hidden=!1,c.dispatchEvent(new Event("input")),d(c);m(e,"Creating account"),u("/check-email")}else if(s==="forgot")m(e,"Sending"),u("/reset-link-sent");else if(s===
"reset"){const c=n("#pass",t),p=n("#pass2",t);if(x(c.value)[1]<3)return f.hidden=b.hidden=!1,c.dispatchEvent(new Event("input")),d(c);if(c.value!==p.value)return n(
"#merr").hidden=!1,d(p);n("#merr").hidden=!0,m(e,"Updating"),u("/password-updated")}else if(s==="org"){const c=n("#org");if(!c.value.trim())return d(c);m(e,"Cre\
ating"),u("/onboarding/project")}else if(s==="project"){const c=n("#proj"),p=n("#dbpass");if(!c.value.trim())return d(c);if(p.value.length<8)return n("#dbhint").
textContent="Use at least 8 characters.",n("#dbhint").className="hint bad",d(p);m(e,"Creating project"),u("/onboarding/invite",1100)}else if(s==="invite"){const c=o(
"#invs input").find(L=>L.value.trim()&&!i(L.value.trim()));if(c)return d(c);const p=o("#invs input").filter(L=>L.value.trim()).length;if(!p){pbToast("Add at lea\
st one email, or skip for now"),n("#invs input").focus();return}m(e,"Sending"),setTimeout(()=>pbToast(`${p} invite${p>1?"s":""} sent`),500),u("/onboarding/done",
1200)}}));const A=n("form[data-auth=sso] #email");if(A){const t=()=>{const r=(A.value.split("@")[1]||"").split(".")[0],s=n("#idp"),e=n("#ssobtn");if(i(A.value.trim())&&
r){const a=r[0].toUpperCase()+r.slice(1);s.textContent=`We found ${a} \xB7 Okta SAML`,s.className="hint good",e.textContent="Continue to Okta"}else s.textContent=
"We\u2019ll look up your company\u2019s identity provider.",s.className="hint",e.textContent="Continue"};A.addEventListener("input",t),t()}const X=n("#otp");if(X){
const t=o("input",X);t[0].focus(),t.forEach((r,s)=>{r.addEventListener("input",()=>{X.classList.remove("err"),n("#oerr").hidden=!0,r.value=r.value.replace(/\D/g,
"").slice(-1),r.value&&(r.classList.add("f"),setTimeout(()=>r.classList.remove("f"),160),t[s+1]?t[s+1].focus():n("form[data-auth=otp]").requestSubmit())}),r.addEventListener(
"keydown",e=>{e.key==="Backspace"&&!r.value&&t[s-1]&&(t[s-1].focus(),t[s-1].value=""),e.key==="ArrowLeft"&&t[s-1]&&t[s-1].focus(),e.key==="ArrowRight"&&t[s+1]&&
t[s+1].focus()}),r.addEventListener("paste",e=>{const a=(e.clipboardData.getData("text")||"").replace(/\D/g,"").slice(0,6);a&&(e.preventDefault(),[...a].forEach(
(c,p)=>{t[p]&&(t[p].value=c)}),(t[a.length]||t[5]).focus(),a.length===6&&n("form[data-auth=otp]").requestSubmit())})})}const h=n("[data-count-down]");if(h){let t=+h.
dataset.countDown;const r=setInterval(()=>{t--,h.textContent=`0:${String(t).padStart(2,"0")}`,t<=0&&(clearInterval(r),n("#resend").innerHTML='Didn\u2019t get it? Che\
ck spam, or <button class="lk" type="button" id="rs">resend the email</button>.',n("#rs").addEventListener("click",()=>pbToast("Confirmation email sent again")))},
1e3)}const y=n("#cprov");if(y){const t=new URLSearchParams(location.search).get("p")==="google",r=t?"Google":"GitHub";t&&(y.innerHTML='<svg class="i"><use href=\
"#i-google"/></svg>',document.title="Connecting to Google \u2014 Pushbase"),n("#ctitle").textContent=`Connecting to ${r}`,n("#csub").textContent=`Authorize Push\
base in the ${r} window to continue.`,n("#creopen").textContent=`Reopen ${r} window`,n("#creopen").addEventListener("click",()=>pbToast(`${r} window reopened`)),
setTimeout(()=>{const s=n("#cwait");s.innerHTML='<svg class="i"><use href="#i-check-circle"/></svg><span><b>Authorized</b><small>Taking you to your workspace\u2026</\
small></span>',n(".dots").style.opacity=.3,u("/onboarding/organization",900)},3600)}const E=n("#addinv");E&&E.addEventListener("click",()=>{const t=o("#invs .in\
v");if(t.length>=8)return pbToast("You can invite more people later");const r=t[t.length-1].cloneNode(!0);n("input",r).value="",n("#invs").appendChild(r),n("inp\
ut",r).focus()});const w=n("#gen");w&&w.addEventListener("click",()=>{const t="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!#%+",r=new Uint32Array(18);
crypto.getRandomValues(r);const s=[...r].map(c=>t[c%t.length]).join(""),e=n("#dbpass");e.value=s,e.type="text",e.classList.remove("err");const a=n("#dbhint");a.
textContent="Strong \xB7 copy it somewhere safe. You can reset it later.",a.className="hint good";try{navigator.clipboard.writeText(s)}catch{}}),o(".au-tb").forEach(
t=>{const r=o("div",t),s=matchMedia("(prefers-reduced-motion: reduce)").matches;r.forEach((e,a)=>s?e.classList.add("on"):setTimeout(()=>e.classList.add("on"),400+
a*550))})})(),(function(){var n=document.documentElement,o=["light","dark","system"];function l(i){n.classList.add("tt"),n.dataset.pref=i,i==="system"?delete n.
dataset.theme:n.dataset.theme=i;try{localStorage.setItem("pb-theme",i)}catch{}document.querySelectorAll("[data-thm]").forEach(function(u){u.setAttribute("aria-l\
abel","Theme: "+i+" (switch)")}),document.querySelectorAll(".thseg [data-set]").forEach(function(u){u.setAttribute("aria-pressed",u.dataset.set===i)}),clearTimeout(
l.t),l.t=setTimeout(function(){n.classList.remove("tt")},400)}document.addEventListener("click",function(i){var u=i.target.closest("[data-thm]");if(u){l(o[(o.indexOf(
n.dataset.pref||"system")+1)%3]);return}var m=i.target.closest(".thseg [data-set]");m&&l(m.dataset.set)}),document.querySelectorAll(".thseg [data-set]").forEach(
function(i){i.setAttribute("aria-pressed",i.dataset.set===(n.dataset.pref||"system"))})})(),document.addEventListener("click",n=>{const o=n.target.closest("[dat\
a-mseg] button");o&&(o.parentNode.querySelectorAll("button").forEach(l=>{l.classList.toggle("on",l===o),l.setAttribute("aria-pressed",l===o)}),o.parentNode.dispatchEvent(
new CustomEvent("mseg",{detail:[...o.parentNode.children].indexOf(o),bubbles:!0})))}),(N=document.getElementById("mbill"))==null||N.addEventListener("mseg",n=>{
const o=n.detail===1;document.querySelectorAll(".m-plan .pr b").forEach(l=>{l.style.opacity=0,setTimeout(()=>{l.textContent=o?l.dataset.y:l.dataset.m,l.style.opacity=
1},150)})}),(()=>{var u;const n=document.getElementById("mrun");if(!n)return;const o=document.getElementById("mrows"),l=document.getElementById("mres");n.addEventListener(
"click",()=>{o.classList.add("ld"),l.textContent="RUNNING\u2026",setTimeout(()=>{const m=8+Math.floor(Math.random()*9);l.textContent="4 ROWS \xB7 "+m+" MS",o.classList.
remove("ld"),[...o.children].forEach((k,d)=>{k.style.transitionDelay=d*60+"ms"})},450)});const i=document.getElementById("msbx");if(i){let m=85268;setInterval(()=>{
m--;const k=String(Math.floor(m/3600)).padStart(2,"0"),d=String(Math.floor(m%3600/60)).padStart(2,"0"),g=String(m%60).padStart(2,"0");i.textContent="SANDBOX \xB7 "+
k+":"+d+":"+g+" LEFT"},1e3)}(u=document.querySelector("[data-msub]"))==null||u.addEventListener("click",m=>{m.target.textContent="Subscribed \u2713"})})();
