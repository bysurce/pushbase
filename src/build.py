#!/usr/bin/env python3
"""Builds dist/ from src/pages/*.html using one shared template (head, nav, mega menus, footer)."""
import re, os, shutil, glob, hashlib

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
DIST = os.path.join(ROOT, 'dist')

def ic(name, cls='i'):
    return f'<svg class="{cls}"><use href="#i-{name}"/></svg>'

def item(icon, title, desc, href='#', chips=(), tag=None):
    chips_html = ''
    if chips:
        chips_html = '<span class="chips">' + ''.join(f'<span class="chip" role="link" tabindex="0" data-href="{h}">{t} {ic("arrow-ur")}</span>' for t, h in chips) + '</span>'
    tag_html = f'<span class="tag-new">{tag}</span>' if tag else ''
    return (f'<a class="mi" href="{href}">{ic(icon)}<span class="mt"><b>{title}</b><span>{desc}</span>{chips_html}</span>{tag_html}</a>')

PRODUCTS = f'''
<div class="mega" id="menu-products" role="menu" aria-label="Products">
  <div class="col mega-in">
    <div class="mcol">
      <div class="mh">Endpoints</div>
      {item('db','Database','Postgres with backups and extensions','/product/database',[('Tables','/docs/getting-started'),('Branching','/product/branching')])}
      {item('lock','Authentication','Users, providers and row level security','/docs/server-side-auth',[('Providers','/docs/server-side-auth'),('MFA','/two-factor')])}
      {item('folder','Storage','Store and serve files of any size','/docs')}
      {item('zap','Edge Functions','Run code globally, close to users','/docs',[('Deploy','/docs'),('Secrets','/docs')])}
      {item('radio','Realtime','Broadcast, presence and live changes','/docs')}
      {item('layers','Vector','Store and search embeddings','/docs')}
    </div>
    <div class="mcol">
      <div class="mh">Modules</div>
      {item('clock','Cron','Schedule recurring jobs in Postgres','/changelog',tag='New')}
      <div class="mh">Surfaces</div>
      {item('sparkles','MCP','Connect your AI agents to Pushbase','/docs')}
      {item('term','CLI','Manage projects from your terminal','/docs')}
      {item('activity','API','REST and GraphQL for every table','/docs/api')}
      {item('code','SDKs','JavaScript, Python, Swift, Flutter','/docs')}
    </div>
    <div class="mcol">
      <div class="mh">Featured</div>
      <a class="feat" href="/product/branching">
        <span class="fr"><span class="tags"><span class="tg-o">{ic('branch')}Branching</span><span class="tg-w">New</span></span>{ic('arrow-ur')}</span>
        <span class="fp">A database for every pull request.</span>
      </a>
      <a class="story" href="/customers">
        <span class="fr"><span class="tag-new">Customer story</span>{ic('arrow-ur')}</span>
        <svg class="mk24"><use href="#logo-mark"/></svg>
        <span class="st">How Kestrel ships <em>40 apps</em> on Pushbase</span>
      </a>
      <a class="mi" href="/customers">{ic('arrow-r')}<span class="mt"><b>Customer stories</b><span>Browse Pushbase success stories</span></span></a>
    </div>
  </div>
</div>'''

RESOURCES = f'''
<div class="mega" id="menu-resources" role="menu" aria-label="Resources">
  <div class="col mega-in mres">
    <div class="mwide">
      <div class="mh">Resources</div>
      <div class="mgrid">
        <div>
          {item('list','Changelog','Latest platform updates','/changelog')}
          {item('msg','Prompts','Real AI prompts you can copy','/blog')}
          {item('activity','API Status','Maintenance, uptime and more','/status')}
          {item('users','Discord','Connect with other developers','/blog')}
          {item('user','Student Program','Free credits for your projects','/pricing')}
          {item('card','Affiliates','Earn by referring developers','/contact-sales')}
        </div>
        <div>
          {item('chart','Benchmarks','Compare latency and throughput','/product/database')}
          {item('docs','Whitepapers','Research and playbooks on Postgres','/blog')}
          {item('check-circle','Customer Stories','See how teams use Pushbase','/customers')}
          {item('rocket','Startups','Credits for your first year','/pricing')}
          {item('megaphone','Ambassadors','Create content with Pushbase','/blog')}
          {item('box','Careers',"Join our team, we're hiring!",'/careers')}
        </div>
      </div>
    </div>
    <div class="mcol">
      <div class="mh">Security</div>
      <a class="sec" href="/enterprise"><span class="appic"><svg><use href="#logo-mark-w"/></svg></span><span>Pushbase is SOC 2 Type II compliant.<br>Read our security overview.</span></a>
      <a class="mi" href="/enterprise">{ic('arrow-r')}<span class="mt"><b>Trust center</b><span>Security, compliance and DPA</span></span></a>
    </div>
  </div>
</div>'''

THM_TOGGLE = '<button class="thm" data-thm aria-label="Switch theme" title="Switch theme"><svg class="i t-l"><use href="#i-sun"/></svg><svg class="i t-d"><use href="#i-moon"/></svg><svg class="i t-s"><use href="#i-monitor"/></svg></button>'
THM_SEG = '<div class="thseg" role="group" aria-label="Theme"><button data-set="light" aria-label="Light theme"><svg class="i"><use href="#i-sun"/></svg></button><button data-set="dark" aria-label="Dark theme"><svg class="i"><use href="#i-moon"/></svg></button><button data-set="system" aria-label="System theme"><svg class="i"><use href="#i-monitor"/></svg></button></div>'
LOGO = open(os.path.join(SRC, 'logo-inline.svg')).read().strip()

def nav(active):
    def a(href, label, key):
        cur = ' aria-current="page"' if key == active else ''
        return f'<a href="{href}"{cur}>{label}</a>'
    return f'''
<div class="navwrap" id="navwrap">
  <nav class="site col">
    <a class="brand" href="/" aria-label="Pushbase home">{LOGO}</a>
    <div class="links">
      <button class="mtrig" data-menu="menu-products" aria-expanded="false" aria-haspopup="true">Products {ic('chev-d')}</button>
      <button class="mtrig" data-menu="menu-resources" aria-expanded="false" aria-haspopup="true">Resources {ic('chev-d')}</button>
      {a('/pricing','Pricing','pricing')}
      {a('/docs','Docs','docs')}
      {a('/blog','Blog','blog')}
      {a('/playground','Playground','playground')}
    </div>
    <div class="right"><a class="gh-stars" href="https://github.com/bysurce/pushbase" target="_blank" rel="noopener" aria-label="Pushbase on GitHub, 48.2K stars"><svg class="i"><use href="#i-github"/></svg>48.2K</a>{THM_TOGGLE}<a class="btn sm muted" href="/sign-up">Sign up</a><button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div>
  </nav>
  {PRODUCTS}
  {RESOURCES}
</div>
<div class="scrim" id="scrim"></div>
<div class="sheet" id="sheet" aria-hidden="true">
  <div class="sheet-b">
    <details open><summary>Products {ic('chev-d')}</summary><div class="sheet-l">
      <a href="/product/database">{ic('db')}<span><b>Database</b><small>Postgres with backups and branching</small></span></a>
      <a href="/docs/server-side-auth">{ic('lock')}<span><b>Authentication</b><small>Users, providers and RLS</small></span></a>
      <a href="/docs">{ic('folder')}<span><b>Storage</b><small>Store and serve files</small></span></a>
      <a href="/docs">{ic('zap')}<span><b>Edge Functions</b><small>Run code close to users</small></span></a>
      <a href="/docs">{ic('radio')}<span><b>Realtime</b><small>Broadcast and presence</small></span></a>
    </div></details>
    <details class="rs"><summary>Resources {ic('chev-r')}</summary><div class="sheet-l">
      <a href="/changelog">{ic('list')}<span><b>Changelog</b><small>New features and fixes</small></span></a>
      <a href="/status">{ic('activity')}<span><b>API Status</b><small>Live and historical uptime</small></span></a>
      <a href="/customers">{ic('users')}<span><b>Customer Stories</b><small>Teams building on Pushbase</small></span></a>
      <a href="/careers">{ic('rocket')}<span><b>Careers</b><small>Join the team</small></span></a>
      <a href="/enterprise">{ic('shield')}<span><b>Trust center</b><small>Security and compliance</small></span></a>
    </div></details>
    <a class="row" href="/pricing">Pricing</a><a class="row" href="/docs">Docs</a><a class="row" href="/blog">Blog</a><a class="row" href="/playground">Playground</a>
    <div class="row thr"><span>Theme</span>{THM_SEG}</div>
  </div>
  <div class="sheet-cta"><a class="btn primary" href="/sign-up">Start your project</a><a class="btn muted" href="/sign-in">Sign in</a></div>
</div></div>'''

FOOTER = '''
<footer class="mark">
  <div class="col">
    <div class="fcols">
      <div><h5>Products</h5><a href="/product/database">Database</a><a href="/docs/server-side-auth">Authentication</a><a href="/docs">Storage</a><a href="/docs">Edge Functions</a><a href="/docs">Realtime</a><a href="/docs">Vector</a><a href="/changelog">Cron</a><a href="/changelog">Queues</a></div>
      <div><h5>Developers</h5><a href="/docs">Documentation</a><a href="/docs/api">API reference</a><a href="/docs/getting-started">Guides</a><a href="/playground">Examples</a><a href="/docs">Integrations</a><a href="/changelog">Changelog</a><a href="/enterprise">Security</a></div>
      <div><h5>Resources</h5><a href="/pricing">Pricing</a><a href="/enterprise">Enterprise</a><a href="/customers">Customers</a><a href="/blog">Blog</a><a href="/contact-sales">Support</a><a href="/status">System status</a><a href="/blog">Brand assets</a></div>
      <div><h5>Company</h5><a href="/careers">About</a><a href="/careers">Careers</a><a href="/blog">Events</a><a href="/contact-sales">Partners</a><a href="/enterprise">Privacy</a><a href="/enterprise">Terms</a><a href="/enterprise">Security</a></div>
    </div>
    <div class="legal"><span>&copy; 2026 Surce Inc.</span><a href="/enterprise">Terms of Service</a><a href="/enterprise">Privacy Policy</a><a href="/contact-sales">Report Abuse</a></div>
    <div class="mfoot">
      <details><summary>Products<svg class="i"><use href="#i-plus"/></svg></summary><div><a href="/product/database">Database</a><a href="/docs/server-side-auth">Authentication</a><a href="/docs">Storage</a><a href="/docs">Edge Functions</a><a href="/docs">Realtime</a><a href="/docs">Vector</a><a href="/changelog">Cron</a><a href="/changelog">Queues</a></div></details>
      <details><summary>Developers<svg class="i"><use href="#i-plus"/></svg></summary><div><a href="/docs">Documentation</a><a href="/docs/api">API reference</a><a href="/docs/getting-started">Guides</a><a href="/playground">Examples</a><a href="/docs">Integrations</a><a href="/changelog">Changelog</a><a href="/enterprise">Security</a></div></details>
      <details><summary>Resources<svg class="i"><use href="#i-plus"/></svg></summary><div><a href="/pricing">Pricing</a><a href="/enterprise">Enterprise</a><a href="/customers">Customers</a><a href="/blog">Blog</a><a href="/contact-sales">Support</a><a href="/status">System status</a><a href="/blog">Brand assets</a></div></details>
      <details><summary>Company<svg class="i"><use href="#i-plus"/></svg></summary><div><a href="/careers">About</a><a href="/careers">Careers</a><a href="/blog">Events</a><a href="/contact-sales">Partners</a><a href="/enterprise">Privacy</a><a href="/enterprise">Terms</a><a href="/enterprise">Security</a></div></details>
      <div class="mf-b"><span>&copy; 2026 Surce Inc.</span><a class="status" href="/status"><i></i>All systems normal</a></div>
    </div>
    <div class="fstat"><a class="status" href="/status"><i></i>All systems normal</a>''' + THM_SEG + '''</div>
  </div>
</footer>'''


def dlink(label, href=None, mono=False):
    cls = 'dl m' if mono else 'dl'
    if href:
        return f'<a class="{cls}" href="{href}">{label}</a>'
    return f'<a class="{cls}" role="link" tabindex="0" data-soon>{label}</a>'

def dgroup(title, items, mono=False):
    return f'<div class="dg">[ {title} ]</div>' + ''.join(dlink(l, h, mono) for l, h in items)

GUIDES_NAV = (dgroup('START', [('Introduction', '/docs'), ('Quickstarts', '/docs/getting-started'), ('Architecture', None), ('Local development', None)]) +
    dgroup('DATABASE', [('Overview', '/product/database'), ('Tables and data', '/docs/api'), ('Row Level Security', '/docs/row-level-security'), ('Functions', None), ('Branching', '/product/branching')]) +
    dgroup('AUTH', [('Overview', None), ('Users', None), ('Social login', None), ('Server-side auth', '/docs/server-side-auth')]) +
    dgroup('MORE', [('Storage', None), ('Realtime', None), ('Edge Functions', None), ('AI &amp; Vectors', None)]))

REF_NAV = (dgroup('JAVASCRIPT', [('Initializing', None), ('Fetch data', '/docs/api'), ('Insert data', None), ('Update data', None), ('Delete data', None), ('Call a function', None)]) +
    dgroup('FILTERS', [(x, None) for x in ['eq', 'neq', 'gt', 'in', 'textSearch']], True) +
    dgroup('AUTH', [(x, None) for x in ['signUp', 'signInWithPassword', 'signInWithOAuth', 'signOut']], True))

DOCS_TOP = f'''
<header class="d-top" id="dtop">
  <div class="d-brand"><a href="/" aria-label="Pushbase home">{LOGO}</a><a class="d-tag" href="/docs">DOCS</a></div>
  <button class="d-search" id="dsearch" aria-label="Search docs">{ic('search')}<span>Search docs…</span><kbd>⌘K</kbd></button>
  <div class="d-act"><button class="d-msearch" data-ksearch aria-label="Search docs">{ic('search')}</button><button class="d-burger" id="dburger" aria-label="Docs menu"><i></i><i></i></button>{THM_TOGGLE}<a class="btn sm d-dash" href="/sign-in">Dashboard</a><a class="btn sm primary" href="/sign-up">Start project</a></div>
</header>
<nav class="d-tabs" aria-label="Docs sections"><a href="/docs" data-t="guides">Guides</a><a href="/docs/api" data-t="ref">Reference</a><a href="/playground" data-t="ex">Examples</a><a role="link" tabindex="0" data-soon data-t="int">Integrations</a><a href="/changelog" data-t="cl">Changelog</a></nav>'''

AUTH_TOPS = {
    'signup': '<span>New to Pushbase?</span><a href="/sign-up"><span class="dsk">Create an account</span><span class="mob">Sign up</span></a>',
    'signin': '<span>Already have an account?</span><a href="/sign-in">Sign in</a>',
    'remember': '<span>Remember your password?</span><a href="/sign-in">Sign in</a>',
    'none': '',
}
AUTH_BRAND = '''
<aside class="au-brand" aria-hidden="true">
  <div class="au-deco"><i class="v" style="left:64px"></i><i class="v" style="left:192px"></i><i class="v" style="left:320px"></i><i class="v" style="left:448px"></i><i class="v" style="left:576px"></i><i class="v" style="left:704px"></i><i class="h" style="top:0px"></i><i class="h" style="top:128px"></i><i class="h" style="top:256px"></i><i class="h" style="top:384px"></i><i class="h" style="top:512px"></i><span class="ring" style="left:424px;top:104px"><svg class="i"><use href="#i-plus"/></svg></span><i class="px" style="left:172px;top:236px;--d:0s"></i><i class="px" style="left:172px;top:264px;--d:0.6s"></i><i class="px" style="left:186px;top:250px;--d:1.2s"></i><i class="px" style="left:200px;top:236px;--d:0.3s"></i><i class="px" style="left:200px;top:264px;--d:0.9s"></i><i class="px" style="left:300px;top:364px;--d:0.4s"></i><i class="px" style="left:300px;top:392px;--d:1s"></i><i class="px" style="left:314px;top:378px;--d:0.2s"></i><i class="px" style="left:328px;top:364px;--d:0.8s"></i><i class="px" style="left:328px;top:392px;--d:1.4s"></i><span class="tag" style="left:88px;top:20px">[ 200 OK ]</span><span class="tag" style="left:88px;top:488px">[ REST ]</span></div>
  <div class="au-k"><i>//</i> PUSHBASE <i>//</i></div>
  <div class="au-mid">
    <h2>The data infrastructure<br>for the <em>new era</em> of software.</h2>
    <div class="au-term"><div class="au-th"><i></i><i></i><i></i><span>terminal</span></div>
      <div class="au-tb" id="auterm"><div><b>$</b><span>npx pushbase init</span></div><div><b class="ok">✔</b><span>Linked project persim-web</span></div><div><b class="ok">✔</b><span>Postgres 17 · us-east-1 · ready in 42s</span></div><div><b class="ok">✔</b><span>Auth, Storage and Realtime enabled</span></div><div class="tgo"><b>→</b><span>pushbase.io/dashboard/project/persim-web</span></div></div>
    </div>
  </div>
  <figure class="au-q"><blockquote>“We moved our whole backend to Pushbase in a weekend. Auth and RLS just worked.”</blockquote><figcaption><span class="bav s2">NC</span><span><b>Nancy Chen</b><small>CTO, Lumen</small></span></figcaption></figure>
  <pre class="ascii" aria-hidden="true"></pre>
</aside>'''
AUTH_FOOT = '<div class="au-f"><span>&copy; 2026 Surce Inc.</span><span><a href="/enterprise">Privacy</a><a href="/enterprise">Terms</a><a href="/status">Status</a></span></div>'

ANNOUNCE = '<div class="announce col"><a href="/product/branching"><span class="dsk">Introducing Pushbase Branching 2.0 and Queues. </span><span class="mob">Branching 2.0 is live </span><b><span class="dsk">Read the announcement </span><span class="mob">Read more </span><span class="arr">&rarr;</span></b></a></div>'

def mincss(c):
    c = re.sub(r'/\*.*?\*/', '', c, flags=re.S)
    c = re.sub(r'\s+', ' ', c)
    c = re.sub(r'\s*([{};,>])\s*', r'\1', c)
    c = c.replace(';}', '}')
    return c.strip()

def ver(path):
    return hashlib.sha1(open(path, 'rb').read()).hexdigest()[:8]

def page(meta, body, v):
    title = meta.get('title', 'Pushbase')
    rel = meta.get('_rel', '')
    desc = meta.get('desc') or DESCS.get(rel, 'Pushbase connects your app to a full Postgres database, auth, storage and edge functions.')
    canon = url_for(rel) if rel else SITE + '/'
    is_post = rel in POSTS
    seo = (f'<link rel="canonical" href="{canon}">\n<meta property="og:url" content="{canon}">\n' +
           ('<meta name="robots" content="noindex, follow">\n' if rel in NOINDEX else '<meta name="robots" content="index, follow, max-image-preview:large">\n') +
           (f'<meta property="article:published_time" content="{POSTS[rel][0]}">\n<meta property="article:author" content="{POSTS[rel][1]}">\n' if is_post else '') +
           jsonld(rel, title, desc))
    chrome = meta.get('chrome', 'site')
    ann = '1' if meta.get('announce', '1') == '1' else '0'
    head = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{seo}<meta property="og:type" content="{'article' if is_post else 'website'}">
<meta property="og:site_name" content="Pushbase">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://pushbase.io/og-3.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="715">
<meta property="og:image:alt" content="Pushbase logo — the data for the new era of software.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="https://pushbase.io/og-3.jpg">
<meta name="theme-color" content="#fafcfe" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#020711" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.ico?v=5" sizes="any">
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=5">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=5">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png?v=5">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/Calamantus-Regular.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/fonts/Calamantus-Medium.woff" as="font" type="font/woff" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&display=swap" rel="stylesheet">
<meta name="color-scheme" content="light dark">
<script>try{{var t=localStorage.getItem("pb-theme");if(t!="light"&&t!="dark")t="system";var d=document.documentElement;d.dataset.pref=t;if(t!="system")d.dataset.theme=t}}catch(e){{document.documentElement.dataset.pref="system"}}</script>
<link rel="stylesheet" href="/site.css?v={v['css']}">
<script src="/chrome.js?v={v['chrome']}"></script>
</head>
<body class="{meta.get('body', '')}{'' if 'announce' in meta else ' mna'}">'''
    if chrome == 'docs':
        tab = meta.get('tab', 'guides')
        mid = f'<script>PB.sprite()</script>\n<div class="docs"><script>PB.docs("{tab}")</script>\n{body}\n</div></div>'
    elif chrome == 'auth':
        mid = f'<script>PB.sprite()</script>\n<div class="au"><script>PB.auth("{meta.get('top', 'none')}")</script>\n{body}\n<script>PB.authb()</script></div>'
    elif chrome == 'bare':
        mid = f'<script>PB.sprite()</script>\n<div class="page bare">\n{body}\n</div>'
    else:
        mid = f'<script>PB.sprite()</script>\n<div class="page">\n<script>PB.top("{meta.get("nav", "")}",{ann})</script>\n{body}\n<script>PB.foot()</script>\n</div>'
    return f'{head}\n{mid}\n<script src="/site.js?v={v["js"]}"></script>\n</body>\n</html>\n'

def wrap_html(h, limit=150):
    out, line, intag, q = [], 0, False, None
    for ch in h:
        if ch == '\n':
            line = 0; out.append(ch); continue
        if intag:
            if q:
                if ch == q: q = None
            elif ch in '"\'':
                q = ch
            elif ch == '>':
                intag = False
            elif ch == ' ' and line > limit:
                out.append('\n'); line = 0; continue
        elif ch == '<':
            intag = True
        out.append(ch); line += 1
    return ''.join(out)

def squash(h):
    return re.sub(r'>\s+<', '><', re.sub(r'\n\s*', ' ', h))

def chrome_js():
    import json
    def J(x):
        if len(x) <= 140: return json.dumps(x)
        return '[' + ',\n'.join(json.dumps(x[i:i + 140]) for i in range(0, len(x), 140)) + '].join("")'
    navs = {k: nav(k) for k in ['', 'pricing', 'docs', 'blog', 'playground']}
    return ('window.PB={' +
        'S:' + J(squash(SPRITE)) + ',A:' + J(ANNOUNCE) + ',N:' + J(squash(nav('__ACTIVE__'))) + ',F:' + J(squash(FOOTER)) + ',' +
        'sprite(){document.write(this.S)},' +
        'top(a,ann){var n=this.N;if(a)n=n.replace(\'href="/\'+a+\'"\',\'href="/\'+a+\'" aria-current="page"\');document.write((ann?this.A:"")+n)},' +
        'foot(){document.write(this.F)},' +
        'TT:' + json.dumps(THM_TOGGLE) + ',AT:' + json.dumps(AUTH_TOPS) + ',AH:' + J(squash(LOGO)) + ',AB:' + J(squash('</div></main>' + AUTH_FOOT + '</div>' + AUTH_BRAND)) + ',' +
        'auth(t){document.write(\'<div class="au-l"><div class="au-mdeco" aria-hidden="true"><i class="v" style="left:64px"></i><i class="v" style="left:192px"></i><i class="v" style="left:320px"></i><i class="h" style="top:128px"></i><i class="h" style="top:256px"></i><span class="tag">[ 200 OK ]</span><i class="px" style="left:172px;top:236px"></i><i class="px" style="left:200px;top:236px"></i><i class="px" style="left:172px;top:264px"></i><i class="px" style="left:200px;top:264px"></i></div><div class="au-h"><a href="/" aria-label="Pushbase home">\'+this.AH+\'</a><div class="au-r"><div class="au-top">\'+this.AT[t]+\'</div>\'+this.TT+\'</div></div><main class="au-m"><div class="au-c">\')},authb(){document.write(this.AB)},' +
        'DT:' + J(squash(DOCS_TOP)) + ',DG:' + J(GUIDES_NAV) + ',DR:' + J(REF_NAV) + ',' +
        'docs(t){var p=location.pathname.replace(/\\.html$/,"").replace(/\\/index$/,"")||"/";' +
        'var d=this.DT.replace(\'data-t="\'+t+\'"\',\'data-t="\'+t+\'" class="on"\');' +
        'var s=(t=="ref"?this.DR:this.DG).replace(\'href="\'+p+\'"\',\'href="\'+p+\'" aria-current="page"\');' +
        'document.write(d+\'<div class="d-body"><aside class="d-nav" id="dnav">\'+s+\'</aside>\')}};\n')


SITE = 'https://pushbase.io'
DESCS = {
 'index.html': 'Pushbase is the Postgres development platform: a full Postgres database, auth, storage, edge functions and realtime, fully managed and production-ready.',
 'pricing.html': 'Start free and scale as you grow. Compare Pushbase Free, Pro, Team and Enterprise plans, usage-based add-ons and pay-as-you-go pricing.',
 'product/database.html': 'Every Pushbase project is a full Postgres database with a table editor, Row Level Security, daily backups, point-in-time recovery and branching.',
 'product/branching.html': 'Pushbase Data Branching gives every pull request a masked copy of production. Copies take seconds at any size, with sensitive data masked by default.',
 'why-pushbase.html': 'Why Pushbase: every change, by a person or an AI agent, runs first on a masked play copy of your real data and only reaches production once approved.',
 'customers.html': 'See how teams from weekend projects to enterprises build and scale on Pushbase, with customer stories, results and the products they use.',
 'enterprise.html': 'Pushbase for Enterprise: SOC 2 Type II, HIPAA, SSO and SAML, data residency, dedicated support and SLAs for mission-critical Postgres.',
 'careers.html': 'Join Pushbase. We are a fully remote team across 30 countries building the backend for the next million apps. See open roles.',
 'changelog.html': 'New features, improvements and fixes shipped to Pushbase, from Branching 2.0 and Queues to Edge Functions and the dashboard.',
 'contact-sales.html': 'Talk to the Pushbase sales team about custom pricing, migrations from Firebase, Heroku or self-hosted Postgres, and enterprise security.',
 'status.html': 'Live and historical uptime for every Pushbase service: API Gateway, Database, Auth, Storage, Realtime, Edge Functions and the dashboard.',
 'playground.html': 'Try Pushbase in your browser. Run SQL against real Postgres, call the instant REST API and test auth and realtime. No sign-up needed.',
 'blog/index.html': 'Product updates, engineering deep dives and customer stories from the Pushbase team.',
 'blog/branching-2-0.html': 'Branching 2.0 gives every pull request its own masked copy of your production database, created in seconds and deleted on merge.',
 'blog/edge-functions-cold-starts.html': 'How the Pushbase team cut Edge Functions cold starts by 60% with snapshotted runtimes, smarter scheduling and a leaner boot path.',
 'blog/queues.html': 'Pushbase Queues are durable message queues built right into Postgres, with visibility timeouts, dead-letter queues and exactly-once delivery.',
 'blog/kestrel-40-apps.html': 'How Kestrel ships 40 apps a year on one platform with Pushbase, using branching, Row Level Security and Edge Functions.',
 'docs/index.html': 'Pushbase documentation: quickstarts, guides and API references for the database, auth, storage, realtime, edge functions and AI.',
 'docs/getting-started.html': 'Learn how to create a Pushbase project, add sample data and query it from a Next.js app using the App Router.',
 'docs/row-level-security.html': 'Secure your data with Postgres Row Level Security in Pushbase: enable RLS, write policies in SQL and test them from any client.',
 'docs/server-side-auth.html': 'Set up server-side auth with Pushbase: cookie-based sessions for SSR frameworks, middleware and protected server components.',
 'docs/api.html': 'Pushbase JavaScript API reference for fetching data: select rows, filter, order and paginate results with the client library.',
 'sign-in.html': 'Sign in to your Pushbase account with GitHub, Google, SSO or email to manage your Postgres projects.',
 'sign-up.html': 'Create a free Pushbase account and start a Postgres project in seconds. No credit card required.',
}
NOINDEX = {'404.html','check-email.html','connect-github.html','email-confirmed.html','forgot-password.html','password-updated.html','reset-link-sent.html','reset-password.html','sso.html','two-factor.html','onboarding/done.html','onboarding/invite.html','onboarding/organization.html','onboarding/project.html'}
POSTS = {
 'blog/branching-2-0.html': ('2026-11-24', 'Nancy Chen'),
 'blog/edge-functions-cold-starts.html': ('2026-11-19', 'Tim Parker'),
 'blog/queues.html': ('2026-11-12', 'Lena Park'),
 'blog/kestrel-40-apps.html': ('2026-10-08', 'Sam Reyes'),
}
SECTIONS = {'blog': 'Blog', 'docs': 'Docs', 'product': 'Product'}

def url_for(rel):
    p = '/' + rel[:-5]
    if p.endswith('/index'): p = p[:-6]
    return SITE + (p if p != '' else '/')

def jsonld(rel, title, desc):
    import json
    url = url_for(rel)
    org = {'@type': 'Organization', '@id': SITE + '/#org', 'name': 'Pushbase', 'url': SITE + '/', 'logo': SITE + '/favicon-192.png'}
    g = []
    if rel == 'index.html':
        g += [org, {'@type': 'WebSite', '@id': SITE + '/#website', 'url': SITE + '/', 'name': 'Pushbase', 'publisher': {'@id': SITE + '/#org'}},
              {'@type': 'SoftwareApplication', 'name': 'Pushbase', 'applicationCategory': 'DeveloperApplication', 'operatingSystem': 'Web', 'url': SITE + '/',
               'description': desc, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}}]
    parts = rel[:-5].split('/')
    if len(parts) > 1 or rel in ('blog/index.html', 'docs/index.html'):
        crumbs = [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'}]
        sec = parts[0]
        if sec in ('blog', 'docs'):
            crumbs.append({'@type': 'ListItem', 'position': 2, 'name': SECTIONS[sec], 'item': SITE + '/' + sec})
        if parts[-1] != 'index':
            crumbs.append({'@type': 'ListItem', 'position': len(crumbs) + 1, 'name': title.split(' | ')[0], 'item': url})
        if len(crumbs) > 1:
            g.append({'@type': 'BreadcrumbList', 'itemListElement': crumbs})
    if rel in POSTS:
        d, a = POSTS[rel]
        g.append({'@type': 'BlogPosting', 'headline': title.split(' | ')[0], 'description': desc, 'datePublished': d, 'dateModified': d,
                  'author': {'@type': 'Person', 'name': a}, 'publisher': {'@id': SITE + '/#org'}, 'image': SITE + '/og-3.jpg',
                  'mainEntityOfPage': url})
        if not any(x.get('@type') == 'Organization' for x in g): g.append(org)
    if rel.startswith('docs/') and rel != 'docs/index.html':
        g.append({'@type': 'TechArticle', 'headline': title.split(' | ')[0], 'description': desc, 'url': url, 'publisher': {'@type': 'Organization', 'name': 'Pushbase', 'url': SITE + '/'}})
    if not g: return ''
    return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': g}, separators=(',', ':')) + '</script>\n'

def write_seo_files():
    import datetime
    today = datetime.date.today().isoformat()
    urls = []
    for p in sorted(glob.glob(os.path.join(SRC, 'pages', '**', '*.html'), recursive=True)):
        rel = os.path.relpath(p, os.path.join(SRC, 'pages')).replace(os.sep, '/')
        if rel in NOINDEX: continue
        pri = '1.0' if rel == 'index.html' else '0.9' if rel in ('pricing.html', 'why-pushbase.html', 'product/database.html', 'product/branching.html') else '0.7' if rel.startswith(('docs/', 'blog/')) else '0.6' if rel in ('sign-in.html', 'sign-up.html') else '0.8'
        lm = POSTS[rel][0] if rel in POSTS else today
        urls.append(f'  <url><loc>{url_for(rel)}</loc><lastmod>{lm}</lastmod><priority>{pri}</priority></url>')
    open(os.path.join(DIST, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(urls) + '\n</urlset>\n')
    open(os.path.join(DIST, 'robots.txt'), 'w').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n')

SPRITE = open(os.path.join(SRC, 'sprite.svg')).read().strip()

def main():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    os.makedirs(DIST)
    open(os.path.join(DIST, 'site.css'), 'w').write(mincss(open(os.path.join(SRC, 'site.css')).read()))
    shutil.copy(os.path.join(SRC, 'site.js'), DIST)
    for f in glob.glob(os.path.join(SRC, 'static', '*')):
        if os.path.isdir(f):
            shutil.copytree(f, os.path.join(DIST, os.path.basename(f)))
        else:
            shutil.copy(f, DIST)
    open(os.path.join(DIST, 'chrome.js'), 'w').write(chrome_js())
    esb = os.environ.get('ESBUILD') or shutil.which('esbuild') or '/opt/npm-tools/node_modules/.bin/esbuild'
    if os.path.exists(esb):
        import subprocess
        for f in ['site.js', 'chrome.js', 'site.css']:
            p = os.path.join(DIST, f)
            extra = ['--target=es2019'] if f.endswith('.js') else []
            subprocess.run([esb, p, '--minify', '--line-limit=160', '--allow-overwrite', '--outfile=' + p, '--log-level=error'] + extra, check=True)
    v = {'css': ver(os.path.join(DIST, 'site.css')), 'js': ver(os.path.join(DIST, 'site.js')), 'chrome': ver(os.path.join(DIST, 'chrome.js'))}
    n = 0
    for p in sorted(glob.glob(os.path.join(SRC, 'pages', '**', '*.html'), recursive=True)):
        raw = open(p).read()
        meta = dict(re.findall(r'<!--(\w+): (.*?)-->', raw))
        body = re.sub(r'<!--\w+: .*?-->\n', '', raw).strip()
        rel = os.path.relpath(p, os.path.join(SRC, 'pages'))
        meta['_rel'] = rel.replace(os.sep, '/')
        out = os.path.join(DIST, rel)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w').write(wrap_html(page(meta, body, v)))
        n += 1
    write_seo_files()
    print(f'built {n} pages; css v{v["css"]} js v{v["js"]}')

if __name__ == '__main__':
    main()
