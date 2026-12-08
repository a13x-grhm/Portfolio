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
const setMenu = open => { menu.hidden = !open; hb.setAttribute('aria-expanded', open); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) menu.querySelector('a')?.focus(); };
hb.addEventListener('click', () => setMenu(menu.hidden));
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
['#nrole','#nemail'].forEach(s => $(s).addEventListener('input', () => nerr.textContent = ''));
nf.addEventListener('submit', async e => { e.preventDefault();
  const role = $('#nrole').value, email = $('#nemail').value; const p = [];
  if (!role) p.push('Pick your role'); if (!okEmail(email)) p.push('enter a valid email');
  if (p.length) { nerr.textContent = p.join(' and ') + '.'; return; }
  if (SETTINGS.newsletterEndpoint) { try { await post(SETTINGS.newsletterEndpoint, {email, role}); nf.hidden = true; nok.textContent = 'Thank you. See you next month.'; nok.hidden = false; } catch(err) { nerr.textContent = 'That didn’t go through. Try again in a minute.'; } }
  else { mailto('Newsletter', `Please add me to the monthly email.\n\nI'm a ${role}.\nMy email is ${email}.`); nf.hidden = true; nok.textContent = 'Your email app should open with this ready to send.'; nok.hidden = false; }
});
if (!store.get('ag-nl-seen') && !document.body.dataset.nopopup) {
  let shown = false; const show = () => { if (shown || !menu.hidden) return; shown = true; openNl(); };
  setTimeout(show, SETTINGS.popupDelayMs);
  addEventListener('scroll', () => { if (scrollY > document.documentElement.scrollHeight * .4) show(); }, {passive:true});
}

/* archive filters */
const ag = $('#ag');
if (ag) {
  const st = {s:'', i:'', v: matchMedia('(max-width:640px)').matches ? 2 : 4};
  const tiles = $$('[data-s]', ag), ct = $('#ct');
  const draw = () => {
    let n = 0; tiles.forEach(t => { const on = (!st.s || t.dataset.s === st.s) && (!st.i || t.dataset.i === st.i); t.hidden = !on; if (on) n++; });
    ct.textContent = n + (n === 1 ? ' project' : ' projects'); $('#empty').hidden = n > 0;
    ag.className = 'grid g' + st.v + (st.v === 6 ? ' hidecaps' : '');
    $$('[data-fs]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fs === st.s));
    $$('[data-fi]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fi === st.i));
    $$('[data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === st.v));
  };
  const fromHash = () => { const h = location.hash.slice(1); if (h.startsWith('industry-')) { st.i = h.slice(9); st.s = ''; } else if (h.startsWith('service-')) { st.s = h.slice(8); st.i = ''; } draw(); };
  $$('[data-fs]').forEach(b => b.addEventListener('click', () => { st.s = b.dataset.fs; draw(); }));
  $$('[data-fi]').forEach(b => b.addEventListener('click', () => { st.i = b.dataset.fi; draw(); }));
  $$('[data-v]').forEach(b => b.addEventListener('click', () => { st.v = +b.dataset.v; draw(); }));
  $('#clear').addEventListener('click', () => { st.s = st.i = ''; draw(); });
  addEventListener('hashchange', fromHash); fromHash();
}

/* contact form */
const cf = $('#cf');
if (cf) {
  const picks = $$('#svc button');
  picks.forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
  const pre = location.hash.startsWith('#service-') && $(`#svc [data-k="${location.hash.slice(9)}"]`); if (pre) pre.setAttribute('aria-pressed', 'true');
  const err = (id, m) => { $('#' + id).textContent = m; };
  [['cname','e1'],['cemail','e2'],['cmsg','e3']].forEach(([f,e]) => $('#' + f).addEventListener('input', () => err(e, '')));
  cf.addEventListener('submit', async e => { e.preventDefault();
    const name = $('#cname').value.trim(), email = $('#cemail').value.trim(), msg = $('#cmsg').value.trim(), ind = $('#cind').value;
    const svc = picks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent);
    let ok = true;
    if (!name) { err('e1', 'Enter your name.'); ok = false; }
    if (!okEmail(email)) { err('e2', 'Enter a valid email.'); ok = false; }
    if (!msg) { err('e3', 'Tell me a little about the project.'); ok = false; }
    if (!ok) return;
    const data = {name, email, industry: ind, services: svc, message: msg};
    if (SETTINGS.contactEndpoint) { try { await post(SETTINGS.contactEndpoint, data); cf.outerHTML = '<p class="ok">Thank you. I’ll be in touch soon.</p>'; } catch(x) { err('e3', 'That didn’t go through. Email me directly at ' + SETTINGS.email + '.'); } }
    else { mailto('New project: ' + name, `Name: ${name}\nEmail: ${email}\nIndustry: ${ind || '—'}\nServices: ${svc.join(', ') || '—'}\n\n${msg}`); $('#cok').textContent = 'Your email app should open with this ready to send.'; }
  });
}
}
