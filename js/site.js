// Shared by every page: menu, enquiry form, project rail, gallery.
import { CONFIG } from './config.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

const burger = $('.burger'), nav = $('#nav');
burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
nav.addEventListener('click', (e) => { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); } });

// ---- enquiry ----
const form = $('#enquiry');
if (form) {
  const note = $('#formNote'), look = $('#look'), plan = new URLSearchParams(location.search).get('plan');
  const choose = (v) => { const i = $$('input[name=project]', form).find((x) => x.value === v); if (i) i.checked = true; };
  if (plan) choose(plan);
  addEventListener('acipl:plan', (e) => choose(e.detail));
  addEventListener('acipl:look', (e) => { look.hidden = !e.detail; look.textContent = e.detail ? 'Your choices from the 3D home: ' + e.detail : ''; if (e.detail && !new FormData(form).get('project')) choose('Home interiors'); });
  const data = () => { const f = new FormData(form), o = {}; for (const [k, v] of f) if (v && k !== 'website') o[k] = v; if (!look.hidden) o.choices = look.textContent.replace(/^.*?: /, ''); return o; };
  const text = () => { const d = data(), L = ["Hi ACIPL, I'd like to book a free site visit."]; for (const [k, l] of [['name', 'Name'], ['phone', 'Phone'], ['project', 'Planning'], ['stage', 'Stage'], ['area', 'Area'], ['choices', 'Finishes I liked'], ['message', 'Notes']]) if (d[k]) L.push(`${l}: ${d[k]}`); return L.join('\n'); };
  const say = (t, c = '') => { note.className = 'note ' + c; note.textContent = t; };
  const wa = $('#viaWa'); wa.addEventListener('click', () => { const a = document.createElement('a'); a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text())}`; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove(); });
  const bad = (id, on) => $('#' + id).setAttribute('aria-invalid', on);
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if ($('#website').value) return;
    const n = $('#name').value.trim(), p = $('#phone').value.replace(/[^\d+]/g, ''), em = $('#email').value.trim(), nb = !n, pb = p.replace(/\D/g, '').length < 10, eb = em && !/^\S+@\S+\.\S+$/.test(em);
    bad('name', nb); bad('phone', pb); bad('email', !!eb);
    if (nb || pb || eb) { say(nb ? 'Add your name so we know who to ask for.' : pb ? 'Add a phone number with at least 10 digits.' : 'Check the email address.', 'bad'); $(nb ? '#name' : pb ? '#phone' : '#email').focus(); return; }
    const b = $('button[type=submit]', form); b.disabled = true; say('Sending your request.');
    try {
      const d = data(); const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, subject: `Site visit request: ${d.project || 'New project'}`, page: location.pathname }) });
      if (!r.ok) throw new Error(r.status); form.reset(); say('Request sent. ACIPL will call you to fix a time for the visit.', 'ok');
    } catch { say('The form could not be sent from here. Send the same details on WhatsApp with the button above, or call +91 99000 94942.', 'bad'); }
    b.disabled = false;
  });
}
// ---- the short form on the opening picture ----
const quick = $('#quick');
if (quick) quick.addEventListener('submit', async (e) => {
  e.preventDefault(); const f = Object.fromEntries(new FormData(quick)), nt = $('.note', quick), n = f.name.trim(), p = f.phone.replace(/[^\d+]/g, ''), nb = !n, pb = p.replace(/\D/g, '').length < 10; if (f.website) return;
  const say = (t, c) => { nt.hidden = false; nt.className = 'note ' + c; nt.textContent = t; };
  quick.elements.name.setAttribute('aria-invalid', nb); quick.elements.phone.setAttribute('aria-invalid', pb);
  if (nb || pb) { say(nb ? 'Add your name so we know who to ask for.' : 'Add a phone number with at least 10 digits.', 'bad'); quick.elements[nb ? 'name' : 'phone'].focus(); return; }
  const b = $('button', quick); b.disabled = true; say('Sending your request.', '');
  try { const r = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ project: f.project, name: n, phone: f.phone, subject: `Site visit request: ${f.project}`, page: location.pathname }) }); if (!r.ok) throw new Error(r.status); quick.reset(); say('Request sent. ACIPL will call you to fix a time for the visit.', 'ok'); }
  catch { say('The form could not be sent from here. Call +91 99000 94942 or use WhatsApp instead.', 'bad'); }
  b.disabled = false;
});
// ---- services: the picture follows the line you are on ----
$$('.svcs [data-s]').forEach((a) => ['pointerenter', 'focus'].forEach((t) => a.addEventListener(t, () => $$('.svcp>div').forEach((d, i) => d.classList.toggle('on', i === +a.dataset.s)))));
// ---- header turns white once the opening picture has passed ----
const top_ = $('.top'), hero = $('.hero3'); if (hero) { const f = () => top_.classList.toggle('over', scrollY < hero.offsetHeight - 80); addEventListener('scroll', f, { passive: true }); f(); }
// ---- project rail ----
const rail = $('#rail');
if (rail) { const go = (d) => rail.scrollBy({ left: d * ($('.card', rail).offsetWidth + 18), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); $$('[data-rail]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.rail))); rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } }); }
// ---- gallery ----
const lb = $('#lb');
if (lb) {
  const all = $$('.ph1'); let at = 0; const show = (i) => { const v = all.filter((x) => x.offsetParent); at = (i + v.length) % v.length; const b = v[at], im = $('img', lb); im.src = b.dataset.full; im.alt = b.dataset.cap; $('p', lb).textContent = b.dataset.cap; };
  all.forEach((b) => b.addEventListener('click', () => { show(all.filter((x) => x.offsetParent).indexOf(b)); lb.showModal(); })); $$('[data-lb]', lb).forEach((b) => b.addEventListener('click', () => (+b.dataset.lb ? show(at + +b.dataset.lb) : lb.close())));
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  $$('.filter button').forEach((b) => b.addEventListener('click', () => { $$('.filter button').forEach((x) => x.setAttribute('aria-pressed', x === b)); $$('.prj').forEach((s) => { s.hidden = b.dataset.f !== 'All' && !(s.dataset.k === b.dataset.f || (b.dataset.f === 'Retail' && s.dataset.k === 'Commercial')); }); }));
}
