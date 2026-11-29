(() => {
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---- page width (excludes scrollbar) ---- */
const setPW = () => document.documentElement.style.setProperty('--pw', document.documentElement.clientWidth + 'px');
setPW(); addEventListener('resize', setPW);

/* ---- sticky nav ---- */
const nw = $('#navwrap');
if (nw) addEventListener('scroll', () => nw.classList.toggle('stuck', scrollY > 50), {passive: true});

if ($('#grid')) {
/* ---- hero grid ---- */
const g = $('#grid'), gH = +(g.dataset.h || 520);
let gh = '';
for (let x = 64, k = 0; x < 1440; x += 128, k++) gh += `<i class="v" style="left:${x}px;animation-delay:${.05 * k}s"></i>`;
[0, 128, 256, 384, 512].filter(y => y < gH).forEach((y, k) => gh += `<i class="h" style="top:${y}px;animation-delay:${.1 + .08 * k}s"></i>`);
[[424, 104], [968, 104]].forEach(([l, t]) => gh += `<span class="ring" style="left:${l}px;top:${t}px"><svg class="i"><use href="#i-plus"/></svg></span>`);
[[172, 236], [1228, 364], [300, 364]].forEach(([l, t], c) => {
  [[0, 0], [0, 28], [14, 14], [28, 0], [28, 28]].forEach(([dx, dy], j) =>
    gh += `<i class="px" style="left:${l + dx}px;top:${t + dy}px;--d:${(c * .7 + j * .25).toFixed(2)}s"></i>`);
});
[['[ 200 OK ]', 88, 20], ['[ .SQL ]', 1320, 20], ['[ REST ]', 88, gH - 32], ['[ .JSON ]', 1306, gH - 32]].forEach(([t, l, tp]) =>
  gh += `<span class="tag" style="left:${l}px;top:${tp}px">${t}</span>`);
g.innerHTML = gh;
}

if ($('#h1')) {
/* ---- headline word reveal ---- */
let wi = 0;
$$('#h1 [data-w]').forEach(s => {
  s.innerHTML = s.dataset.w.split(' ').map(w => `<span class="w"><span style="--i:${wi++}">${w}</span></span>`).join(' ');
});
}

/* ---- segmented control ---- */
function slider(container, btnSel, thumbSel, onPick) {
  const th = $(thumbSel, container), btns = $$(btnSel, container);
  const place = b => { if (!b || !container.offsetWidth) return; const cr = container.getBoundingClientRect(), r = b.getBoundingClientRect(); th.style.left = (r.left - cr.left + container.scrollLeft) + 'px'; th.style.width = r.width + 'px'; };
  if ('ResizeObserver' in window) new ResizeObserver(() => place(btns.find(b => b.classList.contains('on')))).observe(container);
  const pick = (b, user) => { btns.forEach(x => x.classList.toggle('on', x === b)); place(b); onPick && onPick(b, user); };
  btns.forEach(b => b.addEventListener('click', () => pick(b, true)));
  addEventListener('resize', () => place(btns.find(b => b.classList.contains('on'))));
  document.fonts && document.fonts.ready.then(() => place(btns.find(b => b.classList.contains('on'))));
  place(btns[0]);
  return {btns, pick};
}
let segAuto = !RM, si = 0;
const seg = $('#seg') ? slider($('#seg'), 'button', '.thumb', (b, user) => { if (user) segAuto = false; }) : null;
if (seg) setInterval(() => { if (!segAuto) return; si = (si + 1) % 4; seg.pick(seg.btns[si]); }, 2600);

if ($('#pin')) {
/* ---- prompt placeholder typing ---- */
const pin = $('#pin');
const ideas = ['A todo app with teams and file uploads', 'A SaaS dashboard with Stripe billing', 'An AI agent with long-term vector memory', 'A realtime chat with presence and typing'];
if (!RM) (async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let n = 0;
  await wait(3200);
  for (;;) {
    const cur = ideas[n % ideas.length], next = ideas[++n % ideas.length];
    for (let i = cur.length; i >= 0; i--) { pin.placeholder = cur.slice(0, i); await wait(18); }
    await wait(250);
    for (let i = 0; i <= next.length; i++) { pin.placeholder = next.slice(0, i); await wait(42); }
    await wait(2800);
  }
})();
$('#prompt').addEventListener('submit', () => { $('#mock').scrollIntoView({behavior: 'smooth', block: 'center'}); if (typeof runJSON === 'function') runJSON(true); });
}

if ($('#json')) {
/* ---- product mock JSON typing ---- */
const JSON_LINES = ['[', '  {', '    "id": 18,', '    "task": <s>"Ship branching 2.0"</s>,', '    "done": false,', '    "owner": <s>"tim@persim.co"</s>', '  }', ']'];
const jsonEl = $('#json'), doneEl = $('#done');
let jsonRun = 0;
async function runJSON() {
  const id = ++jsonRun, wait = ms => new Promise(r => setTimeout(r, ms));
  doneEl.classList.remove('show');
  const full = JSON_LINES.join('\n');
  const plain = full.replace(/<\/?s>/g, '');
  const render = k => {
    let out = '', vis = 0, inS = false;
    for (let i = 0; i < full.length && vis < k;) {
      if (full.startsWith('<s>', i)) { out += '<span class="s">'; inS = true; i += 3; continue; }
      if (full.startsWith('</s>', i)) { out += '</span>'; inS = false; i += 4; continue; }
      out += full[i].replace('<', '&lt;'); i++; vis++;
    }
    if (inS) out += '</span>';
    return out;
  };
  if (RM) { jsonEl.innerHTML = render(plain.length); doneEl.classList.add('show'); return; }
  await wait(700);
  for (let k = 0; k <= plain.length; k += 2) {
    if (id !== jsonRun) return;
    jsonEl.innerHTML = render(k) + '<span class="cur"></span>';
    await wait(14);
  }
  jsonEl.innerHTML = render(plain.length);
  await wait(200);
  doneEl.classList.add('show');
}
}

if ($('#srcpre')) {
/* ---- code tabs ---- */
const CODE = {
  js: `<span class="c">// npm install @pushbase/pushbase-js</span>
import { createClient } from <span class="s">'@pushbase/pushbase-js'</span>

const qb = <span class="k">createClient</span>(URL, KEY)

<span class="c">// Query your data</span>
const { data } = await qb.<span class="k">from</span>(<span class="s">'todos'</span>).<span class="k">select</span>(<span class="s">'*'</span>).<span class="k">eq</span>(<span class="s">'done'</span>, false)
`,
  py: `<span class="c"># pip install pushbase</span>
from pushbase import <span class="k">create_client</span>

qb = <span class="k">create_client</span>(URL, KEY)

<span class="c"># Query your data</span>
data = qb.<span class="k">table</span>(<span class="s">'todos'</span>).<span class="k">select</span>(<span class="s">'*'</span>).<span class="k">eq</span>(<span class="s">'done'</span>, False).<span class="k">execute</span>()
`,
  swift: `<span class="c">// .package(url: "github.com/pushbase/pushbase-swift")</span>
import Pushbase

let qb = <span class="k">PushbaseClient</span>(url: URL, key: KEY)

<span class="c">// Query your data</span>
let data = try await qb.<span class="k">from</span>(<span class="s">"todos"</span>).<span class="k">select</span>().<span class="k">eq</span>(<span class="s">"done"</span>, value: false)
`,
  cli: `<span class="c"># npm install -g pushbase</span>
pushbase <span class="k">login</span>

pushbase <span class="k">init</span> <span class="s">my-app</span>

<span class="c"># Query your data</span>
pushbase <span class="k">db query</span> <span class="s">"select * from todos where done = false"</span>
`};
const srcpre = $('#srcpre'), jout = $('#jout');
let codeRun = 0, curLang = 'js';
async function typeCode(lang) {
  curLang = lang;
  const id = ++codeRun, html = CODE[lang], wait = ms => new Promise(r => setTimeout(r, ms));
  if (RM) { srcpre.innerHTML = html; return; }
  const tmp = document.createElement('pre'); tmp.innerHTML = html;
  const total = tmp.textContent.length;
  jout.style.opacity = .35;
  for (let k = 0; k <= total; k += 3) {
    if (id !== codeRun) return;
    srcpre.innerHTML = cut(html, k) + '<span class="cur"></span>';
    await wait(12);
  }
  srcpre.innerHTML = html;
  jout.style.opacity = 1;
}
function cut(html, k) { // keep first k visible chars of highlighted html
  let out = '', vis = 0, open = 0;
  for (let i = 0; i < html.length && vis < k;) {
    if (html[i] === '<') { const j = html.indexOf('>', i); const tag = html.slice(i, j + 1); open += tag[1] === '/' ? -1 : 1; out += tag; i = j + 1; continue; }
    if (html[i] === '&') { const j = html.indexOf(';', i); out += html.slice(i, j + 1); i = j + 1; vis++; continue; }
    out += html[i++]; vis++;
  }
  return out + '</span>'.repeat(Math.max(0, open));
}
slider($('#tabs'), 'button', '.tthumb', b => typeCode(b.dataset.l));
srcpre.innerHTML = CODE.js;
$('#copy').addEventListener('click', async e => {
  const t = document.createElement('pre'); t.innerHTML = CODE[curLang];
  try { await navigator.clipboard.writeText(t.textContent.trim()); } catch (_) {}
  const b = e.currentTarget, s = $('span', b);
  b.classList.add('ok'); s.textContent = 'Copied';
  setTimeout(() => { b.classList.remove('ok'); s.textContent = 'Copy code'; }, 1600);
});
}

if ($('#cells')) {
/* ---- feature cells moving highlight ---- */
const cells = $('#cells'), hi = $('.hi', cells), cellEls = $$('.cell', cells);
const moveHi = c => { hi.style.left = c.offsetLeft + 'px'; hi.style.width = c.offsetWidth + 'px'; };
cellEls.forEach(c => c.addEventListener('mouseenter', () => moveHi(c)));
cells.addEventListener('mouseleave', () => moveHi(cellEls[0]));
addEventListener('resize', () => moveHi(cellEls[0]));
moveHi(cellEls[0]);
}

/* ---- cursor glow on feature grid ---- */
$$('.fgrid .blk').forEach(b => b.addEventListener('pointermove', e => {
  const r = b.getBoundingClientRect();
  b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
}));

if ($('#lat')) {
/* ---- latency row highlight cycle ---- */
const latRows = $$('#lat .tr').slice(1);
let li = 1;
if (!RM) setInterval(() => { li = (li + 1) % latRows.length; latRows.forEach((r, i) => r.classList.toggle('on', i === li)); }, 2200);
}

if ($('#maskline')) {
/* ---- masking scramble ---- */
const mask = $('#maskline'), MASK = mask.textContent;
const glyphs = 'abcdefghijklmnopqrstuvwxyz0123456789*#';
if (!RM) setInterval(() => {
  let f = 0;
  const t = setInterval(() => {
    mask.textContent = MASK.split('').map((ch, i) => ch === ' ' || ch === '·' || i < f ? ch : glyphs[Math.random() * glyphs.length | 0]).join('');
    if ((f += 1) > MASK.length) clearInterval(t);
  }, 28);
}, 5200);
}

/* ---- FAQ accordion ---- */
$$('.qa button').forEach(b => b.addEventListener('click', () => {
  const qa = b.parentElement, open = qa.classList.contains('open');
  $$('.qa', qa.closest('.qs')).forEach(x => x.classList.remove('open'));
  if (!open) qa.classList.add('open');
}));

/* ---- count up ---- */
function countUp(el) {
  const to = +el.dataset.count, dec = +el.dataset.dec, suf = el.dataset.suf;
  if (RM) return;
  const t0 = performance.now(), dur = 1800;
  const step = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = (to * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---- section dividers: type label ---- */
function setupDivider(d) {
  d.innerHTML = `<div class="row"></div><div class="cl"></div><div class="scan"></div><div class="tick"></div>
    <div class="lab"><span>[</span><span class="n">${d.dataset.i}</span><span>/ ${d.dataset.t || '07'} ]  ·</span><span class="nm"></span></div>`;
}
async function typeDivider(d) {
  const nm = $('.nm', d), txt = d.dataset.n;
  if (RM) { nm.textContent = txt; return; }
  d.classList.add('typing');
  await new Promise(r => setTimeout(r, 350));
  for (let i = 0; i <= txt.length; i++) { nm.textContent = txt.slice(0, i); await new Promise(r => setTimeout(r, 45)); }
  setTimeout(() => d.classList.remove('typing'), 900);
}
$$('.divider').forEach(setupDivider);

/* ---- ASCII wave (travelling brightness) ---- */
const WAVE = [
"                                                                                    ",
"                                                                                    ",
"                                                                               .--::",
"                                                                         :-.:-=::==-",
"                                                         .. -- .-:::-: :--==-.=.-x--",
"                                                      :-::-=.:=.-+::+::.-=-+xXxXXXXx",
"                        . .   .                     ::::=-.-x+---xXx-x-.X-=:=:XX+XXx",
"    .....  .. ..  .. ...:::.:::...                .::-+=x+=xxx==XXXX+x:X+x+X:+:X=+X+",
"  :.: .-.:::. :: . .- ==-===- ---.:..           .:-:=+.X+==:X+.X:xXxxXX:.:xXX=Xx:+Xx",
"::-:=:--:+=:: :-:.==-:=-.++x+.:=- :: ...      ..:=++X==:x.XX+.XXxx:XxXxX=X+.xX.X=X+.",
"-:-==-x+xx++.=-:+=:=-X=-=X.=X=-Xx-:=:::. :.:-.: .-=.X+=Xx:X=XXXXX+:+:XxXXX=+XXx=X+XX",
"++=XxXXx++X.+=x=.XX-XXxxX=x+.X.X+:xx=.+.:=. :=++.=.+XxXXX:+X.=:X+XX+x+xXXX+X=X=:XXxX",
"=XXXXx+Xx=X+X:+X=XXx++XXX.+xX+XxX=x+X=----===-.XxXXXXXX.XX:X+XXX.x.=+xxXXxX+X:x+:Xxx"];
const RAMP = ' .:-=+xX';
const base = WAVE.map(r => [...r].map(c => Math.max(0, RAMP.indexOf(c))));
const W = WAVE[0].length;
const asciiEls = $$('.ascii');
asciiEls.forEach((el, i) => { el.textContent = WAVE.join('\n'); el._ph = i * 17; el._sp = 0.55 + (i % 3) * .12; });
const visible = new Set();
const aio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)), {rootMargin: '100px'});
asciiEls.forEach(el => aio.observe(el));
if (!RM) {
  let last = 0;
  const tick = t => {
    requestAnimationFrame(tick);
    if (t - last < 70) return; last = t;
    visible.forEach(el => {
      const c = ((t / 1000) * el._sp * 24 + el._ph) % (W + 30) - 15;
      el.textContent = base.map((row, y) => row.map((lv, x) => {
        if (!lv) return ' ';
        const d = x - c - (12 - y) * 0.9;
        let v = lv + Math.round(2.4 * Math.exp(-(d * d) / 40));
        if (Math.random() < .015) v += Math.random() < .5 ? -1 : 1;
        return RAMP[Math.max(1, Math.min(7, v))];
      }).join('')).join('\n');
    });
  };
  requestAnimationFrame(tick);
}

/* ---- in-view orchestration ---- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('in');
  io.unobserve(el);
  if (el.classList.contains('divider')) typeDivider(el);
  if (el.id === 'mock' && typeof runJSON === 'function') runJSON();
  $$('.fill', el).forEach(f => f.style.width = f.dataset.w + '%');
  $$('[data-count]', el).forEach(countUp);
}), {threshold: .18, rootMargin: '0px 0px -6% 0px'});
$$('.io, footer').forEach(el => io.observe(el));
})();

/* ---- nav menus ---- */
(() => {
  const nav = document.getElementById('navwrap');
  if (!nav) return;
  const scrim = document.getElementById('scrim');
  const trigs = [...nav.querySelectorAll('.mtrig')];
  let openId = null, closeT = null;
  document.querySelectorAll('.mega').forEach(m => m.querySelectorAll('.mh,.mi,.feat,.story,.sec').forEach((el, k) => el.style.setProperty('--k', k)));
  const set = id => {
    clearTimeout(closeT);
    openId = id;
    trigs.forEach(t => t.setAttribute('aria-expanded', String(t.dataset.menu === id)));
    document.querySelectorAll('.mega').forEach(m => m.classList.toggle('show', m.id === id));
    scrim.classList.toggle('show', !!id);
    nav.classList.toggle('open', !!id);
  };
  const later = () => { clearTimeout(closeT); closeT = setTimeout(() => set(null), 160); };
  const canHover = matchMedia('(hover: hover)').matches;
  trigs.forEach(t => {
    t.addEventListener('click', () => set(openId === t.dataset.menu ? null : t.dataset.menu));
    if (canHover) { t.addEventListener('mouseenter', () => set(t.dataset.menu)); t.addEventListener('mouseleave', later); }
  });
  document.querySelectorAll('.mega').forEach(m => {
    if (canHover) { m.addEventListener('mouseenter', () => clearTimeout(closeT)); m.addEventListener('mouseleave', later); }
  });
  scrim.addEventListener('click', () => set(null));
  const placeScrim = () => { scrim.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + 'px'; };
  addEventListener('scroll', () => { if (openId) placeScrim(); }, {passive: true});
  const _set = set;
  nav.querySelectorAll('.chip').forEach(c => {
    const go = e => { e.preventDefault(); e.stopPropagation(); location.href = c.dataset.href; };
    c.addEventListener('click', go);
    c.addEventListener('keydown', e => { if (e.key === 'Enter') go(e); });
  });
  trigs.forEach(t => t.addEventListener('mouseenter', placeScrim));
  trigs.forEach(t => t.addEventListener('click', placeScrim));
  addEventListener('keydown', e => { if (e.key === 'Escape') { set(null); closeSheet(); } });
  // mobile sheet
  const sheet = document.getElementById('sheet');
  const burger = document.getElementById('burger');
  const placeSheet = () => { sheet.style.top = Math.max(0, nav.getBoundingClientRect().bottom) + 'px'; };
  const openSheet = () => { placeSheet(); sheet.classList.add('show'); sheet.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock', 'mopen'); burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu'); };
  const closeSheet = () => { if (!sheet) return; sheet.classList.remove('show'); sheet.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock', 'mopen'); burger?.setAttribute('aria-expanded', 'false'); burger?.setAttribute('aria-label', 'Open menu'); };
  burger?.addEventListener('click', () => sheet.classList.contains('show') ? closeSheet() : openSheet());
  addEventListener('resize', () => { if (sheet.classList.contains('show')) { if (innerWidth > 900) closeSheet(); else placeSheet(); } });
  sheet?.addEventListener('click', e => { if (e.target.closest('a')) closeSheet(); });
  sheet?.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) sheet.querySelectorAll('details').forEach(o => { if (o !== d) o.open = false; }); }));
  document.querySelectorAll('.mfoot details').forEach(d => d.addEventListener('toggle', () => { if (d.open) document.querySelectorAll('.mfoot details').forEach(o => { if (o !== d) o.open = false; }); }));
})();

/* ---- pricing ---- */
(() => {
  const range = document.getElementById('mrange');
  if (!range) return;
  const tiers = [
    {mau: 10000, plan: 'free', label: 'Free: $0/month'},
    {mau: 50000, plan: 'pro', label: 'Pro: $20/month'},
    {mau: 100000, plan: 'pro', label: 'Pro: $20/month'},
    {mau: 500000, plan: 'team', label: 'Team: $479/month'},
    {mau: 1000000, plan: 'team', label: 'Team: $479/month'},
    {mau: null, plan: 'ent', label: 'Enterprise: custom pricing'}];
  const RATES = {USD: ['$', 1], EUR: ['€', .92], GBP: ['£', .79]};
  const BASE = {free: [0, 0], pro: [20, 23.33], team: [479, 558.83], compute: [8, 8], pitr: [80, 80]};
  const yearly = {pro: true, team: true};
  let cur = 'USD', shown = 100000;
  const mauEl = document.getElementById('mau'), fill = document.getElementById('mfill'), knob = document.getElementById('mknob'), planEl = document.getElementById('mplan');
  const ticks = [...document.querySelectorAll('#mticks button')];
  const fmt = (n) => { const [sym, r] = RATES[cur]; return sym + Math.round(n * r).toLocaleString('en-US'); };
  const animNum = (to) => {
    if (to == null) { mauEl.textContent = 'Custom'; return; }
    const from = typeof shown === 'number' ? shown : 0, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - p, 3); mauEl.textContent = Math.round(from + (to - from) * e).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); shown = to;
  };
  const setTier = i => {
    const t = tiers[i], pct = i / 5 * 100;
    fill.style.width = pct + '%'; knob.style.left = pct + '%';
    ticks.forEach((b, k) => b.classList.toggle('on', k === i));
    animNum(t.mau); if (t.mau == null) shown = null;
    const pr = BASE[t.plan];
    planEl.textContent = t.plan === 'ent' ? t.label : t.label.split(':')[0] + ': ' + fmt(pr ? pr[0] : 0) + '/month';
    document.querySelectorAll('.plan').forEach(p => p.classList.toggle('sel', p.dataset.plan === t.plan));
  };
  range.addEventListener('input', () => setTier(+range.value));
  ticks.forEach(b => b.addEventListener('click', () => { range.value = b.dataset.i; setTier(+b.dataset.i); }));
  const paint = (flash) => {
    document.querySelectorAll('[data-price]').forEach(el => {
      const k = el.dataset.price, v = BASE[k]; if (!v) return;
      const amt = (k === 'compute' || k === 'pitr') ? 'from ' + fmt(v[0]) : fmt(yearly[k] === false ? v[1] : v[0]);
      if (el.textContent !== amt) { el.textContent = amt; if (flash) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } }
    });
    document.querySelectorAll('[data-save]').forEach(el => {
      const k = el.dataset.save, v = BASE[k];
      el.textContent = 'Save ' + fmt((v[1] - v[0]) * 12);
      el.style.opacity = yearly[k] ? 1 : 0;
    });
    setTier(+range.value);
  };
  document.querySelectorAll('[data-bill]').forEach(t => {
    const flip = () => { const k = t.dataset.bill; yearly[k] = !yearly[k]; t.setAttribute('aria-checked', String(yearly[k])); paint(true); };
    t.closest('label').addEventListener('click', e => { e.preventDefault(); flip(); });
    t.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
  });
  document.getElementById('cur').addEventListener('change', e => { cur = e.target.value; paint(true); });
  document.querySelectorAll('.plan').forEach(p => p.querySelectorAll('.fl').forEach((f, k) => f.style.setProperty('--k', k)));
  paint(false);
})();

/* ---- generic: type out [data-type] code blocks when visible; db table interactions ---- */
(() => {
  const RMx = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const typeIt = el => {
    if (el._typed || RMx) return; el._typed = true;
    const html = el.innerHTML, tmp = document.createElement('div'); tmp.innerHTML = html;
    const total = tmp.textContent.length; let k = 0;
    const cutH = (h, n) => { let o = '', v = 0, open = 0; for (let i = 0; i < h.length && v < n;) { if (h[i] === '<') { const j = h.indexOf('>', i), t = h.slice(i, j + 1); open += t[1] === '/' ? -1 : 1; o += t; i = j + 1; continue; } if (h[i] === '&') { const j = h.indexOf(';', i); o += h.slice(i, j + 1); i = j + 1; v++; continue; } o += h[i++]; v++; } return o + '</span>'.repeat(Math.max(0, open)); };
    el.style.minHeight = el.offsetHeight + 'px';
    const tick = () => { k += 3; el.innerHTML = cutH(html, k) + '<span class="cur" style="display:inline-block;width:7px;height:15px;background:var(--accent);vertical-align:-2px"></span>'; if (k < total) setTimeout(tick, 14); else el.innerHTML = html; };
    tick();
  };
  const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { typeIt(e.target); o.unobserve(e.target); } }), {threshold: .4});
  document.querySelectorAll('[data-type]').forEach(el => o.observe(el));
  // db mock: toggle bools, insert live rows
  const tb = document.getElementById('dbrows');
  if (!tb) return;
  tb.addEventListener('click', e => { const b = e.target.closest('.bool'); if (!b) return; const v = b.textContent === 'true' ? 'false' : 'true'; b.textContent = v; b.classList.toggle('t', v === 'true'); });
  const tasks = [['Add pgvector index', 'lena.park'], ['Enable PITR backups', 'tim.parker'], ['Invite design team', 'nancy.chen'], ['Rotate API keys', 'sam.reyes']];
  let n = 6, ti = 0;
  if (!RMx) setInterval(() => {
    if (document.hidden || tb.getBoundingClientRect().bottom < 0 || tb.getBoundingClientRect().top > innerHeight) return;
    const [task, who] = tasks[ti++ % tasks.length];
    const d = new Date(2026, 10, 8 + n, 9 + n % 8, (n * 7) % 60);
    const ts = d.toISOString().slice(0, 16).replace('T', ' ');
    const tr = document.createElement('tr'); tr.className = 'new'; tr.style.cssText = 'opacity:1;transform:none';
    tr.innerHTML = `<td class="m">${n++}</td><td>${task}</td><td class="m"><span class="bool">false</span></td><td class="m">${who}</td><td class="m">${ts}</td>`;
    tb.appendChild(tr); tb.firstElementChild.remove();
  }, 3200);
})();

/* ---- forms: validate + success state ---- */
document.querySelectorAll('[data-form]').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    let bad = null;
    f.querySelectorAll('[required]').forEach(i => {
      const ok = i.type === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value) : i.value.trim() !== '';
      i.classList.toggle('err', !ok); if (!ok && !bad) bad = i;
    });
    const msg = f.querySelector('.fmsg');
    if (bad) { if (msg) msg.textContent = bad.type === 'email' ? 'Please enter a valid work email.' : 'Please fill in the highlighted fields.'; bad.focus(); return; }
    if (msg) msg.textContent = '';
    const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
    setTimeout(() => f.querySelector('.done-state')?.classList.add('show'), 700);
  });
  f.addEventListener('input', e => e.target.classList.remove('err'));
});

/* ---- toast ---- */
window.pbToast = (msg) => {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.innerHTML = '<svg class="i"><use href="#i-check"/></svg>' + msg;
  t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200);
};

/* ---- filter pills (careers roles, status regions) ---- */
(() => {
  const rf = document.getElementById('rolef');
  if (rf) rf.addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    rf.querySelectorAll('.pill-f').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#roles a').forEach(a => { const show = b.dataset.f === 'All' || a.dataset.dep === b.dataset.f; a.style.display = show ? '' : 'none'; if (show) { a.style.animation = 'none'; void a.offsetWidth; a.style.animation = 'rowin .4s var(--ease) both'; } });
  });
  const gf = document.getElementById('regf');
  if (gf) gf.addEventListener('click', e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    gf.querySelectorAll('.pill-f').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#svcs .svc').forEach(s => s.classList.toggle('hide', b.dataset.r !== 'all' && !s.dataset.regions.includes(b.dataset.r)));
  });
})();

/* ---- status: tooltips + live "updated" ---- */
(() => {
  const svcs = document.getElementById('svcs'); if (!svcs) return;
  svcs.querySelectorAll('.bars90').forEach(b => { const d = (b.dataset.d || '').split(',').filter(Boolean).map(Number), o = (b.dataset.o || '').split(',').filter(Boolean).map(Number); let h = ''; for (let k = 0; k < 90; k++) h += `<i style="--k:${k}" class="${d.includes(k) ? 'd' : o.includes(k) ? 'o' : ''}" data-day="${89 - k}"></i>`; b.innerHTML = h; });
  const tip = document.createElement('div'); tip.className = 'tip'; document.body.appendChild(tip);
  const fmt = d => { const t = new Date(2026, 10, 28 - d); return t.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}); };
  svcs.addEventListener('mousemove', e => {
    const i = e.target.closest('.bars90 i'); if (!i) { tip.classList.remove('show'); return; }
    const st = i.classList.contains('o') ? 'Outage · 18 min' : i.classList.contains('d') ? 'Degraded · 42 min' : 'No downtime';
    tip.textContent = fmt(+i.dataset.day) + ' — ' + st;
    const r = i.getBoundingClientRect(); tip.style.left = (r.left + r.width / 2) + 'px'; tip.style.top = r.top + 'px'; tip.classList.add('show');
  });
  svcs.addEventListener('mouseleave', () => tip.classList.remove('show'));
  document.getElementById('subbtn')?.addEventListener('click', () => pbToast('Subscribed to status updates'));
  const u = document.getElementById('upd'); let m = 2; setInterval(() => { m++; u.textContent = m + ' minutes'; }, 60000);
})();

/* ---- playground ---- */
(() => {
  const q = document.getElementById('q'); if (!q) return;
  const hl = document.getElementById('hl'), lns = document.getElementById('lns'), res = document.getElementById('res');
  const rstat = document.getElementById('rstat'), rmeta = document.getElementById('rmeta');
  const KW = /\b(select|from|join|on|where|group by|order by|desc|asc|as|and|or|false|true|null|alter|table|enable|row|level|security|create|index|using|policy|for|to|limit|insert|into|values)\b/gi;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const highlight = s => esc(s).split('\n').map(l => {
    const c = l.indexOf('--'); let code = c >= 0 ? l.slice(0, c) : l, com = c >= 0 ? '<span class="cm">' + l.slice(c) + '</span>' : '';
    code = code.replace(/('[^']*')/g, '\u0001$1\u0002').replace(KW, m => '<span class="kw">' + m + '</span>').replace(/\b(count|sum|avg|now|to_tsvector)\b(?=\()/g, '<span class="fn">$1</span>').replace(/\u0001([^\u0002]*)\u0002/g, '<span class="sx">$1</span>');
    return code + com;
  }).join('\n');
  const paint = () => { hl.innerHTML = highlight(q.value) + '\n'; lns.innerHTML = q.value.split('\n').map((_, i) => i + 1).join('<br>'); q.style.height = 'auto'; };
  q.addEventListener('input', paint);
  q.addEventListener('scroll', () => { hl.scrollTop = q.scrollTop; hl.scrollLeft = q.scrollLeft; });
  q.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); } if (e.key === 'Tab') { e.preventDefault(); const s = q.selectionStart; q.setRangeText('  ', s, q.selectionEnd, 'end'); paint(); } });
  const Q = {
    base: {sql: '-- Open todos per owner, highest priority first\nselect p.username, count(*) as open_todos\nfrom todos t\njoin profiles p on p.id = t.owner\nwhere t.done = false\ngroup by p.username\norder by open_todos desc;', cols: ['username', 'open_todos'], rows: [['tim', 5], ['nancy', 3], ['emma', 2], ['lena', 1]], ms: 11},
    byprio: {sql: '-- Count todos by priority\nselect priority, count(*) as total\nfrom todos\ngroup by priority\norder by total desc;', cols: ['priority', 'total'], rows: [['high', 5], ['medium', 4], ['low', 3]], ms: 7},
    rls: {sql: '-- Enable Row Level Security on todos\nalter table todos enable row level security;\n\ncreate policy "Owners can read their todos"\non todos for select\nusing ( auth.uid() = owner );', cols: ['status'], rows: [['ALTER TABLE'], ['CREATE POLICY']], ms: 4},
    fts: {sql: '-- Add a full-text index on task\ncreate index todos_task_fts\non todos using gin ( to_tsvector(\'english\', task) );', cols: ['status'], rows: [['CREATE INDEX']], ms: 38},
    rt: {sql: "-- Realtime: listen to inserts\nalter publication pushbase_realtime add table todos;\n\n-- then in your app:\n-- pushbase.channel('todos').on('INSERT', handle).subscribe()", cols: ['status'], rows: [['ALTER PUBLICATION']], ms: 6}};
  let cur = Q.base, view = 'table';
  const render = () => {
    const {cols, rows} = cur;
    if (view === 'json') res.innerHTML = '<pre>' + esc(JSON.stringify(rows.map(r => Object.fromEntries(cols.map((c, i) => [c, r[i]]))), null, 2)) + '</pre>';
    else if (view === 'explain') res.innerHTML = '<pre>' + esc(`Sort  (cost=24.31..24.32 rows=4 width=40) (actual time=0.081..0.082 rows=${rows.length} loops=1)\n  ->  HashAggregate  (cost=24.20..24.27 rows=4 width=40)\n        ->  Hash Join  (cost=1.09..23.95 rows=50 width=32)\n              Hash Cond: (t.owner = p.id)\n              ->  Seq Scan on todos t  (cost=0.00..18.50 rows=425 width=16)\n                    Filter: (NOT done)\nPlanning Time: 0.142 ms\nExecution Time: ${cur.ms}.0 ms`) + '</pre>';
    else if (view === 'chart') { const nums = rows.filter(r => typeof r[1] === 'number'); const mx = Math.max(1, ...nums.map(r => r[1])); res.innerHTML = nums.length ? '<div class="bars">' + nums.map((r, k) => `<div><span>${esc(String(r[0]))}</span><i style="width:${r[1] / mx * 100}%;animation-delay:${k * 60}ms"></i><span>${r[1]}</span></div>`).join('') + '</div>' : '<pre>No numeric column to chart.</pre>'; }
    else res.innerHTML = '<table><thead><tr>' + cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r, k) => '<tr style="--k:' + k + '">' + r.map(v => typeof v === 'number' ? '<td class="n">' + v + '</td>' : '<td>' + esc(String(v)) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    rmeta.textContent = rows.length + (rows.length === 1 ? ' row' : ' rows') + ' · ' + cur.ms + ' ms';
  };
  const run = () => {
    const txt = q.value.trim().toLowerCase();
    const hit = Object.values(Q).find(x => x.sql.trim().toLowerCase() === txt);
    res.classList.add('loading'); rstat.textContent = 'RUNNING';
    setTimeout(() => {
      res.classList.remove('loading');
      if (hit) { cur = hit; rstat.textContent = 'SUCCESS'; }
      else if (/^\s*(--.*\n\s*)*select\b/i.test(txt)) { cur = {cols: ['id', 'task', 'done', 'priority'], rows: [[1, 'Design onboarding flow', 'true', 'high'], [2, 'Ship pricing page', 'false', 'high'], [3, 'Write RLS policies', 'true', 'medium'], [4, 'Set up edge function', 'false', 'low']], ms: 9}; rstat.textContent = 'SUCCESS'; }
      else { cur = {cols: ['status'], rows: [['OK']], ms: 3}; rstat.textContent = 'SUCCESS'; }
      render();
    }, 450);
  };
  document.getElementById('run').addEventListener('click', run);
  document.getElementById('fmt').addEventListener('click', () => { q.value = q.value.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').trim(); paint(); pbToast('Formatted'); });
  document.getElementById('explain').addEventListener('click', () => { view = 'explain'; setTab(); render(); });
  document.getElementById('newtab').addEventListener('click', () => { q.value = '-- New query\nselect * from todos limit 10;'; paint(); q.focus(); });
  document.querySelectorAll('.tries [data-q]').forEach(b => b.addEventListener('click', () => { q.value = Q[b.dataset.q].sql; paint(); run(); }));
  const rt = document.getElementById('rtabs');
  const setTab = () => rt.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('on', x.dataset.v === view));
  rt.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; view = b.dataset.v; setTab(); render(); });
  document.querySelectorAll('.tblrow').forEach(t => t.addEventListener('click', () => { const was = t.classList.contains('on'); t.classList.toggle('on', !was); if (!was) { q.value = `select * from ${t.dataset.t} limit 10;`; paint(); } }));
  document.querySelectorAll('[data-pt]').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('[data-pt]').forEach(x => x.classList.toggle('on', x === b)); if (b.dataset.pt !== 'SQL') pbToast(b.dataset.pt + ' playground — coming soon in this demo'); }));
  document.getElementById('share').addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); } catch (_) {} pbToast('Sandbox link copied'); });
  document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.closest('div').nextElementSibling.textContent); } catch (_) {} pbToast('Copied'); }));
  document.querySelector('.schema .sh button').addEventListener('click', () => pbToast('Schema refreshed'));
  // countdown
  const sbx = document.getElementById('sbx'); let left = 23 * 3600 + 41 * 60 + 8;
  setInterval(() => { left = Math.max(0, left - 1); const h = String(left / 3600 | 0).padStart(2, '0'), m = String(left % 3600 / 60 | 0).padStart(2, '0'), s = String(left % 60).padStart(2, '0'); sbx.textContent = `SANDBOX · EXPIRES IN ${h}:${m}:${s}`; }, 1000);
  q.value = Q.base.sql; paint(); render();
})();

/* ---- "not in this demo" links ---- */
document.addEventListener('keydown', e => { const a = e.target.closest && e.target.closest('a[role=link]:not([href])'); if (a && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); a.click(); } });
document.addEventListener('click', e => { const a = e.target.closest('[data-soon]'); if (!a) return; e.preventDefault(); pbToast('That page isn’t part of this demo yet'); });

/* ---- code blocks: highlight + copy ---- */
(() => {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KW = {
    js: /\b(import|from|export|default|async|function|const|let|await|return|new|true|false|null)\b/g,
    sql: /\b(create|policy|on|for|select|insert|update|delete|to|using|with|check|alter|table|enable|row|level|security|authenticated|and|or|where|from)\b/gi,
    sh: /^(npx|npm|pnpm|pushbase)\b/gm,
    toml: /^\[[^\]]+\]/gm
  };
  document.querySelectorAll('pre[data-hl]').forEach(p => {
    const lang = p.dataset.hl, src = p.textContent;
    const toks = []; const keep = (h) => '\u0000' + (toks.push(h) - 1) + '\u0001';
    let s = esc(src);
    s = s.replace(/(\/\/[^\n]*|--[^\n]*|#[^\n]*)/g, m => lang === 'sh' && m[0] === '-' ? m : keep(`<span class="cm">${m}</span>`));
    s = s.replace(/('[^'\n]*'|"[^"\n]*")/g, m => keep(`<span class="sx">${m}</span>`));
    if (KW[lang]) s = s.replace(KW[lang], m => keep(`<span class="kw">${m}</span>`));
    if (lang === 'js') s = s.replace(/\.([a-zA-Z]+)(?=\()/g, (m, f) => '.' + keep(`<span class="fn">${f}</span>`));
    s = s.replace(/\u0000(\d+)\u0001/g, (m, i) => toks[i]).replace(/\u0000(\d+)\u0001/g, (m, i) => toks[i]);
    p.innerHTML = s;
  });
  document.querySelectorAll('.cb-h button').forEach(b => b.addEventListener('click', async () => {
    const t = b.closest('.cb').querySelector('pre').textContent;
    try { await navigator.clipboard.writeText(t); } catch (_) {}
    b.classList.add('ok'); b.innerHTML = '<svg class="i"><use href="#i-check"/></svg>';
    setTimeout(() => { b.classList.remove('ok'); b.innerHTML = '<svg class="i"><use href="#i-copy"/></svg>'; }, 1600);
    pbToast('Copied to clipboard');
  }));
})();

/* ---- docs: mobile nav, toc scrollspy, feedback, ⌘K ---- */
(() => {
  const top = document.getElementById('dtop');
  if (!top) return;
  const dnav = document.getElementById('dnav');
  const db = document.getElementById('dburger');
  const setD = on => { dnav.classList.toggle('show', on); db.classList.toggle('x', on); document.body.classList.toggle('dlock', on); };
  db.addEventListener('click', () => setD(!dnav.classList.contains('show')));
  if (!dnav.querySelector('.dn-h')) { const h = document.createElement('div'); h.className = 'dn-h'; h.innerHTML = '<b>Docs</b><button aria-label="Close docs menu"><svg class="i"><use href="#i-x"/></svg></button>'; h.querySelector('button').onclick = () => setD(false); const sr = document.createElement('div'); sr.className = 'dn-s'; sr.innerHTML = '<button data-ksearch><svg class="i"><use href="#i-search"/></svg>Search docs…</button>'; const tb = document.createElement('div'); tb.className = 'dn-t'; document.querySelectorAll('.d-tabs a').forEach((a, i) => { if (i < 3) { const c = a.cloneNode(true); tb.appendChild(c); } }); dnav.prepend(h, sr, tb); }
  // mobile crumb bar from article crumb + toc
  const cr = document.querySelector('.d-art .crumb'), tocEl = document.querySelector('.toc');
  if (cr) { const bar = document.createElement('div'); bar.className = 'd-mbar'; const parts = cr.textContent.split(/\s{2,}|\n/).map(x => x.trim()).filter(Boolean); const segs = cr.innerHTML.split(/<svg[^]*?<\/svg>/).map(x => x.trim()).filter(Boolean); const last2 = segs.slice(-2); bar.innerHTML = '<div class="mc">' + (last2.length > 1 ? '<span>' + last2[0] + '</span><svg class="i"><use href="#i-chev-r"/></svg>' : '') + '<b>' + last2[last2.length - 1].replace(/<\/?b>/g, '') + '</b></div>' + (tocEl ? '<button class="mt" aria-expanded="false">On this page<svg class="i"><use href="#i-chev-d"/></svg></button><div class="mtl"></div>' : ''); const art = cr.closest('.d-art'); art.parentNode.insertBefore(bar, art); if (tocEl) { const l = bar.querySelector('.mtl'); tocEl.querySelectorAll('a[data-to]').forEach(a => { const c = document.createElement('a'); c.textContent = a.textContent; c.href = '#' + a.dataset.to; c.onclick = e => { e.preventDefault(); bar.classList.remove('open'); document.getElementById(a.dataset.to)?.scrollIntoView({behavior: 'smooth', block: 'start'}); }; l.appendChild(c); }); const t = bar.querySelector('.mt'); t.onclick = () => { const o = bar.classList.toggle('open'); t.setAttribute('aria-expanded', o); }; } }
  dnav.addEventListener('click', e => { if (e.target.closest('a:not([data-soon])')) dnav.classList.remove('show'); });
  // toc
  const links = [...document.querySelectorAll('.toc a[data-to]')];
  const secs = links.map(a => document.getElementById(a.dataset.to)).filter(Boolean);
  links.forEach(a => a.addEventListener('click', () => { const t = document.getElementById(a.dataset.to); if (t) t.scrollIntoView({behavior: 'smooth', block: 'start'}); }));
  if (secs.length) {
    const spy = () => { let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < 200) cur = s; }); if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1]; links.forEach(a => a.classList.toggle('on', a.dataset.to === cur.id)); };
    addEventListener('scroll', spy, {passive: true}); spy();
  }
  document.querySelectorAll('[data-fb]').forEach(b => b.addEventListener('click', () => { b.parentElement.innerHTML = '<span style="color:var(--fg-accent)">Thanks for the feedback!</span>'; }));
  // run example (API ref)
  const run = document.getElementById('runq');
  if (run) run.addEventListener('click', () => {
    const out = document.getElementById('resp'), html = out._h || (out._h = out.innerHTML);
    out.innerHTML = '<span class="pr">// running…</span>'; run.disabled = true;
    setTimeout(() => { out.innerHTML = html; out._typed = false; out.style.minHeight = ''; run.disabled = false; document.getElementById('rstat').textContent = '200 OK · ' + (38 + Math.round(Math.random() * 40)) + ' ms'; }, 520);
  });

  // ⌘K search
  const IDX = [
    ['Guides', 'Introduction', 'Start › Overview', 'Learn how to get up and running with Pushbase.', '/docs', 'docs'],
    ['Guides', 'Use Pushbase with Next.js', 'Start › Quickstarts', 'Create a project, add sample data and query it from Next.js.', '/docs/getting-started', 'docs'],
    ['Guides', 'Row Level Security', 'Database › Security', 'Secure your data with Postgres policies. RLS decides which rows each user can read and write.', '/docs/row-level-security', 'docs'],
    ['Guides', 'Testing row level policies', 'Database › Security', 'Check policies as different roles before shipping.', '/docs/row-level-security', 'docs'],
    ['Guides', 'RLS performance recommendations', 'Database › Troubleshooting', 'Wrap auth.uid() in a select and index policy columns.', '/docs/row-level-security', 'docs'],
    ['Guides', 'Server-side auth', 'Auth › Guides', 'Cookie-based sessions for SSR frameworks.', '/docs/server-side-auth', 'docs'],
    ['Guides', 'Data branching', 'Database › Branching', 'A full copy of your database for every pull request.', '/product/branching', 'docs'],
    ['Guides', 'Pricing and plans', 'Platform › Billing', 'Free, Pro, Team and Enterprise plans.', '/pricing', 'docs'],
    ['Reference', 'Fetch data', 'JavaScript › select()', 'Perform a SELECT query on the table or view.', '/docs/api', 'code'],
    ['Reference', 'enable row level security', 'SQL › ALTER TABLE', 'alter table todos enable row level security;', '/docs/row-level-security', 'code'],
    ['Reference', 'auth.uid()', 'Auth › Helper functions', 'Returns the ID of the user making the request.', '/docs/row-level-security', 'code'],
    ['Reference', 'createServerClient()', 'SSR › Clients', 'Create a client per request that reads and writes auth cookies.', '/docs/server-side-auth', 'code'],
    ['Reference', 'Changelog', 'Platform › Releases', 'New updates and improvements to Pushbase.', '/changelog', 'list'],
    ['Reference', 'API status', 'Platform › Status', 'Live uptime for every region.', '/status', 'activity'],
    ['Reference', 'SQL playground', 'Tools › Playground', 'Run queries against a sandbox database in the browser.', '/playground', 'term'],
  ];
  const ksc = document.createElement('div'); ksc.className = 'ksc'; ksc.setAttribute('role', 'dialog'); ksc.setAttribute('aria-label', 'Search docs');
  ksc.innerHTML = `<div class="kbox"><div class="kin"><svg class="i"><use href="#i-search"/></svg><input id="kq" placeholder="Search docs…" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div><div class="kres" id="kres"></div><div class="kft"><span><kbd>↑</kbd><kbd>↓</kbd>navigate</span><span><kbd>↵</kbd>open</span><span><kbd>⌘</kbd><kbd>I</kbd>ask AI</span></div></div>`;
  document.body.appendChild(ksc);
  const q = ksc.querySelector('#kq'), res = ksc.querySelector('#kres');
  let rows = [], sel = 0;
  const esc = s => s.replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[c]));
  const markIt = (t, v) => { if (!v) return esc(t); const i = t.toLowerCase().indexOf(v.toLowerCase()); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + v.length)) + '</mark>' + esc(t.slice(i + v.length)); };
  const render = () => {
    const v = q.value.trim(), words = v.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = IDX.filter(r => !words.length || words.every(w => (r[1] + ' ' + r[2] + ' ' + r[3]).toLowerCase().includes(w)))
      .sort((a, b) => (b[1].toLowerCase().includes(v.toLowerCase()) - a[1].toLowerCase().includes(v.toLowerCase())));
    let h = '', g = '';
    rows = [];
    hits.slice(0, 7).forEach(r => { if (r[0] !== g) { g = r[0]; h += `<div class="kg">[ ${g.toUpperCase()} ]</div>`; } rows.push(r[4]); h += `<div class="kr" data-k="${rows.length - 1}"><span class="ki"><svg class="i"><use href="#i-${r[5]}"/></svg></span><span><b>${markIt(r[1], v)}</b><small>${r[2].replace('›', '&rsaquo;')}</small><em>${esc(r[3])}</em></span><svg class="i"><use href="#i-arrow-r"/></svg></div>`; });
    if (!hits.length) h += `<div class="kempty">No results for “${esc(v)}”</div>`;
    if (v) { h += `<div class="kg">[ ASK AI ]</div>`; rows.push('ai'); h += `<div class="kr" data-k="${rows.length - 1}"><span class="ki"><svg class="i"><use href="#i-sparkles"/></svg></span><span><b>Ask the Assistant: “${esc(v)}”</b><small>Get an answer written from the docs</small></span><svg class="i"><use href="#i-arrow-r"/></svg></div>`; }
    res.innerHTML = h; sel = 0; hl();
  };
  const hl = () => res.querySelectorAll('.kr').forEach(r => { const on = +r.dataset.k === sel; r.classList.toggle('on', on); if (on) r.scrollIntoView({block: 'nearest'}); });
  const go = k => { const u = rows[k]; if (!u) return; if (u === 'ai') { close(); pbToast('The Assistant isn’t connected in this demo'); return; } location.href = u; };
  const open = () => { ksc.classList.add('show'); q.value = ''; render(); q.focus(); };
  const close = () => ksc.classList.remove('show');
  document.getElementById('dsearch').addEventListener('click', open);
  document.addEventListener('click', e => { if (e.target.closest('[data-ksearch]')) { setD(false); open(); } });
  ksc.addEventListener('click', e => { if (e.target === ksc) close(); const r = e.target.closest('.kr'); if (r) go(+r.dataset.k); });
  res.addEventListener('mousemove', e => { const r = e.target.closest('.kr'); if (r && +r.dataset.k !== sel) { sel = +r.dataset.k; hl(); } });
  q.addEventListener('input', render);
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ksc.classList.contains('show') ? close() : open(); return; }
    if (!ksc.classList.contains('show')) { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); } return; }
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(rows.length - 1, sel + 1); hl(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); hl(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'i') { e.preventDefault(); rows.length && go(rows.length - 1); }
  });
})();

/* ---- changelog subscribe ---- */
document.getElementById('clsub')?.addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)) { i.classList.add('err'); i.focus(); return; } i.classList.remove('err'); i.value = ''; pbToast('You’re subscribed to the changelog'); });

/* ---- blog: filters, load more, reading progress ---- */
(() => {
  const bf = document.getElementById('blf');
  if (bf) {
    const posts = [...document.querySelectorAll('#posts .post')], more = document.getElementById('blmore');
    let shown = 6, cat = 'All';
    const apply = (anim) => {
      const list = posts.filter(p => cat === 'All' || p.dataset.c === cat);
      posts.forEach(p => p.classList.add('hide'));
      list.slice(0, shown).forEach((p, i) => { p.classList.remove('hide'); if (anim) { p.classList.remove('pop'); void p.offsetWidth; p.style.animationDelay = (i * .04) + 's'; p.classList.add('pop'); } });
      more.style.display = list.length > shown ? '' : 'none';
      document.getElementById('blnone').style.display = list.length ? 'none' : '';
    };
    bf.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; bf.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); cat = b.dataset.c; shown = 6; apply(true); });
    more.addEventListener('click', () => { shown += 3; apply(true); });
    apply(false);
  }
  const pr = document.querySelector('.prog'), art = document.querySelector('.bp article');
  if (pr && art) addEventListener('scroll', () => { const r = art.getBoundingClientRect(); pr.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))})`; }, {passive: true});
  document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', async () => { if (b.dataset.share === 'copy') { try { await navigator.clipboard.writeText(location.href); } catch (_) {} pbToast('Link copied'); } else open('https://x.com/intent/post?url=' + encodeURIComponent(location.href) + '&text=' + encodeURIComponent(document.title), '_blank', 'noopener'); }));
})();

/* ---- auth + onboarding ---- */
(() => {
  if (!document.querySelector('.au')) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ss = {get: k => { try { return sessionStorage.getItem('pb_' + k) || ''; } catch (_) { return ''; } }, set: (k, v) => { try { sessionStorage.setItem('pb_' + k, v); } catch (_) {} }};
  const okEmail = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
  const go = (u, delay = 650) => setTimeout(() => { location.href = u; }, delay);
  const busy = (btn, label) => { btn.disabled = true; btn._t = btn._t || btn.innerHTML; btn.innerHTML = '<span class="spin"></span>' + (label || btn.textContent); };
  const idle = btn => { btn.disabled = false; if (btn._t) btn.innerHTML = btn._t; };
  const fail = (el) => { el.classList.add('err'); el.closest('.fld, .otp')?.classList.remove('shake'); void el.offsetWidth; (el.closest('.fld') || el).classList.add('shake'); el.focus(); };
  document.addEventListener('input', e => e.target.classList?.remove('err'));
  // remembered values
  $$('[data-keep]').forEach(i => { if (!i.value) i.value = ss.get(i.dataset.keep); i.addEventListener('input', () => ss.set(i.dataset.keep, i.value.trim())); });
  $$('[data-fill]').forEach(el => { const v = ss.get(el.dataset.fill); if (v) el.textContent = v; });
  $$('[data-toast]').forEach(b => b.addEventListener('click', () => pbToast(b.dataset.toast)));
  // show / hide password
  $$('[data-eye]').forEach(b => b.addEventListener('click', () => { const i = b.previousElementSibling, show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.innerHTML = `<svg class="i"><use href="#i-${show ? 'x' : 'eye'}"/></svg>`; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); }));
  // option cards
  $$('[data-opts]').forEach(g => g.addEventListener('click', e => { const o = e.target.closest('.opt'); if (o) $$('.opt', g).forEach(x => x.classList.toggle('on', x === o)); }));
  // password meter
  const pass = $('#pass'), meter = $('#meter'), rules = $('#rules');
  const score = v => { const r = {len: v.length >= 8, case: /[a-z]/.test(v) && /[A-Z]/.test(v), num: /\d/.test(v), sym: /[^A-Za-z0-9]/.test(v)}; return [r, Object.values(r).filter(Boolean).length]; };
  if (pass && meter) pass.addEventListener('input', () => {
    const v = pass.value; meter.hidden = rules.hidden = !v;
    const [r, n] = score(v), cols = ['#e5372b', '#e5372b', '#c98204', '#c98204', 'var(--info)'], names = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
    $$('.bars i', meter).forEach((b, i) => b.style.background = i < n ? cols[n] : '');
    const miss = {len: 'use 8 or more characters', case: 'mix upper and lowercase', num: 'add a number', sym: 'add a special character'}, first = Object.keys(r).find(k => !r[k]);
    const sm = $('small', meter); sm.textContent = names[n] + (first ? ' · ' + miss[first] : ''); sm.style.color = n ? cols[n] : '';
    $$('li', rules).forEach(li => { const ok = r[li.dataset.r]; li.classList.toggle('ok', ok); $('use', li).setAttribute('href', ok ? '#i-check-circle' : '#i-x'); });
  });
  // forms
  let tries = 3;
  $$('form[data-auth]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const kind = f.dataset.auth, btn = $('button[type=submit]', f), email = $('#email', f);
    if (email && !okEmail(email.value.trim())) return fail(email);
    if (kind === 'signin') {
      const p = $('#pass', f);
      if (!p.value) return fail(p);
      busy(btn, 'Signing in');
      setTimeout(() => {
        if (p.value.length < 8) { // demo: short passwords are "wrong"
          idle(btn); tries = Math.max(0, tries - 1);
          $('#err').hidden = false; const pe = $('#perr'); pe.hidden = false;
          pe.textContent = tries ? `Incorrect password. ${tries} attempt${tries > 1 ? 's' : ''} left.` : 'Too many attempts. Reset your password to continue.';
          fail(p); return;
        }
        go('/two-factor', 0);
      }, 700);
    } else if (kind === 'otp') {
      const ins = $$('#otp input'), code = ins.map(i => i.value).join('');
      if (code.length < 6) { $('#otp').classList.add('err'); ins.find(i => !i.value).focus(); return; }
      busy(btn, 'Verifying'); go('/onboarding/organization', 800);
    } else if (kind === 'sso') {
      busy(btn, 'Redirecting'); setTimeout(() => { idle(btn); pbToast('SSO isn’t connected in this demo'); }, 900);
    } else if (kind === 'signup') {
      const p = $('#pass', f);
      if (score(p.value)[1] < 3) { rules.hidden = meter.hidden = false; p.dispatchEvent(new Event('input')); return fail(p); }
      busy(btn, 'Creating account'); go('/check-email');
    } else if (kind === 'forgot') {
      busy(btn, 'Sending'); go('/reset-link-sent');
    } else if (kind === 'reset') {
      const p = $('#pass', f), p2 = $('#pass2', f);
      if (score(p.value)[1] < 3) { rules.hidden = meter.hidden = false; p.dispatchEvent(new Event('input')); return fail(p); }
      if (p.value !== p2.value) { $('#merr').hidden = false; return fail(p2); }
      $('#merr').hidden = true; busy(btn, 'Updating'); go('/password-updated');
    } else if (kind === 'org') {
      const o = $('#org'); if (!o.value.trim()) return fail(o);
      busy(btn, 'Creating'); go('/onboarding/project');
    } else if (kind === 'project') {
      const n = $('#proj'), d = $('#dbpass');
      if (!n.value.trim()) return fail(n);
      if (d.value.length < 8) { $('#dbhint').textContent = 'Use at least 8 characters.'; $('#dbhint').className = 'hint bad'; return fail(d); }
      busy(btn, 'Creating project'); go('/onboarding/invite', 1100);
    } else if (kind === 'invite') {
      const bad = $$('#invs input').find(i => i.value.trim() && !okEmail(i.value.trim()));
      if (bad) return fail(bad);
      const n = $$('#invs input').filter(i => i.value.trim()).length;
      if (!n) { pbToast('Add at least one email, or skip for now'); $('#invs input').focus(); return; }
      busy(btn, 'Sending'); setTimeout(() => pbToast(`${n} invite${n > 1 ? 's' : ''} sent`), 500); go('/onboarding/done', 1200);
    }
  }));
  // sso: detect provider from domain
  const em = $('form[data-auth=sso] #email');
  if (em) { const upd = () => { const d = (em.value.split('@')[1] || '').split('.')[0]; const h = $('#idp'), b = $('#ssobtn'); if (okEmail(em.value.trim()) && d) { const co = d[0].toUpperCase() + d.slice(1); h.textContent = `We found ${co} · Okta SAML`; h.className = 'hint good'; b.textContent = 'Continue to Okta'; } else { h.textContent = 'We’ll look up your company’s identity provider.'; h.className = 'hint'; b.textContent = 'Continue'; } }; em.addEventListener('input', upd); upd(); }
  // otp
  const otp = $('#otp');
  if (otp) {
    const ins = $$('input', otp);
    ins[0].focus();
    ins.forEach((i, k) => {
      i.addEventListener('input', () => { otp.classList.remove('err'); $('#oerr').hidden = true; i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value) { i.classList.add('f'); setTimeout(() => i.classList.remove('f'), 160); if (ins[k + 1]) ins[k + 1].focus(); else $('form[data-auth=otp]').requestSubmit(); } });
      i.addEventListener('keydown', e => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) { ins[k - 1].focus(); ins[k - 1].value = ''; } if (e.key === 'ArrowLeft' && ins[k - 1]) ins[k - 1].focus(); if (e.key === 'ArrowRight' && ins[k + 1]) ins[k + 1].focus(); });
      i.addEventListener('paste', e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (!t) return; e.preventDefault(); [...t].forEach((c, j) => { if (ins[j]) ins[j].value = c; }); (ins[t.length] || ins[5]).focus(); if (t.length === 6) $('form[data-auth=otp]').requestSubmit(); });
    });
  }
  // countdown resend
  const cd = $('[data-count-down]');
  if (cd) { let s = +cd.dataset.countDown; const t = setInterval(() => { s--; cd.textContent = `0:${String(s).padStart(2, '0')}`; if (s <= 0) { clearInterval(t); $('#resend').innerHTML = 'Didn’t get it? Check spam, or <button class="lk" type="button" id="rs">resend the email</button>.'; $('#rs').addEventListener('click', () => pbToast('Confirmation email sent again')); } }, 1000); }
  // connect page
  const cp = $('#cprov');
  if (cp) {
    const g = new URLSearchParams(location.search).get('p') === 'google', nm = g ? 'Google' : 'GitHub';
    if (g) { cp.innerHTML = '<svg class="i"><use href="#i-google"/></svg>'; document.title = 'Connecting to Google — Pushbase'; }
    $('#ctitle').textContent = `Connecting to ${nm}`; $('#csub').textContent = `Authorize Pushbase in the ${nm} window to continue.`; $('#creopen').textContent = `Reopen ${nm} window`;
    $('#creopen').addEventListener('click', () => pbToast(`${nm} window reopened`));
    setTimeout(() => { const w = $('#cwait'); w.innerHTML = '<svg class="i"><use href="#i-check-circle"/></svg><span><b>Authorized</b><small>Taking you to your workspace…</small></span>'; $('.dots').style.opacity = .3; go('/onboarding/organization', 900); }, 3600);
  }
  // invites
  const add = $('#addinv');
  if (add) add.addEventListener('click', () => { const rows = $$('#invs .inv'); if (rows.length >= 8) return pbToast('You can invite more people later'); const r = rows[rows.length - 1].cloneNode(true); $('input', r).value = ''; $('#invs').appendChild(r); $('input', r).focus(); });
  // generate db password
  const gen = $('#gen');
  if (gen) gen.addEventListener('click', () => { const cs = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!#%+'; const a = new Uint32Array(18); crypto.getRandomValues(a); const v = [...a].map(n => cs[n % cs.length]).join(''); const d = $('#dbpass'); d.value = v; d.type = 'text'; d.classList.remove('err'); const h = $('#dbhint'); h.textContent = 'Strong · copy it somewhere safe. You can reset it later.'; h.className = 'hint good'; try { navigator.clipboard.writeText(v); } catch (_) {} });
  // terminal lines (brand panel + done page)
  $$('.au-tb').forEach(tb => { const ls = $$('div', tb); const RMx = matchMedia('(prefers-reduced-motion: reduce)').matches; ls.forEach((l, i) => RMx ? l.classList.add('on') : setTimeout(() => l.classList.add('on'), 400 + i * 550)); });
})();

/* theme switch */
(function(){var d=document.documentElement,M=['light','dark','system'];
function set(t){d.classList.add('tt');d.dataset.pref=t;if(t==='system')delete d.dataset.theme;else d.dataset.theme=t;try{localStorage.setItem('pb-theme',t)}catch(e){}
document.querySelectorAll('[data-thm]').forEach(function(b){b.setAttribute('aria-label','Theme: '+t+' (switch)')});
document.querySelectorAll('.thseg [data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===t)});
clearTimeout(set.t);set.t=setTimeout(function(){d.classList.remove('tt')},400)}
document.addEventListener('click',function(e){var b=e.target.closest('[data-thm]');if(b){set(M[(M.indexOf(d.dataset.pref||'system')+1)%3]);return}
var s=e.target.closest('.thseg [data-set]');if(s)set(s.dataset.set)});
document.querySelectorAll('.thseg [data-set]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===(d.dataset.pref||'system'))})})();

/* mobile segmented controls */
document.addEventListener('click', e => { const b = e.target.closest('[data-mseg] button'); if (!b) return; b.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); b.parentNode.dispatchEvent(new CustomEvent('mseg', {detail: [...b.parentNode.children].indexOf(b), bubbles: true})); });
document.getElementById('mbill')?.addEventListener('mseg', e => { const y = e.detail === 1; document.querySelectorAll('.m-plan .pr b').forEach(b => { b.style.opacity = 0; setTimeout(() => { b.textContent = y ? b.dataset.y : b.dataset.m; b.style.opacity = 1; }, 150); }); });
/* mobile playground run */
(() => { const b = document.getElementById('mrun'); if (!b) return; const rows = document.getElementById('mrows'), res = document.getElementById('mres');
  b.addEventListener('click', () => { rows.classList.add('ld'); res.textContent = 'RUNNING…'; setTimeout(() => { const ms = 8 + Math.floor(Math.random() * 9); res.textContent = '4 ROWS · ' + ms + ' MS'; rows.classList.remove('ld'); [...rows.children].forEach((r, i) => { r.style.transitionDelay = i * 60 + 'ms'; }); }, 450); });
  const sb = document.getElementById('msbx'); if (sb) { let t = 23 * 3600 + 41 * 60 + 8; setInterval(() => { t--; const h = String(Math.floor(t / 3600)).padStart(2, '0'), m = String(Math.floor(t % 3600 / 60)).padStart(2, '0'), s = String(t % 60).padStart(2, '0'); sb.textContent = 'SANDBOX · ' + h + ':' + m + ':' + s + ' LEFT'; }, 1000); }
  document.querySelector('[data-msub]')?.addEventListener('click', e => { e.target.textContent = 'Subscribed ✓'; });
})();
