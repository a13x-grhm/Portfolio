import os
from data import *
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def art(key, cls='', label=''):
    bg, inner = ART[key]
    return f'<span class="t {cls}" style="background:{bg}" role="img" aria-label="{label or "Project image"}">{inner}</span>'

def ind_links(p): return ''.join(f'<a href="{p}solutions/{i["key"]}.html">{i["name"]}</a>' for i in INDUSTRIES)
def svc_links(p): return ''.join(f'<a href="{p}solutions/{s["key"]}.html">{s["name"]}</a>' for s in SERVICES)
def socials(): return ''.join(f'<a href="{u}">{n}</a>' for n,u in SOCIALS)

def shell(title, desc, p, body, nopopup=False):
    roles = ['Hospitality / F&amp;B owner','Retailer','Local business owner','Creative','Church / ministry leader','Fellow designer']
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="stylesheet" href="{p}assets/site.css">
</head>
<body{' data-nopopup="1"' if nopopup else ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="hd">
<button class="hb" id="hb" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
<a href="{p or './'}" aria-label="Alex Graham (CRTV), home"><span class="wb"><span class="ws">Alex Graham<span class="cr">(CRTV)</span></span></span></a>
</header>
<nav class="mn" id="menu" hidden aria-label="Site">
<div class="mg">
<div class="g"><a href="{p}solutions/">Solutions</a><div class="sub2"><div>{ind_links(p)}</div><div>{svc_links(p)}</div></div></div>
<div>
<div class="g"><a href="{p}featured/">Featured</a><div class="d"><span>Five projects, start to finish.</span></div></div>
<div class="g"><a href="{p}archive/">Archive</a><div class="d"><span>Every project, sorted by service or industry.</span></div></div>
<div class="g"><a href="{p}about/">About / contact</a><div class="d"><span>My story, how I work, and how to start a project.</span></div></div>
</div></div>
<div class="mf">{socials()}<button type="button" data-nl>Join the newsletter</button></div>
</nav>
<main id="main">
{body}
</main>
<footer class="fo"><button type="button" data-nl>Join the newsletter</button><div>{socials()}</div></footer>
<div class="nl" id="nl" hidden><div class="nlb" role="dialog" aria-modal="true" aria-labelledby="nlh">
<button class="nlx" type="button" aria-label="Close">&#x2715;</button>
<h2 class="ttl" id="nlh">Can I email you?</h2>
<p style="margin:0">What's happening in creative for your niche, once a month.</p>
<form id="nf" novalidate style="display:grid;gap:14px"><div class="nls">I'm a<span class="dd"><select id="nrole" aria-label="Your role"><option value="">Role</option>{''.join(f'<option>{r}</option>' for r in roles)}</select></span>and my email is<input id="nemail" type="email" autocomplete="email" placeholder="Email" aria-label="Email">.</div>
<div class="err" id="nerr" role="alert"></div><button class="btn" type="submit">Yes, email me</button></form>
<p class="ok" id="nok" hidden></p>
</div></div>
<script src="{p}assets/site.js"></script>
</body>
</html>
'''

def write(path, s):
    full = os.path.join(OUT, path); os.makedirs(os.path.dirname(full), exist_ok=True); open(full,'w').write(s)

def tile(pk, p, cls=''):
    k,n,s,i,y,a = PJ[pk]
    return f'<a href="{p}solutions/{s}.html">{art(a, cls, n)}<span class="cap">{n}<span class="mu">{SV[s]["name"]} — {y}</span></span></a>'

def heroart(key, label):
    bg, inner = ART[key]
    return f'<section class="hero" style="background:{bg}"><span class="t" style="position:absolute;inset:0;aspect-ratio:auto;background:{bg}" role="img" aria-label="{label}">{inner}</span>'

# home
home = f'''{heroart("h-home","Campaign image")}<a class="corner" href="featured/">Featured work</a></section>
<section class="split">{art("split","r45","Studio image")}<div class="tx"><h1 class="disp">Why you need a graphic designer</h1>
<div class="lines"><p>People decide in seconds whether you look worth their time.</p><p>One clear look across menu, site, packaging and feed reads as established.</p><p>Clear design sells quietly. You run the business, I make it look the part.</p><a class="u" href="solutions/">See solutions</a></div></div></section>
<section class="grid g2" style="margin-top:2px"><a href="featured/" style="position:relative;display:block">{art("tile-featured","r45","Featured work")}<span style="position:absolute;left:14px;bottom:14px">Featured</span></a><a href="archive/" style="position:relative;display:block">{art("tile-archive","r45","Archive")}<span style="position:absolute;left:14px;bottom:14px">Archive</span></a></section>'''
write('index.html', shell('Alex Graham (CRTV) — Graphic design', 'Graphic design for restaurants, shops, local businesses, churches and creatives: branding, web design, print, packaging and campaigns.', '', home))

# solutions landing
p = '../'
cs = [SV['branding']] + [SV[k] for k in ['print-packaging','web-design','seasonal-branding','marketing']]
lead = cs[0]; lp = PJ[lead['project']]
sol = f'''<div class="pt"></div><h1 class="skip">Solutions</h1>
<section class="grid g5">{''.join(f'<a href="{i["key"]}.html">{art("i-"+i["key"],"r23",i["short"])}<span class="cap">{i["name"]}</span></a>' for i in INDUSTRIES)}</section>
<section class="sec"><a href="{lead["key"]}.html" style="display:block">{art(lp[5],"r168",lp[1])}<span class="cap2" style="padding-left:20px;padding-right:20px"><span>{lead["name"]}</span><span class="mu">{lp[1]}</span></span></a>
<div class="grid g2">{''.join(f'<a href="{s["key"]}.html">{art(PJ[s["project"]][5],"r45",PJ[s["project"]][1])}<span class="cap2"><span>{s["name"]}</span><span class="mu">{PJ[s["project"]][1]}</span></span></a>' for s in cs[1:])}</div></section>'''
write('solutions/index.html', shell('Solutions — Alex Graham (CRTV)', 'Design for hospitality, retail, local businesses, creatives and churches, and five services shown as case studies.', p, sol))

for ind in INDUSTRIES:
    work = [pr for pr in PROJECTS if pr[3]==ind['key']][:3]
    body = f'''{heroart("h-"+ind["key"], ind["short"]+" campaign image")}</section>
<nav class="row m" style="padding-top:16px" aria-label="Industries">{''.join(f'<a href="{i["key"]}.html"' + (' class="on" aria-current="page"' if i is ind else '') + f'>{i["name"]}</a>' for i in INDUSTRIES)}</nav>
<section class="band"><h1 class="disp">{ind["statement"]}</h1><div class="lines">{''.join(f"<p>{l}</p>" for l in ind["lines"])}<a class="u" href="../about/#contact">Start a project</a></div></section>
<section class="grid g3">{''.join(tile(pr[0], p) for pr in work)}</section>
<p class="m" style="padding-bottom:20px"><a class="u" href="../archive/#industry-{ind["key"]}">View all in archive</a></p>'''
    write(f'solutions/{ind["key"]}.html', shell(f'{ind["short"]} — Alex Graham (CRTV)', f'{ind["statement"]}. Graphic design for {ind["short"].lower()}.', p, body))

for s in SERVICES:
    k,n,sv,i,y,a = PJ[s['project']]
    others = [o for o in SERVICES if o is not s]
    body = f'''<div class="pt"></div>
<nav class="row m" style="padding-bottom:16px" aria-label="Services">{''.join(f'<a href="{o["key"]}.html"' + (' class="on" aria-current="page"' if o is s else '') + f'>{o["name"]}</a>' for o in SERVICES)}</nav>
<section class="pd"><div class="grid">{art(a,"r45",n)}{art("popup" if a!="popup" else "lune","r45",n+" detail")}</div>
<div class="panel"><div><h1 class="prod" style="margin:0;font-weight:400">{s["name"]}</h1><div class="mu">{n} · {IND[i]["name"]}</div></div>
<div>{s["time"]}</div><p style="margin:0">{s["copy"]}</p>
<div class="sz">{''.join(f"<div>{d}</div>" for d in s["deliverables"])}</div>
<a class="btn" href="../about/#service-{s["key"]}">Start a project</a>
<div><details><summary>Brief</summary><p>{s["brief"]}</p></details><details><summary>Process</summary><p>{PROCESS}</p></details><details><summary>Delivered</summary><p>{" · ".join(s["deliverables"])}</p></details></div></div></section>
<section class="sec">{art(a,"r167",n+" wide")}</section>
<section class="sec"><p class="m" style="margin:0 0 12px">You may also like</p><div class="grid g4">{''.join(f'<a href="{o["key"]}.html">{art(PJ[o["project"]][5],"",PJ[o["project"]][1])}<span class="cap">{o["name"]}<span class="mu">{PJ[o["project"]][1]}</span></span></a>' for o in others)}</div></section>'''
    write(f'solutions/{s["key"]}.html', shell(f'{s["name"]} — Alex Graham (CRTV)', s['copy'], p, body))

def fcap(pk):
    k,n,s,i,y,a = PJ[pk]; return f'<div class="lbcap"><a href="../solutions/{s}.html">{n}</a><span class="mu" style="display:block">{IND[i]["name"]}</span><span class="mu" style="display:block">{SV[s]["name"]} — {y}</span></div>'
f = FEATURED
feat = f'''<div class="pt"></div><h1 class="skip">Featured</h1>
<section class="lb1"><div>{art(PJ[f[0]][5],"r43",PJ[f[0]][1])}</div><div class="fc">{fcap(f[0])}</div></section>
<section class="lb2"><div>{art(PJ[f[1]][5],"r45",PJ[f[1]][1])}{fcap(f[1])}</div><div>{art(PJ[f[2]][5],"r45",PJ[f[2]][1])}{fcap(f[2])}</div></section>
<section class="m" style="padding-top:40px">{art(PJ[f[3]][5],"r167",PJ[f[3]][1])}{fcap(f[3])}</section>
<section class="lb1 rev"><div class="fc">{fcap(f[4])}</div><div>{art(PJ[f[4]][5],"r32",PJ[f[4]][1])}</div></section>
<p class="m" style="padding-top:36px"><a class="u" href="../archive/">See every project in the archive</a></p>'''
write('featured/index.html', shell('Featured — Alex Graham (CRTV)', 'Five projects, start to finish.', '../', feat))

arch = f'''<div class="pt"></div><h1 class="skip">Archive</h1>
<div class="fl" role="group" aria-label="Filter by service"><button type="button" data-fs="">All</button>{''.join(f'<button type="button" data-fs="{s["key"]}">{s["name"]}</button>' for s in SERVICES)}</div>
<div class="fl" role="group" aria-label="Filter by industry"><button type="button" data-fi="">All</button>{''.join(f'<button type="button" data-fi="{i["key"]}">{i["name"]}</button>' for i in INDUSTRIES)}</div>
<div class="ctl"><span id="ct" aria-live="polite">{len(PROJECTS)} projects</span><div class="vw"><span class="mu">View</span><button type="button" data-v="1">1</button><button type="button" data-v="2">2</button><button type="button" data-v="4">4</button><button type="button" data-v="6">6</button></div></div>
<div id="ag" class="grid g4">{''.join(f'<a href="../solutions/{s}.html" data-s="{s}" data-i="{i}">{art(a,"",n)}<span class="cap">{n}<span class="mu">{SV[s]["name"]} — {y}</span></span></a>' for k,n,s,i,y,a in PROJECTS)}</div>
<p class="m" id="empty" hidden>No projects match. <button type="button" class="u" id="clear">Clear filters</button></p>'''
write('archive/index.html', shell('Archive — Alex Graham (CRTV)', 'Every project, sorted by service or industry.', '../', arch))

about = f'''<div class="pt"></div>
<section class="info">{art("portrait","","Portrait of Alex Graham")}<div style="display:grid;gap:14px;align-content:start;line-height:1.7"><h1 class="ttl">My story</h1>
<p>I'm a graphic designer working with restaurants, shops, local businesses, churches and other creatives — the places people walk past, scroll past, or remember.</p>
<p>I started out designing menus and posters for friends' businesses and kept going. Now I build brand systems, websites, packaging and campaign creative as a one-person studio with a small network of printers and developers.</p>
<p>What I care about: work that looks considered, reads clearly, and holds up in real life — on a sticker, a storefront, or a phone at 2% battery.</p></div></section>
<section class="info" id="contact" style="border-top:1px solid var(--hair);padding-top:32px"><div style="display:grid;gap:16px;align-content:start;line-height:1.6"><h2 class="ttl">Contact</h2><div><span class="mu">Email</span><br><a class="u" href="mailto:{EMAIL}" style="text-transform:none;letter-spacing:0">{EMAIL}</a></div></div>
<form class="f" id="cf" novalidate>
<input id="cname" autocomplete="name" placeholder="Name" aria-label="Name"><div class="err" id="e1" role="alert"></div>
<input id="cemail" type="email" autocomplete="email" placeholder="Email" aria-label="Email"><div class="err" id="e2" role="alert"></div>
<span class="dd"><select id="cind" aria-label="Industry"><option value="">Industry</option>{''.join(f"<option>{i['name']}</option>" for i in INDUSTRIES)}</select></span>
<div class="ch" id="svc" role="group" aria-label="Services">{''.join(f'<button type="button" data-k="{s["key"]}" aria-pressed="false">{s["name"]}</button>' for s in SERVICES)}</div>
<textarea id="cmsg" rows="4" placeholder="Tell me about your project" aria-label="Message"></textarea><div class="err" id="e3" role="alert"></div>
<button class="btn" type="submit">Send inquiry</button><p class="ok" id="cok" aria-live="polite"></p></form></section>'''
write('about/index.html', shell('About / contact — Alex Graham (CRTV)', 'My story, how I work, and how to start a project.', '../', about))

nf = '''<div class="pt"></div><section class="m" style="display:grid;gap:16px;padding-bottom:40px"><h1 class="ttl">Page not found</h1><p style="margin:0">This page has moved or never existed.</p><p style="margin:0"><a class="u" href="/">Go to the home page</a></p></section>'''
write('404.html', shell('Page not found — Alex Graham (CRTV)', 'Page not found.', '/', nf, nopopup=True))
print('built')
