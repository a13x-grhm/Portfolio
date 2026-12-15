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
    roles = ['Hospitality / F&amp;B owner','Retailer','Local business owner','Creative','Non-profit leader']
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<script>try{{var d=document.documentElement;d.dataset.pt="d";if(sessionStorage.getItem("ag-pt-go")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){{d.classList.add("pt-enter");}}sessionStorage.removeItem("ag-pt-go")}}catch(e){{}}</script>
<meta name="description" content="{desc}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="stylesheet" href="{p}assets/site.css">
</head>
<body{' data-nopopup="1"' if nopopup else ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="hd">
<button class="hb" id="hb" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
<a href="{p or './'}" aria-label="Alex Graham, home" id="wm"><span class="wb"><span class="ws">Alex Graham</span></span></a>
</header>
<nav class="tn" id="tn" aria-label="Main"><a href="{p}featured/">Featured</a><a href="{p}archive/">Archive</a><a href="{p}about/">About</a><a href="{p}contact/">Contact</a></nav>
<nav class="mn" id="menu" hidden aria-label="Site">
<div class="mg">
<div>
<div class="g"><a href="{p}featured/">Featured</a><div class="d"><span>Five projects, start to finish.</span></div></div>
<div class="g"><a href="{p}archive/">Archive</a><div class="d"><span>Every project, sorted by service or industry.</span></div></div>
<div class="g"><a href="{p}about/">About</a><div class="d"><span>My story and how I work.</span></div></div>
<div class="g"><a href="{p}contact/">Contact</a><div class="d"><span>Start a project, or just say hi.</span></div></div>
</div>
<div class="g"><a href="{p}solutions/">Solutions</a><div class="sub2"><div>{ind_links(p)}</div><div>{svc_links(p)}</div></div></div>
</div>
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
<form id="nf" novalidate style="display:grid;gap:14px"><div class="nls">I'm a<span class="bl dd"><select id="nrole" aria-label="Your role"><option value=""></option>{''.join(f'<option>{r}</option>' for r in roles)}</select></span>and my email is<span class="bl"><input id="nemail" type="email" autocomplete="email" aria-label="Your email"></span>.</div>
<div class="err" id="nerr" role="alert"></div><button class="btn" type="submit">Yes, email me</button></form>
<p class="ok" id="nok" hidden></p>
</div></div>
<div class="lbv" id="lbv" hidden role="dialog" aria-modal="true" aria-label="Image"><div class="lbb" id="lbb"></div><div class="lbi" id="lbi"></div><div class="lbc"><button type="button" id="lbp">Previous</button><button type="button" id="lbn">Next</button><button type="button" id="lbx">Close</button></div></div>
<div class="orb" id="orb" aria-hidden="true"></div>
<script src="{p}assets/site.js"></script>
</body>
</html>
'''

def write(path, s):
    full = os.path.join(OUT, path); os.makedirs(os.path.dirname(full), exist_ok=True); open(full,'w').write(s)

def tile(pk, p, cls=''):
    k,n,s,i,y,a = PJ[pk]
    return f'<a href="{p}solutions/{s}.html">{art(a, cls, n)}<span class="cap">{n}<span class="mu">{SV[s]["name"]} — {y}</span></span></a>'

def lbx(html, label):
    return f'<button type="button" class="lbx" aria-label="View {label} larger">{html}</button>'

def heroart(key, label, href=''):
    bg, inner = ART[key]
    img = f'<span class="t" style="position:absolute;inset:0;aspect-ratio:auto;background:{bg}" role="img" aria-label="{label}">{inner}</span>'
    if href: img = f'<a class="hlk" href="{href}" aria-label="{label}: see the work">{img}</a>'
    return f'<section class="hero" style="background:{bg}">{img}'

def heroslides():
    n_ = len(HERO_SLIDES); sl = []; seg = []
    for i, (cbg, g, pk) in enumerate(HERO_SLIDES):
        k, n, sv, ind, y, _ = PJ[pk]
        sl.append(f'<a class="sl{" on" if i == 0 else ""}" href="solutions/{sv}.html" data-name="{n}" aria-roledescription="slide" aria-label="{i+1} of {n_}: {n}"{"" if i == 0 else " tabindex=\"-1\""}><span class="t" style="position:absolute;inset:0;aspect-ratio:auto;background:{cbg}" role="img" aria-label="{n}">{g}</span></a>')
        seg.append(f'<button type="button" aria-label="Show slide {i+1}: {n}"><b></b></button>')
    first = PJ[HERO_SLIDES[0][2]][1]
    return (f'<section class="hero hs" id="hs" style="background:{HERO_BG}" aria-roledescription="carousel" aria-label="Featured work"><div class="hwrap"><h1 class="hmis"><span>I’m Alex, a graphic</span> <span>designer. Studio-level</span> <span>creative with a</span> <span>strategy behind it.</span></h1><div class="hbox"><div class="hframe">' + ''.join(sl) + '</div>' +
            f'<div class="hbar" id="hbar">{"".join(seg)}</div></div></div>'
            f'<div class="hsc"><span id="hsname">{first}</span><span id="hsn">1 / {n_}</span></div>'
            '<a class="corner" href="featured/">Featured work</a></section>')

# home
home = f'''{heroslides()}
<section class="split"><a class="il" href="about/">{art("split","r45","Studio image")}</a><div class="tx"><div class="lines"><p>People decide in seconds whether you look worth their time.</p><p>One clear look across menu, site, packaging and feed reads as established.</p><p>Clear design sells quietly. You run the business, I make it look the part.</p><a class="u" href="solutions/">See solutions</a></div></div></section>
<section class="grid g2" style="margin-top:2px"><a href="featured/" style="position:relative;display:block">{art("tile-featured","r45","Featured work")}<span style="position:absolute;left:14px;bottom:14px">Featured</span></a><a href="archive/" style="position:relative;display:block">{art("tile-archive","r45","Archive")}<span style="position:absolute;left:14px;bottom:14px">Archive</span></a></section>'''
write('index.html', shell('Alex Graham (CRTV) — Graphic design', 'Graphic design for restaurants, shops, local businesses, non-profits and creatives: branding, web design, print, packaging and campaigns.', '', home))

# solutions landing
p = '../'
cs = [SV['branding']] + [SV[k] for k in ['print-packaging','web-design','seasonal-branding','marketing']]
lead = cs[0]; lp = PJ[lead['project']]
sol = f'''<div class="pt"></div><h1 class="skip">Solutions</h1>
<section class="grid g5">{''.join(f'<a href="{i["key"]}.html">{art("i-"+i["key"],"r23",i["short"])}<span class="cap">{i["name"]}</span></a>' for i in INDUSTRIES)}</section>
<section class="sec"><a href="{lead["key"]}.html" style="display:block">{art(lp[5],"r168",lp[1])}<span class="cap2" style="padding-left:20px;padding-right:20px"><span>{lead["name"]}</span><span class="mu">{lp[1]}</span></span></a>
<div class="grid g2">{''.join(f'<a href="{s["key"]}.html">{art(PJ[s["project"]][5],"r45",PJ[s["project"]][1])}<span class="cap2"><span>{s["name"]}</span><span class="mu">{PJ[s["project"]][1]}</span></span></a>' for s in cs[1:])}</div></section>'''
write('solutions/index.html', shell('Solutions — Alex Graham (CRTV)', 'Design for hospitality, retail, local businesses, creatives and non-profits, and five services shown as case studies.', p, sol))

for ind in INDUSTRIES:
    work = [pr for pr in PROJECTS if pr[3]==ind['key']][:3]
    body = f'''{heroart("h-"+ind["key"], ind["short"]+" campaign image", "../archive/#industry-"+ind["key"])}</section>
<nav class="row m" style="padding-top:16px" aria-label="Industries">{''.join(f'<a href="{i["key"]}.html"' + (' class="on" aria-current="page"' if i is ind else '') + f'>{i["name"]}</a>' for i in INDUSTRIES)}</nav>
<section class="band"><h1 class="disp">{ind["statement"]}</h1><div class="lines">{''.join(f"<p>{l}</p>" for l in ind["lines"])}<a class="u" href="../contact/">Start a project</a></div></section>
<section class="grid g3">{''.join(tile(pr[0], p) for pr in work)}</section>
<p class="m" style="padding-bottom:20px"><a class="u" href="../archive/#industry-{ind["key"]}">View all in archive</a></p>'''
    write(f'solutions/{ind["key"]}.html', shell(f'{ind["short"]} — Alex Graham (CRTV)', f'{ind["statement"]}. Graphic design for {ind["short"].lower()}.', p, body))

for s in SERVICES:
    k,n,sv,i,y,a = PJ[s['project']]
    others = [o for o in SERVICES if o is not s]
    body = f'''<div class="pt"></div>
<nav class="row m" style="padding-bottom:16px" aria-label="Services">{''.join(f'<a href="{o["key"]}.html"' + (' class="on" aria-current="page"' if o is s else '') + f'>{o["name"]}</a>' for o in SERVICES)}</nav>
<section class="pd"><div class="grid">{lbx(art(a,"r45",n), n)}{lbx(art("popup" if a!="popup" else "lune","r45",n+" detail"), n+" detail")}</div>
<div class="panel"><div><h1 class="prod" style="margin:0;font-weight:400">{s["name"]}</h1><div class="mu">{n} · {IND[i]["name"]}</div></div>
<div>{s["time"]}</div><p style="margin:0">{s["copy"]}</p>
<div class="sz">{''.join(f"<div>{d}</div>" for d in s["deliverables"])}</div>
<a class="btn" href="../contact/#service-{s["key"]}">Start a project</a>
<div><details><summary>Brief</summary><p>{s["brief"]}</p></details><details><summary>Process</summary><p>{PROCESS}</p></details><details><summary>Delivered</summary><p>{" · ".join(s["deliverables"])}</p></details></div></div></section>
<section class="sec">{lbx(art(a,"r167",n+" wide"), n+" wide")}</section>
<section class="sec"><p class="m" style="margin:0 0 12px">You may also like</p><div class="grid g4">{''.join(f'<a href="{o["key"]}.html">{art(PJ[o["project"]][5],"",PJ[o["project"]][1])}<span class="cap">{o["name"]}<span class="mu">{PJ[o["project"]][1]}</span></span></a>' for o in others)}</div></section>'''
    write(f'solutions/{s["key"]}.html', shell(f'{s["name"]} — Alex Graham (CRTV)', s['copy'], p, body))

def fcap(pk, idx):
    k,n,s,i,y,a = PJ[pk]
    return f'<div class="lbcap"><a href="../solutions/{s}.html">{n}</a><span>{SV[s]["name"]} — {y}</span></div>'
def fimg(pk, ratio):
    k,n,s,i,y,a = PJ[pk]; return f'<a class="il" href="../solutions/{s}.html">{art(a, ratio, n)}</a>'
f = FEATURED
# Featured runs on one 12-column grid (20px gutters and margins). Every image and caption starts and ends on a
# column line; vertical space is in 48px units. Four spreads, then the archive link.
feat = f'''<div class="pt"></div><h1 class="skip">Featured</h1>
<section class="eg s1"><figure class="im">{fimg(f[0],"r32")}</figure><figure class="cp">{fcap(f[0],1)}</figure></section>
<section class="eg s2"><figure class="a">{fimg(f[1],"r45")}{fcap(f[1],2)}</figure><figure class="b">{fimg(f[2],"r45")}{fcap(f[2],3)}</figure></section>
<section class="eg s3"><figure class="im">{fimg(f[3],"r167")}{fcap(f[3],4)}</figure></section>
<section class="eg s4"><figure class="cp">{fcap(f[4],5)}</figure><figure class="im">{fimg(f[4],"r32")}</figure></section>
<p class="eg ft"><a class="u" href="../archive/">See every project in the archive</a></p>'''
write('featured/index.html', shell('Featured — Alex Graham (CRTV)', 'Five projects, start to finish.', '../', feat))

SVS = {'seasonal-branding':'Seasonal', 'branding':'Branding', 'web-design':'Web', 'print-packaging':'Print', 'marketing':'Marketing'}
INS = {'hospitality':'Food &amp; drink', 'retail':'Retail', 'local':'Local', 'creatives':'Creatives', 'nonprofit':'Non-profit'}
arch = f'''<div class="pt"></div><h1 class="skip">Archive</h1>
<div class="flc" id="fc"><button type="button" id="fbtn" aria-expanded="false" aria-controls="fan">Filters</button><span id="ct" class="skip" aria-live="polite">{len(PROJECTS)} projects</span></div>
<div class="fan" id="fan" hidden><div class="fblur" aria-hidden="true"></div>
<div role="group" aria-label="Filter by service"><button type="button" class="fi" data-ring="0" data-fs="">All services</button>{''.join(f'<button type="button" class="fi" data-ring="0" data-fs="{s["key"]}">{SVS[s["key"]]}</button>' for s in SERVICES)}</div>
<div role="group" aria-label="Filter by industry"><button type="button" class="fi" data-ring="1" data-fi="">All industries</button>{''.join(f'<button type="button" class="fi" data-ring="1" data-fi="{i["key"]}">{INS[i["key"]]}</button>' for i in INDUSTRIES)}</div></div>
<div id="ag" class="grid g4" hidden>{''.join(f'<a href="../solutions/{s}.html" data-s="{s}" data-i="{i}">{art(a,"",n)}<span class="cap">{n}<span class="mu">{SV[s]["name"]} — {y}</span></span></a>' for k,n,s,i,y,a in PROJECTS)}</div>
<div id="wall" class="wall" tabindex="0" role="region" aria-label="Archive wall: drag, scroll or use the arrow keys to move around"><div class="wl" id="wl"></div><div class="wtip" id="wtip" hidden></div></div>
<p class="m" id="empty" hidden>No projects match. <button type="button" class="u" id="clear">Clear filters</button></p>'''
write('archive/index.html', shell('Archive — Alex Graham (CRTV)', 'Every project, sorted by service or industry.', '../', arch))

about = f'''<div class="pt"></div>
<section class="info sty"><a class="il" href="../contact/">{art("portrait","","Portrait of Alex Graham")}</a><div style="display:grid;gap:14px;align-content:start;line-height:1.7"><h1 class="ttl">My story</h1>
<p>I'm a graphic designer working with restaurants, shops, local businesses, non-profits and creatives. I started out designing menus and posters for friends' businesses; now I build brand systems, websites, packaging and campaign creative as a one-person studio.</p>
<p>What I care about: work that looks considered, reads clearly, and holds up in real life — on a sticker, a storefront, or a phone at 2% battery.</p>
<p><a class="u" href="../contact/">Start a project</a></p></div></section>'''
write('about/index.html', shell('About — Alex Graham (CRTV)', 'My story and how I work.', '../', about))

CARDS = ['ember','northform','halcyon','grace','winter','oka','lune','popup','harbor','pressed','nightswim','fieldnote']
cards = ''.join(f'<a class="cc" href="../solutions/{PJ[k][2]}.html" aria-label="{PJ[k][1]}">{art(PJ[k][5],"",PJ[k][1])}</a>' for k in CARDS if k in PJ)
contact = f'''<div class="ct" id="cwrap"><div class="cfl" id="cfl" aria-label="Past work">{cards}</div>
<section class="cfm" id="cfm"><h1 class="ttl">Start a project</h1>
<form class="al" id="cf" novalidate>
<div class="nls">Hi, I'm<span class="bl"><input id="cname" autocomplete="name" aria-label="Your name"></span>and my business is in<span class="bl dd"><select id="cind" aria-label="Your industry"><option value=""></option>{''.join(f"<option>{'Creative' if i['name']=='Creatives' else i['name']}</option>" for i in INDUSTRIES)}<option>Something else</option></select></span>. I'd like help with<span class="bl dd"><select id="csvc" aria-label="What you need help with"><option value=""></option>{''.join(f'<option value="{s["name"]}" data-k="{s["key"]}">{s["name"]}</option>' for s in SERVICES)}<option>A few things</option></select></span>. My email is<span class="bl"><input id="cemail" type="email" autocomplete="email" aria-label="Your email"></span>. Here's the idea:</div>
<span class="bl rl"><textarea id="cmsg" rows="2" aria-label="About your project"></textarea></span>
<div class="err" id="cerr" role="alert"></div>
<button class="btn" type="submit">Send inquiry</button><p class="ok" id="cok" aria-live="polite"></p></form>
<p class="mu" style="margin:0">Or email <a class="u" href="mailto:{EMAIL}" style="text-transform:none;letter-spacing:0">{EMAIL}</a></p></section></div>'''
write('contact/index.html', shell('Contact — Alex Graham (CRTV)', 'Start a project with Alex Graham.', '../', contact))

nf = '''<div class="pt"></div><section class="m" style="display:grid;gap:16px;padding-bottom:40px"><h1 class="ttl">Page not found</h1><p style="margin:0">This page has moved or never existed.</p><p style="margin:0"><a class="u" href="/">Go to the home page</a></p></section>'''
write('404.html', shell('Page not found — Alex Graham (CRTV)', 'Page not found.', '/', nf, nopopup=True))
print('built')
