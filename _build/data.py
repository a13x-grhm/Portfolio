EMAIL = 'hey@alexgraham.lol'
SOCIALS = [('Instagram','#'),('Behance','#'),('LinkedIn','#'),('Pinterest','#')]

def R(l,t,w,h,bg,x=''):
    if x.startswith('border-radius:50%'): x += ';height:auto;aspect-ratio:1'
    return f'<i style="left:{l}%;top:{t}%;width:{w}%;height:{h}%;background:{bg};{x}"></i>'
AR='border-radius:999px 999px 0 0'; CI='border-radius:50%'
def T(txt,l,t,size,col,font='Arial',w=500):
    return f'<b style="left:{l}%;top:{t}%;font:{w} {size}cqw/1 {font};color:{col}">{txt}</b>'
O,B,C,K,S,Y,SA,P='#8a8b6c','#efe9dc','#b8735a','#1b1b1b','#c9d3d6','#e8d9a8','#d9d3c7','#f3eee5'
ART = {
 'ember':   (K, R(22,16,56,42,C,CI)+R(18,62,64,22,B)+T('SALT AND EMBER',23,70,6.4,K)),
 'northform':(S, R(26,40,48,46,B,'border-radius:40% 40% 6px 6px')+R(38,32,24,8,B)),
 'grace':   (O, R(40,14,20,46,B,AR)+R(46,34,8,26,O,AR)+T('GRACE STREET',22,68,7,B)),
 'halcyon': (B, R(18,32,64,68,O,AR)+R(36,70,28,30,K,AR)),
 'winter':  (C, R(14,12,34,76,Y)+R(52,12,34,76,P)),
 'oka':     (O, T('STUDIO<br>OKA',10,16,15,B)+R(56,60,34,26,S)),
 'harvest': ('#8C2F1F', R(20,12,60,45,'#D9A441',CI)+T('HARVEST',14,66,13,'#F3EBDD','Georgia, serif',400)),
 'opendoor':(P, R(20,14,60,72,'#fff')+R(28,22,44,30,O,AR)+R(28,60,30,3,K)),
 'fieldnote':(SA, R(30,22,40,56,C,'border-radius:12% 12% 40% 40%')+R(34,14,32,10,K)),
 'lune':    (B, R(22,18,56,42,O,CI)+R(46,46,8,40,O)),
 'harbor':  (S, R(12,14,76,60,'#fff')+R(18,22,36,30,B)+R(60,22,22,3,K)),
 'pressed': (Y, R(34,16,32,70,C,'border-radius:10% 10% 4px 4px')+R(40,8,20,10,K)),
 'nightswim':(K, R(20,20,60,45,S,CI)+R(20,70,60,2,Y)),
 'commonground':(P, R(16,40,68,44,C,'border-radius:999px 999px 6px 6px')+R(30,26,40,14,Y,AR)),
 'popup':   (B, R(22,22,56,56,Y,CI)+R(40,40,20,20,C,CI)),
 # industry heroes / tiles
 'i-hospitality':(K, R(10,22,80,53,C,CI)+R(30,32,40,27,B,CI)),
 'i-retail':(S, R(26,38,48,46,B,'border-radius:40% 40% 6px 6px')),
 'i-local':(B, R(18,32,64,68,O,AR)+R(36,70,28,30,K,AR)),
 'i-creatives':(C, R(12,12,50,40,K)+R(38,58,50,30,P)),
 'i-church':(Y, R(14,20,20,60,P,AR)+R(40,14,20,66,O,AR)+R(66,20,20,60,P,AR)),
 # wide heroes
 'h-hospitality':(B, R(46,10,40,72,C,CI+';height:auto;aspect-ratio:1')+R(56,24,20,36,P,CI+';height:auto;aspect-ratio:1')),
 'h-retail':(S, R(52,24,26,66,B,'border-radius:40% 40% 8px 8px')+R(58,14,14,12,B)+R(30,58,14,32,K,'border-radius:40% 40% 6px 6px')),
 'h-local':(P, R(50,16,34,84,O,AR)+R(60,52,14,48,K,AR)),
 'h-creatives':(B, R(44,10,26,50,K)+R(62,40,28,46,C)+R(70,52,10,22,Y,CI)),
 'h-church':(Y, R(44,18,12,82,P,AR)+R(60,10,12,90,O,AR)+R(76,18,12,82,P,AR)),
 'split':(K, R(18,16,64,51,Y,CI)+R(0,70,100,30,C)),
 'tile-featured':(Y, R(22,16,56,45,C,CI)+R(36,62,28,18,K)),
 'tile-archive':(S, R(14,14,34,58,O)+R(52,30,34,42,B)),
 'portrait':(SA, R(30,20,40,30,C,CI)+R(14,60,72,40,K,AR)),
 'empty':(P,''),
}

INDUSTRIES = [
 dict(key='hospitality', name='Hospitality / F&amp;B', short='Hospitality', statement='Make them hungry before they sit down',
      lines=['Menus, signage, packaging and a feed that taste like the food.','One look from the street sign to the takeaway bag.','Seasonal drops that give regulars something new to notice.']),
 dict(key='retail', name='Retail and ecommerce', short='Retail', statement='Make the product the hero',
      lines=['Product pages that do the selling.','Packaging people film when they open it.','Campaigns sized for every feed and every inbox.']),
 dict(key='local', name='Local / service based', short='Local', statement='Look like the obvious choice on your block',
      lines=['A brand that looks established on day one.','A site where booking takes one tap.','Signs, cards and vans that all match.']),
 dict(key='creatives', name='Creatives', short='Creatives', statement='Your work, framed properly',
      lines=['Identity for studios, makers, labels and artists.','Launch creative that matches the work it sells.','Portfolios that let the work do the talking.']),
 dict(key='church', name='Church / ministry', short='Church', statement='Welcome people before they walk in',
      lines=['Sermon series artwork, slides and social in one look.','Signage that gets a first-time guest from the lot to a seat.','A website that answers what time, where, and what to expect.']),
]
IND = {i['key']:i for i in INDUSTRIES}

SERVICES = [
 dict(key='seasonal-branding', name='Seasonal branding', time='2–3 weeks', project='winter', copy='A new look for a short window. Built fast, launched on time, packed away cleanly for next year.',
      deliverables=['Seasonal mark','Posters','Cups and bags','Social kit','Signage'], brief='A holiday market needed one look across posters, vendor signs and social, ready before opening weekend.'),
 dict(key='branding', name='Branding / rebranding', time='4–6 weeks', project='halcyon', copy='For businesses that have outgrown their first logo. Keep what people recognize, fix what holds you back.',
      deliverables=['Logo suite','Type system','Colour','Guidelines','Templates'], brief='A studio moving from one room to two locations needed a brand that looked as calm and considered as the classes.'),
 dict(key='web-design', name='Web design', time='3–5 weeks', project='northform', copy='A site that looks like your brand and gets out of the way of the sale.',
      deliverables=['Sitemap','Wireframes','Product pages','Checkout flow','Build handoff'], brief='A ceramics shop wanted product pages that felt like the studio, without slowing anyone down at checkout.'),
 dict(key='print-packaging', name='Print / packaging', time='3–6 weeks', project='ember', copy='Things people hold: menus, labels, boxes, matchbooks. Made to be kept, not binned.',
      deliverables=['Menus','Labels','Packaging','Signage','Print files'], brief='A wood-fired restaurant needed menus, takeaway packaging and signage that felt as warm as the room.'),
 dict(key='marketing', name='Marketing / ad crtv', time='Ongoing', project='oka', copy='Campaign creative in every size you need, in a look that is unmistakably yours.',
      deliverables=['Concept','Social set','Email','Print ads','Monthly retainer'], brief='A furniture maker launching a first collection needed a campaign that worked from a billboard down to a story.'),
]
SV = {s['key']:s for s in SERVICES}
PROCESS = 'Discovery call, two directions, one round of refinement, then final files and a handoff walkthrough.'

PROJECTS = [  # key, name, service, industry, year, art
 ('ember','Salt and Ember','print-packaging','hospitality',2026,'ember'),
 ('northform','North Form Ceramics','web-design','retail',2026,'northform'),
 ('grace','Grace Street Church','branding','church',2026,'grace'),
 ('halcyon','Halcyon Pilates','branding','local',2025,'halcyon'),
 ('winter','Winter Market','seasonal-branding','hospitality',2025,'winter'),
 ('oka','Studio Oka','marketing','creatives',2025,'oka'),
 ('harvest','Harvest Night','seasonal-branding','church',2025,'harvest'),
 ('opendoor','Open Door Ministry','web-design','church',2025,'opendoor'),
 ('fieldnote','Fieldnote Coffee','print-packaging','hospitality',2025,'fieldnote'),
 ('lune','Lune Florals','seasonal-branding','retail',2024,'lune'),
 ('harbor','Harbor Dental','web-design','local',2024,'harbor'),
 ('pressed','Pressed Juice Co','print-packaging','retail',2024,'pressed'),
 ('nightswim','Night Swim Records','marketing','creatives',2024,'nightswim'),
 ('commonground','Common Ground Bakery','branding','hospitality',2024,'commonground'),
 ('popup','Spring Pop-up','seasonal-branding','local',2024,'popup'),
]
PJ = {p[0]:p for p in PROJECTS}
FEATURED = ['ember','northform','halcyon','winter','oka']
# Home hero slideshow. The background and the line stay put; only the graphic inside the frame
# (left 50%, top 22%, 30% wide, 62% tall) changes. Each entry: (graphic, featured project).
HERO_BG = O
HERO_SLIDES = [
 (R(50,22,30,62,B)+R(60,44,14,'auto',C,CI+';aspect-ratio:1'), 'ember'),
 (R(50,22,30,62,P)+R(57,42,16,22,O), 'northform'),
 (R(50,22,30,62,P,'border-radius:999px 999px 4px 4px')+R(57,40,16,34,C,AR), 'halcyon'),
 (R(50,22,30,62,Y)+R(58,34,14,'auto',P,CI+';aspect-ratio:1'), 'winter'),
 (R(50,22,30,62,B,AR)+R(57,52,16,32,K,AR), 'oka'),
]
