/* Alex Graham (CRTV) — site behaviour. Edit the settings below. */
{
const SETTINGS = {
  email: 'hey@alexgraham.lol',
  // Paste a form endpoint (for example from Formspree or your email service) to collect
  // sign-ups and inquiries directly. Left empty, both forms open the visitor's email app instead.
  newsletterEndpoint: '',
  contactEndpoint: '',
  popupDelayMs: 12000
};
const $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const store = { get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e) {} } };

/* wordmark: transforms don't change layout, so size the wrapper to half the text */
const fit = () => $$('.wb').forEach(b => { b.style.width = b.firstElementChild.offsetWidth * .5 + 'px'; });
fit(); if (document.fonts) document.fonts.ready.then(fit);
const ro = new ResizeObserver(fit); ro.observe(document.documentElement);

/* menu */
const hb = $('#hb'), menu = $('#menu');
const setMenu = open => { menu.hidden = !open; hb.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; document.documentElement.classList.toggle('menu-open', open); if (open) menu.querySelector('a')?.focus(); };
hb.addEventListener('click', () => setMenu(menu.hidden));
// Pinned controls (hamburger, top links): read the colour underneath and pick ink or white.
const tn = $('#tn');
const toneOf = el => {
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (const u of document.elementsFromPoint(x, y)) {
    if (u === el || el.contains(u)) continue;
    if (u.tagName === 'IMG' || u.tagName === 'VIDEO' || u.tagName === 'CANVAS') return 'blend';
    const m = getComputedStyle(u).backgroundColor.match(/[\d.]+/g);
    if (!m || (m[3] !== undefined && +m[3] < .5)) continue;
    const [R, G, B] = m.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    return (.2126 * R + .7152 * G + .0722 * B) < .18 ? 'light' : 'dark';
  }
  return 'dark';
};
const wmEl = $('#wm');
const tone = () => { hb.dataset.tone = toneOf(hb); if (tn) tn.dataset.tone = toneOf(tn); if (wmEl) wmEl.dataset.tone = toneOf(wmEl); const fc = $('#fc'); if (fc) fc.dataset.tone = toneOf(fc); };
let toneQ = false;
const toneQueue = () => { if (toneQ) return; toneQ = true; requestAnimationFrame(() => { toneQ = false; tone(); }); };
addEventListener('scroll', toneQueue, { passive: true }); addEventListener('resize', toneQueue); addEventListener('load', toneQueue);
hb.addEventListener('click', toneQueue); tone();
/* Keep the 1px hairlines crisp at any display scaling: put them on whole device pixels. */
const snapLines = () => { const d = window.devicePixelRatio || 1, r = v => Math.round(v * d) / d + 'px', st = document.documentElement.style; st.setProperty('--hbt', r(12)); st.setProperty('--hb1', r(14)); st.setProperty('--hb2', r(25)); st.setProperty('--hl', Math.max(1, Math.round(d)) / d + 'px');
  const hb_ = $('#hbar'); if (hb_) { hb_.style.marginTop = ''; const y = hb_.getBoundingClientRect().top, fy = Math.round(y * d) / d; hb_.style.marginTop = 'calc(23px + ' + (fy - y) + 'px)'; } };
snapLines(); addEventListener('resize', snapLines);

// Mark the top link for the current page.
if (tn) for (const a of tn.querySelectorAll('a')) { const path = new URL(a.href, location.href).pathname; if (location.pathname.startsWith(path)) a.setAttribute('aria-current', 'page'); }
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

/* dropdowns: width follows the chosen word; grey until chosen */
const msr = document.createElement('span'); msr.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:16px Arial,Helvetica,sans-serif;text-transform:uppercase;letter-spacing:.02em'; document.body.appendChild(msr);
const sizeSel = s => { msr.style.fontSize = getComputedStyle(s).fontSize; msr.textContent = s.options[s.selectedIndex].text; s.style.width = (msr.offsetWidth + 22) + 'px'; s.classList.toggle('ph', s.value === ''); };
$$('.dd select').forEach(s => { sizeSel(s); s.addEventListener('change', () => sizeSel(s)); });
if (document.fonts) document.fonts.ready.then(() => $$('.dd select').forEach(sizeSel));

const okEmail = v => /^\S+@\S+\.\S+$/.test(v.trim());
const mailto = (subject, body) => { location.href = `mailto:${SETTINGS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; };
const post = (url, data) => fetch(url, {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(data)}).then(r => { if (!r.ok) throw new Error(r.status); });

/* newsletter popup */
const nl = $('#nl'), nf = $('#nf'), nerr = $('#nerr'), nok = $('#nok');
let lastFocus = null;
const openNl = () => { lastFocus = document.activeElement; setMenu(false); nl.hidden = false; store.set('ag-nl-seen', '1'); nf.hidden = false; nok.hidden = true; nerr.textContent = ''; sizeSel($('#nrole')); $('#nl .nlx').focus(); };
const closeNl = () => { nl.hidden = true; lastFocus?.focus?.(); };
$$('[data-nl]').forEach(b => b.addEventListener('click', openNl));
$('#nl .nlx').addEventListener('click', closeNl);
nl.addEventListener('click', e => { if (e.target === nl) closeNl(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!nl.hidden) closeNl(); else if (!menu.hidden) { setMenu(false); hb.focus(); } });
['#nrole','#nemail'].forEach(s => { const el = $(s); el.addEventListener('input', () => { nerr.textContent = ''; el.closest('.bl')?.classList.remove('miss'); }); el.addEventListener('change', () => el.closest('.bl')?.classList.remove('miss')); });
const fitBlank = i => { msr.style.fontSize = getComputedStyle(i).fontSize; msr.textContent = i.value; i.style.width = (msr.offsetWidth + 10) + 'px'; };
$$('.nls .bl input').forEach(i => { fitBlank(i); i.addEventListener('input', () => fitBlank(i)); });
nf.addEventListener('submit', async e => { e.preventDefault();
  const role = $('#nrole').value, email = $('#nemail').value; const p = [];
  if (!role) p.push('Pick your role'); if (!okEmail(email)) p.push('enter a valid email');
  $('#nrole').closest('.bl').classList.toggle('miss', !role); $('#nemail').closest('.bl').classList.toggle('miss', !okEmail(email));
  if (p.length) { nerr.textContent = p.join(' and ') + '.'; return; }
  if (SETTINGS.newsletterEndpoint) { try { await post(SETTINGS.newsletterEndpoint, {email, role}); nf.hidden = true; nok.textContent = 'Thank you. See you next month.'; nok.hidden = false; } catch(err) { nerr.textContent = 'That didn’t go through. Try again in a minute.'; } }
  else { mailto('Newsletter', `Please add me to the monthly email.\n\nI'm a ${role}.\nMy email is ${email}.`); nf.hidden = true; nok.textContent = 'Your email app should open with this ready to send.'; nok.hidden = false; }
});
// The sign-up pops up by itself only on Solutions pages, once someone has spent 5 seconds there with the
// tab in view. Anywhere else it opens only from the Join the newsletter buttons.
if (!store.get('ag-nl-seen') && !document.body.dataset.nopopup && /\/solutions\//.test(location.pathname)) {
  let spent = 0, last = performance.now();
  const tick = setInterval(() => { const now = performance.now();
    if (document.visibilityState === 'visible') spent += now - last; last = now;
    if (spent >= 5000 && menu.hidden) { clearInterval(tick); if (!store.get('ag-nl-seen')) openNl(); } }, 250);
}

/* archive filters */
const ag = $('#ag');
if (ag) {
  const st = {s:'', i:'', v: 0};
  const wall = $('#wall'), fan = $('#fan'), fbtn = $('#fbtn');
  const tiles = $$('[data-s]', ag), ct = $('#ct');
  const SNAME = Object.fromEntries($$('[data-fs]', fan).map(b => [b.dataset.fs, b.textContent]));
  const INAME = Object.fromEntries($$('[data-fi]', fan).map(b => [b.dataset.fi, b.textContent]));
  const draw = () => {
    let n = 0; tiles.forEach(t => { const on = (!st.s || t.dataset.s === st.s) && (!st.i || t.dataset.i === st.i); t.hidden = !on; if (on) n++; });
    ct.textContent = n + (n === 1 ? ' project' : ' projects'); $('#empty').hidden = n > 0;
    ag.className = 'grid ' + (matchMedia('(max-width:640px)').matches ? 'g2' : 'g4');
    ag.hidden = st.v === 0; wall.hidden = st.v !== 0; document.body.classList.toggle('walling', st.v === 0);
    const picked = [st.s && SNAME[st.s], st.i && INAME[st.i]].filter(Boolean);
    fbtn.innerHTML = 'Filters' + (picked.length ? ' · ' + picked.join(', ') : ''); fbtn.classList.toggle('on', picked.length > 0);
    if (st.v === 0) { Wall.show(); Wall.filter(t => (!st.s || t.dataset.s === st.s) && (!st.i || t.dataset.i === st.i)); }
    $$('[data-fs]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fs === st.s));
    $$('[data-fi]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fi === st.i));
    if (typeof toneQueue === 'function') toneQueue();
    if (fanOpen()) setTimeout(labelTone, 320);
  };

  /* The filter fan: options fly out from the Filters link at the top right along two quarter-circle arcs
     (services inside, industries outside), over a blur that fades out from the corner. */
  const fanOpen = () => !fan.hidden;
  const labelTone = () => $$('.fi', fan).forEach(el => { el.dataset.tone = toneOf(el); });
  const layoutFan = () => {
    const r = fbtn.getBoundingClientRect(), ox = r.right, oy = r.bottom + 6, phone = innerWidth <= 640;
    const R = phone ? [132, 236] : [170, 310], to = 84 * Math.PI / 180;               // radii; the arc runs from 0° to 84°
    const rings = [$$('[data-ring="0"]', fan), $$('[data-ring="1"]', fan)];
    rings.forEach((items, ri) => items.forEach((el, k) => {                          // equal steps down the arc, so labels never crowd
      const yy = R[ri] * Math.sin(to) * k / (items.length - 1), xx = Math.sqrt(R[ri] * R[ri] - yy * yy);
      el.style.setProperty('--ox', ox + 'px'); el.style.setProperty('--oy', oy + 'px');
      el.style.setProperty('--x', -xx + 'px'); el.style.setProperty('--y', yy - 12 + 'px');
      el.style.setProperty('--d', (ri * 0.06 + k * 0.035) + 's'); }));
  };
  const openFan = () => { layoutFan(); $$('.fi', fan).forEach(el => { el.dataset.tone = 'dark'; }); fan.hidden = false; fbtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => fan.classList.add('open'))); setTimeout(labelTone, 700); };
  const closeFan = (refocus) => { if (!fanOpen()) return; fan.classList.remove('open'); fbtn.setAttribute('aria-expanded', 'false');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches; setTimeout(() => { if (!fan.classList.contains('open')) fan.hidden = true; if (typeof toneQueue === 'function') toneQueue(); }, still ? 0 : 450);
    if (refocus) fbtn.focus(); };
  fbtn.addEventListener('click', () => fanOpen() ? closeFan() : openFan());
  document.addEventListener('pointerdown', e => { if (fanOpen() && !e.target.closest('.fi,#fbtn')) closeFan(); }, true);   // a press anywhere else closes it
  addEventListener('keydown', e => { if (e.key === 'Escape' && fanOpen()) closeFan(true); });
  addEventListener('resize', () => { if (fanOpen()) { layoutFan(); setTimeout(labelTone, 50); } });

  /* The wall: one block of every project, repeated in every direction, so it never ends.
     Drag (mouse or finger), scroll or use the arrow keys to move. Hover shows the name; a click opens the case study.
     On touch, the first tap shows the name and a second tap opens it. */
  const Wall = (() => {
    const wl = $('#wl'), tip = $('#wtip'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const src = tiles.map(a => ({href:a.href, s:a.dataset.s, i:a.dataset.i, art:a.querySelector('.t')?.outerHTML || '',
      name:a.querySelector('.cap')?.firstChild?.textContent.trim() || '', meta:a.querySelector('.cap .mu')?.textContent.trim() || ''}));
    let x = 0, y = 0, TW = 0, TH = 0, built = false, match = () => true, armed = null;
    const place = () => { const tx = ((x % TW) + TW) % TW - TW, ty = ((y % TH) + TH) % TH - TH; wl.style.transform = `translate3d(${tx}px,${ty}px,0)`; tip.classList.remove('on'); tip.dataset.k = ''; toneQueue(); };
    const build = () => {
      const phone = matchMedia('(max-width:640px)').matches, w = phone ? 150 : 220, h = Math.round(w * 1.25), gx = phone ? 18 : 28, gy = phone ? 40 : 48;
      const n = src.length, c = Math.max(3, Math.ceil(Math.sqrt(n * 1.5))), r = Math.ceil(n / c);
      TW = c * (w + gx); TH = r * (h + gy);
      const kx = Math.ceil(wall.clientWidth / TW) + 2, ky = Math.ceil(wall.clientHeight / TH) + 2;
      let html = '';
      for (let cy = 0; cy < ky; cy++) for (let cx = 0; cx < kx; cx++) {
        const home = cx === 1 && cy === 1;
        src.forEach((p, k) => { const col = k % c, row = Math.floor(k / c), off = col % 2 ? (h + gy) / 2 : 0;
          html += `<a class="wi" href="${p.href}" data-k="${k}" data-s="${p.s}" data-i="${p.i}" style="left:${cx * TW + col * (w + gx)}px;top:${cy * TH + row * (h + gy) + off}px;width:${w}px;height:${h}px" aria-label="${p.name}, ${p.meta}"${home ? '' : ' tabindex="-1" aria-hidden="true"'} draggable="false">${p.art}</a>`; });
      }
      wl.innerHTML = html; built = true; apply(); place();
    };
    const apply = () => $$('.wi', wl).forEach(el => el.classList.toggle('dim', !match(el)));
    const chars = (txt, from) => [...txt].map((c, j) => `<i style="--n:${from + j}">${c.replace(/[&<]/g, m => m === '&' ? '&amp;' : '&lt;')}</i>`).join('');
    const showTip = el => { const p = src[+el.dataset.k], b = wall.getBoundingClientRect(), yr = (p.meta.match(/\d{4}/) || [''])[0];
      const r = el.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, cx = r.left + r.width / 2, cy = r.top + r.height / 2, g = matchMedia('(hover: hover)').matches ? 1.06 : 1;
      tip.style.left = (cx - w * g / 2 - b.left) + 'px'; tip.style.top = (cy + h * g / 2 - b.top + 8) + 'px'; tip.style.width = w * g + 'px';
      if (tip.dataset.k !== el.dataset.k) { tip.classList.remove('on'); tip.innerHTML = `<span>${chars(p.name, 0)}</span><span>${chars(yr, p.name.length)}</span>`; tip.dataset.k = el.dataset.k; void tip.offsetWidth; }
      tip.hidden = false; tip.classList.add('on'); window.agCard = el; };
    const hideTip = () => { tip.classList.remove('on'); tip.dataset.k = ''; armed = null; window.agCard = null; };
    // dragging, with a little glide after letting go
    let down = null, moved = 0, vx = 0, vy = 0, lt = 0, glide = 0;
    wall.addEventListener('pointerdown', e => { if (e.button) return; cancelAnimationFrame(glide); down = {x:e.clientX, y:e.clientY, a:e.target.closest('.wi'), type:e.pointerType}; moved = 0; vx = vy = 0; lt = performance.now(); wall.setPointerCapture(e.pointerId); });
    wall.addEventListener('pointermove', e => {
      if (!down) { if (e.pointerType === 'mouse') { const el = e.target.closest('.wi'); el ? showTip(el) : hideTip(); } return; }
      const dx = e.clientX - down.x, dy = e.clientY - down.y, now = performance.now(), dt = Math.max(1, now - lt);
      moved += Math.abs(dx) + Math.abs(dy); if (moved > 6) { wall.classList.add('drag'); armed = null; }
      x += dx; y += dy; vx = dx / dt; vy = dy / dt; lt = now; down.x = e.clientX; down.y = e.clientY; place(); });
    const up = e => { if (!down) return; const d = down; down = null; wall.classList.remove('drag');
      if (moved <= 6 && d.a) {
        const nav = () => (window.agGo ? window.agGo(d.a) : (location.href = d.a.href));
        if (d.type === 'mouse') { nav(); return; }
        if (armed === d.a) { nav(); return; }
        showTip(d.a); armed = d.a; return; }
      if (moved <= 6) { hideTip(); return; }
      if (still || performance.now() - lt > 80) return;
      const go = () => { vx *= .94; vy *= .94; x += vx * 16; y += vy * 16; place(); if (Math.abs(vx) + Math.abs(vy) > .02) glide = requestAnimationFrame(go); };
      glide = requestAnimationFrame(go); };
    wall.addEventListener('pointerup', up); wall.addEventListener('pointercancel', () => { down = null; wall.classList.remove('drag'); });
    wall.addEventListener('pointerleave', e => { if (!down && e.pointerType === 'mouse') hideTip(); });
    wall.addEventListener('click', e => { if (e.detail !== 0) e.preventDefault(); });   // keyboard Enter still follows the link
    wall.addEventListener('dragstart', e => e.preventDefault());
    wall.addEventListener('wheel', e => { e.preventDefault(); cancelAnimationFrame(glide); x -= e.deltaX; y -= e.deltaY; place(); }, {passive:false});
    wall.addEventListener('keydown', e => { const k = {ArrowLeft:[160,0], ArrowRight:[-160,0], ArrowUp:[0,160], ArrowDown:[0,-160]}[e.key]; if (!k || e.target !== wall) return; e.preventDefault(); x += k[0]; y += k[1]; place(); });
    wall.addEventListener('focusin', e => { const el = e.target.closest('.wi'); if (!el || !el.matches(':focus-visible')) return; const r = el.getBoundingClientRect(), b = wall.getBoundingClientRect();   // keep a focused project in view
      if (r.left < b.left || r.right > b.right) x += (b.left + b.width / 2) - (r.left + r.width / 2);
      if (r.top < b.top || r.bottom > b.bottom) y += (b.top + b.height / 2) - (r.top + r.height / 2); place(); showTip(el); });
    let rt; addEventListener('resize', () => { if (!built || wall.hidden) return; clearTimeout(rt); rt = setTimeout(build, 150); });
    return { show: () => { if (!built) { x = 24; y = 24; build(); } }, filter: f => { match = f; if (built) apply(); } };
  })();
  const fromHash = () => { const h = location.hash.slice(1); if (h.startsWith('industry-')) { st.i = h.slice(9); st.s = ''; } else if (h.startsWith('service-')) { st.s = h.slice(8); st.i = ''; } draw(); };
  $$('[data-fs]').forEach(b => b.addEventListener('click', () => { st.s = b.dataset.fs; draw(); }));
  $$('[data-fi]').forEach(b => b.addEventListener('click', () => { st.i = b.dataset.fi; draw(); }));
  $('#clear').addEventListener('click', () => { st.s = st.i = ''; draw(); });
  addEventListener('hashchange', fromHash); fromHash();
}

/* contact form: an ad lib sentence, same as the newsletter */
const cf = $('#cf');
if (cf) {
  const lh = t => parseFloat(getComputedStyle(t).lineHeight) || 40;
  const grow = t => { t.style.height = 'auto'; const l = lh(t); t.style.height = Math.max(2, Math.ceil((t.scrollHeight - 1) / l)) * l + 'px'; };
  const ins = ['#cname','#cemail'].map(s => $(s)), msg = $('#cmsg'), cerr = $('#cerr'), svc = $('#csvc');
  const clear = el => { cerr.textContent = ''; el.closest('.bl')?.classList.remove('miss'); };
  ins.forEach(i => i.addEventListener('input', () => clear(i)));
  ['#cind','#csvc'].forEach(s => $(s).addEventListener('change', () => clear($(s))));
  msg.addEventListener('input', () => { grow(msg); clear(msg); }); grow(msg);
  if (document.fonts) document.fonts.ready.then(() => { ins.forEach(fitBlank); grow(msg); });
  addEventListener('resize', () => grow(msg));
  const pre = location.hash.startsWith('#service-') && [...svc.options].findIndex(o => o.dataset.k === location.hash.slice(9));
  if (pre > 0) { svc.selectedIndex = pre; sizeSel(svc); }
  cf.addEventListener('submit', async e => { e.preventDefault();
    const name = ins[0].value.trim(), email = ins[1].value.trim(), m = msg.value.trim(), ind = $('#cind').value, s = svc.value;
    ins[0].closest('.bl').classList.toggle('miss', !name); ins[1].closest('.bl').classList.toggle('miss', !okEmail(email)); msg.closest('.bl').classList.toggle('miss', !m);
    const miss = [!name && 'your name', !okEmail(email) && 'a valid email', !m && 'a little about the project'].filter(Boolean);
    if (miss.length) { cerr.textContent = 'Fill in ' + miss.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'; return; }
    const data = {name, email, industry: ind, services: s ? [s] : [], message: m};
    if (SETTINGS.contactEndpoint) { try { await post(SETTINGS.contactEndpoint, data); cf.outerHTML = '<p class="ok">Thank you. I’ll be in touch soon.</p>'; } catch(x) { cerr.textContent = 'That didn’t go through. Email me directly at ' + SETTINGS.email + '.'; } }
    else { mailto('New project: ' + name, `Name: ${name}\nEmail: ${email}\nIndustry: ${ind || '—'}\nService: ${s || '—'}\n\n${m}`); $('#cok').textContent = 'Your email app should open with this ready to send.'; }
  });
}

/* Contact: cards of past work float around the form. They're scattered once per screen size (never over the
   form), drift slowly, lean away from the pointer, lift on hover, and give a small push outward as you type. */
const ct = $('#cwrap');
if (ct) {
  const cards = $$('.cc', ct), form = $('#cfm'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  let st = [], H = ct.clientHeight;
  const layout = () => {
    const c = ct.getBoundingClientRect(), f = form.getBoundingClientRect(), W = c.width; H = c.height;
    const fr = {l: f.left - c.left, t: f.top - c.top, r: f.right - c.left, b: f.bottom - c.top};
    const sides = W >= 900, pad = sides ? 40 : 30, gap = 16, R = rng(7 + Math.round(W / 50)), placed = [];
    const [lo, hi] = W >= 900 ? [110, 190] : W > 640 ? [96, 132] : [70, 98];
    st = cards.map((el, i) => {
      const w = Math.round(lo + R() * (hi - lo)), h = Math.round(w * 4 / 3);
      for (let k = 0; k < 900; k++) {
        const x = 12 + R() * (W - w - 24), y = 92 + R() * (H - h - 104);
        const hitForm = sides ? (x < fr.r + pad && x + w > fr.l - pad) : (x < fr.r + pad && x + w > fr.l - pad && y < fr.b + pad && y + h > fr.t - pad);
        if (hitForm || placed.some(o => x < o.x + o.w + gap && x + w + gap > o.x && y < o.y + o.h + gap && y + h + gap > o.y)) continue;
        const s = {el, x, y, w, h, fromBottom: !sides && y > fr.b ? H - y : null, depth: .4 + R() * .6, ph: R() * 6.28, sp: .25 + R() * .3, sc: 1, push: 0,
          cx: x + w / 2 - (fr.l + fr.r) / 2, cy: y + h / 2 - (fr.t + fr.b) / 2};
        const n = Math.hypot(s.cx, s.cy) || 1; s.ux = s.cx / n; s.uy = s.cy / n;
        placed.push(s); el.hidden = false; el.style.width = w + 'px'; el.style.visibility = 'visible'; return s;
      }
      el.hidden = true; return null;
    }).filter(Boolean);
    draw(performance.now()); toneQueue();
  };
  let px = 0, py = 0, tx = 0, ty = 0, kick = 0;
  const draw = now => { const t = now / 1000;
    px += (tx - px) * .06; py += (ty - py) * .06; kick *= .9;
    for (const s of st) {
      s.sc += ((s.el.matches(':hover') ? 1.05 : 1) - s.sc) * .12;
      const a = still ? 0 : 7, y0 = s.fromBottom != null ? H - s.fromBottom : s.y;
      const dx = Math.sin(t * s.sp + s.ph) * a - px * s.depth * 22 + s.ux * kick * s.depth * 12;
      const dy = Math.cos(t * s.sp * .8 + s.ph) * a - py * s.depth * 22 + s.uy * kick * s.depth * 12;
      const rot = still ? 0 : Math.sin(t * s.sp * .6 + s.ph) * 1.2;
      s.el.style.transform = `translate(${(s.x + dx).toFixed(1)}px,${(y0 + dy).toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${s.sc.toFixed(3)})`;
      s.el.style.zIndex = s.sc > 1.01 ? 2 : '';
    }
  };
  const loop = now => { draw(now); if (!still) requestAnimationFrame(loop); };
  if (!still) {
    addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, {passive:true});
    form.addEventListener('input', () => { kick = Math.min(1, kick + .5); });
    requestAnimationFrame(loop);
  } else cards.forEach(c => { c.addEventListener('pointerenter', () => requestAnimationFrame(draw)); c.addEventListener('pointerleave', () => requestAnimationFrame(draw)); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 150); });
  new ResizeObserver(() => { H = ct.clientHeight; if (still) draw(performance.now()); }).observe(ct);
  layout(); if (document.fonts) document.fonts.ready.then(layout);
}

// Home hero slideshow: the bar under the graphic fills one segment per slide (5s, eased), then the
// graphic changes. Pauses for keyboard focus and hidden tabs; with reduced motion it doesn't advance on its own.
{
  const hs = $('#hs');
  if (hs) {
    const sl = [...hs.querySelectorAll('.sl')], seg = [...hs.querySelectorAll('#hbar button')], bar = $('#hbar');
    const name = $('#hsname'), num = $('#hsn');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, hold = false;
    const paint = () => seg.forEach((s, k) => { s.classList.toggle('done', k < i || (still && k === i)); s.classList.remove('run'); });
    const start = () => { if (still) return; const s = seg[i]; s.classList.remove('run'); void s.offsetWidth; s.classList.add('run'); };
    const show = n => {
      sl[i].classList.remove('on'); sl[i].tabIndex = -1;
      const wrap = n >= sl.length;
      i = (n + sl.length) % sl.length;
      sl[i].classList.add('on'); sl[i].removeAttribute('tabindex');
      name.textContent = sl[i].dataset.name; num.textContent = `${i + 1} / ${sl.length}`;
      if (wrap && !still) {
        bar.classList.add('reset'); seg.forEach(s => s.classList.remove('done', 'run'));
        setTimeout(() => { bar.classList.remove('reset'); start(); }, 700);
      } else { paint(); start(); }
    };
    seg.forEach((s, k) => {
      s.addEventListener('click', () => show(k));
      s.querySelector('b').addEventListener('animationend', () => { if (s.classList.contains('run')) { s.classList.replace('run', 'done'); show(i + 1); } });
    });
    const sync = () => hs.classList.toggle('paused', hold || document.hidden);
    hs.addEventListener('focusin', e => { hold = e.target.matches(':focus-visible'); sync(); });
    hs.addEventListener('focusout', () => { hold = false; sync(); });
    document.addEventListener('visibilitychange', sync);
    let x0 = null;
    hs.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    hs.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    paint(); start();
  }
}

/* Wordmark: pinned at the top; its height reacts to scroll speed and springs back when scrolling stops.
   Scrolling down squashes it a little (to 78% at most); scrolling up stretches it (to 190% at most). Width never changes. */
{
  const ws = $('#wm .ws'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ws && !still) {
    let y0 = scrollY, t0 = performance.now(), last = 0, v = 0, sy = 1, run = false;
    const tick = () => {
      const now = performance.now();
      if (now - last > 90) v *= .82;                                       // scrolling has paused: let the speed die away
      const target = v > 0 ? 1 - Math.min(v * .15, .22) : 1 + Math.min(-v * .45, .9);
      sy += (target - sy) * .18;                                          // ease toward it
      ws.style.setProperty('--sy', sy.toFixed(4));
      if (now - last > 150 && Math.abs(sy - 1) < .002 && Math.abs(v) < .01) { ws.style.setProperty('--sy', 1); v = 0; run = false; return; }
      requestAnimationFrame(tick);
    };
    addEventListener('scroll', () => {                                    // speed comes from the scroll events themselves
      const now = performance.now(), y = scrollY, dt = Math.min(Math.max(now - t0, 8), 60);
      const inst = (y - y0) / dt;                                         // px per ms, + is down
      v = Math.abs(inst) > Math.abs(v) || Math.sign(inst) !== Math.sign(v) ? inst : v + (inst - v) * .35;
      y0 = y; t0 = now; last = now;
      if (!run) { run = true; requestAnimationFrame(tick); }
    }, { passive: true });
  }
}

/* Blur orb: trails the cursor with a little lag; shrinks over links and buttons so they stay readable. */
{
  const orb = $('#orb'), fine = matchMedia('(hover: hover) and (pointer: fine)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (orb && fine) {
    let x = innerWidth / 2, y = innerHeight / 2, ox = x, oy = y, run = false;
    const draw = () => { ox += (x - ox) * (still ? 1 : .14); oy += (y - oy) * (still ? 1 : .14); orb.style.transform = `translate3d(${ox}px,${oy}px,0)`;
      if (Math.abs(x - ox) > .3 || Math.abs(y - oy) > .3) requestAnimationFrame(draw); else run = false; };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY;
      if (!orb.classList.contains('on')) { ox = x; oy = y; orb.classList.add('on'); }
      orb.classList.toggle('sm', !!e.target.closest('a,button,input,select,textarea,label,[role="button"],.nl'));
      if (!run) { run = true; requestAnimationFrame(draw); } }, { passive: true });
    document.addEventListener('pointerleave', () => orb.classList.remove('on'));
    addEventListener('blur', () => orb.classList.remove('on'));
  }
}


/* Full-screen image viewer for case-study images: opens over a blur; Esc, the backdrop or Close shuts it; arrows step through. */
{
  const lbv = $('#lbv'), lbi = $('#lbi'), list = $$('.lbx');
  if (lbv && list.length) {
    let at = 0, back = null;
    const show = i => { at = (i + list.length) % list.length; const t = list[at].querySelector('.t'), r = t.getBoundingClientRect();
      lbi.innerHTML = t.outerHTML; lbi.style.setProperty('--ar', (r.width / r.height).toFixed(4)); lbi.style.setProperty('--arr', `${r.width} / ${r.height}`);
      lbi.style.animation = 'none'; void lbi.offsetWidth; lbi.style.animation = '';
      $('#lbp').hidden = $('#lbn').hidden = list.length < 2; };
    const open = i => { back = document.activeElement; show(i); lbv.hidden = false; document.documentElement.style.overflow = 'hidden'; $('#lbx').focus(); };
    const close = () => { lbv.hidden = true; document.documentElement.style.overflow = ''; back?.focus(); };
    list.forEach((b, i) => b.addEventListener('click', () => open(i)));
    $('#lbb').addEventListener('click', close); $('#lbx').addEventListener('click', close);
    $('#lbp').addEventListener('click', () => show(at - 1)); $('#lbn').addEventListener('click', () => show(at + 1));
    addEventListener('keydown', e => { if (lbv.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }
}

/* Page transition: on a link, the page's pieces fall off the bottom of the screen, each with its own small tilt and delay,
   then the next page's pieces settle in from just above. Only what is on screen moves. Nothing moves for reduced motion. */
{
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PIECES = '.flc, main .hero:not(.hs), main .rule, main nav.row > *, main .panel > *, main details, main .sz, main .lbcap, main a.u, main a:has(.t), main .lbx, main .t:not(a .t):not(.lbx .t):not(.wi .t), main h1:not(.skip), main h2, main p, main li, main summary, main .btn, main .cap, main .sz > div, main .nls, main .al textarea, main .err, main .info .mu, main .info .mu + br + a, .hsc, .hbar, .corner, .wi, .wtip.on, .fo > *, .mn .g, .mn .mf';
  const onScreen = () => { const seen = new Set(); return [...document.querySelectorAll(PIECES)].filter(el => {
    for (const s of seen) if (s.contains(el)) return false;                 // skip pieces inside a piece that already moves
    const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false;
    if (getComputedStyle(el).visibility === 'hidden' || el.closest('[hidden]')) return false; seen.add(el); return true; }); };
  // A piece that is already positioned with a transform (the home statement is centred with one; Contact's cards
  // float on one) keeps it: the motion is added on top rather than replacing it, so nothing jumps at the end.
  const keeps = el => el.classList.contains('cc') || getComputedStyle(el).transform !== 'none';
  const arrive = () => { if (!root.classList.contains('pt-enter')) return;
    const els = onScreen(); root.classList.remove('pt-enter');
    els.forEach(el => { const r = el.getBoundingClientRect();
      el.animate([{transform:'translateY(-28px)', opacity:0}, {transform:'none', opacity:1}], {duration:520, delay:Math.min(260, r.top * .25 + r.left * .05), easing:'cubic-bezier(.2,.8,.2,1)', fill:'backwards', composite:keeps(el) ? 'add' : 'replace'}); });
    setTimeout(toneQueue, 820); };   // floating cards keep their place: the motion adds to it; re-read header colours once settled
  if (document.readyState === 'complete') arrive(); else addEventListener('load', arrive, {once:true});
  setTimeout(() => root.classList.remove('pt-enter'), 1500);                // never leave the page hidden
  addEventListener('pageshow', e => { if (e.persisted) { root.classList.remove('pt-enter'); document.getAnimations().forEach(a => a.cancel()); } });
  const go = a => {
    if (still) { location.href = a.href; return; }
    try { sessionStorage.setItem('ag-pt-go', '1'); } catch (err) {}
    const els = onScreen(); let longest = 0;
    const plan = new Map(), card = window.agCard && document.querySelector('.wtip.on') ? window.agCard : null;
    els.forEach(el => { const r = el.getBoundingClientRect(); plan.set(el, {r, dist:innerHeight - r.top + 40, d:Math.random() * 90 + (innerHeight - r.bottom) * .08, tilt:(Math.random() * 2 - 1) * 9, dur:520 + Math.random() * 120}); });
    const tip = els.find(el => el.classList.contains('wtip'));                 // the Archive caption falls in step with its card
    if (tip && card && plan.has(card)) { const c = plan.get(card), t = plan.get(tip); Object.assign(t, {d:c.d, tilt:c.tilt, dur:c.dur, dist:c.dist});
      tip.style.transformOrigin = `${c.r.left + c.r.width / 2 - t.r.left}px ${c.r.top + c.r.height / 2 - t.r.top}px`; }   // tilt around the card's centre, as one piece
    els.forEach(el => { const {d, tilt, dur, dist} = plan.get(el), grown = el === card && matchMedia('(hover: hover)').matches ? ' scale(1.06)' : '';
      longest = Math.max(longest, d + dur);
      el.animate([{transform:grown ? grown.trim() : 'none'}, {transform:`translateY(${dist}px) rotate(${tilt}deg)` + grown}], {duration:dur, delay:d, easing:'cubic-bezier(.55,0,1,.45)', fill:'forwards', composite:el !== card && keeps(el) ? 'add' : 'replace'}); });
    setTimeout(() => { location.href = a.href; }, Math.min(640, longest * .82));
  };
  window.agGo = go;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href); if (url.origin !== location.origin || !/^https?:/.test(url.protocol)) return;
    if (url.pathname === location.pathname && url.search === location.search) return;   // same page: let anchors scroll
    e.preventDefault(); go(a);
  });
}

}
