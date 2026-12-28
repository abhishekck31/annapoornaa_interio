// Ties the page to the 3D story: scrolling, dragging, labels, the comparison slider and the finish picker.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const story = $('#process'), stage = $('#stage'), canvas = $('#c'), chs = $$('.ch'), top = $('.top'), params = new URLSearchParams(location.search);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches && !params.has('3d');

// story position: whole number = chapter, fraction = how far through it
let box = [], from = 0, tall = 1, view = 1; const measure = () => { const y = scrollY, q = story.getBoundingClientRect(); from = q.top + y; tall = q.height; view = stage.clientHeight || innerHeight; box = chs.map((c) => { const r = c.getBoundingClientRect(); return r.height ? [r.top + y, r.height] : [Infinity, 0]; }); }; // a chapter that isn't shown has no place in the story
function position() { // no layout reads here: this runs on every frame
  const vh = view, y = scrollY - from; if (y <= 0) return 0; const mid = scrollY + vh * .5;
  let i = 0; while (i < box.length - 1 && mid >= box[i + 1][0]) i++; const [t, h] = box[i]; return i === 0 ? clamp((mid - t - vh * .5) / (h - vh * .5), 0, .9999) : i + clamp((mid - t) / h, 0, .9999);
}
// the story pauses on each stage: [scroll position, story position]
const REST = [[0, 0], [.34, 0], [1, 1], [3, 3], [3.42, 3.8], [3.86, 3.8], [4, 4], [6, 6], [6.34, 6.7], [6.72, 6.7], [7, 7], [7.32, 7.7], [7.74, 7.7], [8, 8], [8.34, 8.65], [8.76, 8.65], [9, 9], [10, 10], [10.42, 10.88], [10.84, 10.88], [11, 11], [11.5, 11.95], [11.86, 11.95], [12.04, 12.25], [12.3, 12.25], [12.47, 12.8], [12.9, 12.8], [13, 13], [13.46, 14], [14.7, 14], [15, 15]];
const rest = (x) => { let i = 0; while (i < REST.length - 2 && x > REST[i + 1][0]) i++; const [a, b] = REST[i], [c, d] = REST[i + 1]; return b + (d - b) * clamp((x - a) / (c - a)); };
// ---- the day line at the right edge ----
const STEPS = [['ask', 'Raise a request'], ['meet', 'Meet our expert'], ['book', 'Book with us'], ['design', 'Receive designs'], ['ground', 'Track and transact'], ['enter', 'Settle in'], ['yours', 'Make it yours']];
$('#day').innerHTML = '<ol>' + STEPS.map(([id, t]) => `<li><a href="#${id}"><span>${t}</span></a></li>`).join('') + '</ol>';
const dayA = $$('#day a'), dayS = STEPS.map(([id]) => chs.findIndex((c) => c.id === id));
const jump = (id, now) => { const i = chs.findIndex((c) => c.id === id); if (i < 0) return false; measure(); const [t, h] = box[i]; if (!h) return jump('lights', now); /* the finish picker needs live 3D: without it, go to the same room with its lights on */ scrollTo({ top: t + h * (id === 'yours' ? .5 : .42) - innerHeight * .5, behavior: calm || now ? 'instant' : 'smooth' }); return true; };
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && jump(a.getAttribute('href').slice(1))) e.preventDefault(); });
if (location.hash.length > 1) setTimeout(() => jump(location.hash.slice(1)), 60);
function chrome(s) { top.classList.toggle('past', s > .45); top.classList.toggle('solid', scrollY > tall - 90 + from); let n = -1; dayS.forEach((d, i) => { if (s >= d) n = i; }); dayA.forEach((a, i) => a.classList.toggle('now', i === n)); }

// ---- quick answers feed the enquiry form ----
$$('.quick button').forEach((b) => b.addEventListener('click', () => { $$('.quick button').forEach((x) => x.classList.toggle('on', x === b)); dispatchEvent(new CustomEvent('acipl:plan', { detail: b.dataset.plan })); }));

// ---- still pictures: the story runs on these from the first moment, until the live 3D takes over.
// They stay for good with reduced motion, no WebGL, or a very slow device.
let mode = ''; const poster = $('#poster'), pics = (() => {
  const el = document.createElement('div'), pair = [new Image(), new Image()], got = {}; el.className = 'pics'; let cur = 0, top = 0, on = true, tidy = 0; pair.forEach((i) => { i.alt = ''; i.decoding = 'async'; el.append(i); }); poster.after(el);
  const url = (i) => `assets/stills/${String(Math.min(i, 13)).padStart(2, '0')}${innerWidth / innerHeight < .8 ? 'p' : ''}.webp`, ahead = (i) => { if (i > 0 && i < 14 && !got[i]) { got[i] = new Image(); got[i].src = url(i); } };
  const show = () => {
    if (!on) return; const s = position(), i = Math.min(13, Math.floor(s)); chrome(s); if (i === cur) return; cur = i; clearTimeout(tidy); if (!i) { pair.forEach((p) => p.classList.remove('on')); return; }
    const im = pair[top ^= 1], old = pair[top ^ 1]; im.classList.remove('on'); im.src = url(i); im.decode().catch(() => {}).then(() => { if (cur !== i || !on) return; im.style.zIndex = 1; old.style.zIndex = 0; im.classList.add('on'); clearTimeout(tidy); tidy = setTimeout(() => old.classList.remove('on'), 600); if (mode === 'still') im.alt = chs[i].querySelector('h1,h2,h3')?.textContent || ''; ahead(i + 1); ahead(i - 1); });
  };
  addEventListener('scroll', show, { passive: true }); addEventListener('resize', show);
  return { show, start() { on = true; el.hidden = poster.hidden = false; cur = -1; show(); ahead(1); }, stop() { on = false; el.hidden = poster.hidden = true; } };
})();
function stills() { if (mode === 'still') return; mode = 'still'; const there = position() >= chs.length - 1; document.documentElement.classList.add('still'); $('#day a[href="#yours"]').parentNode.hidden = true; if (there) jump('lights', true); pics.start(); }
const hasGL = () => { try { const g = document.createElement('canvas').getContext('webgl2'); return !!g; } catch { return false; } };

async function live() {
  const small = Math.min(innerWidth, innerHeight) < 700;
  const { createScene } = await import('./scene.js');
  const A = await createScene({ canvas, small, start: rest(position()) }); if (mode === 'still') return;
  mode = 'live'; window.ACIPL = A; const st = A.st; let cap = small ? 1.5 : 1.75, dpr = Math.min(devicePixelRatio || 1, cap);
  let wide = []; const size = () => { measure(); const w = stage.clientWidth, h = stage.clientHeight; if (w === st.w && h === st.h && dpr === st.dpr) return; A.resize(w, h, dpr); wide = []; st.wide = w > 900; }; size(); addEventListener('resize', size); new ResizeObserver(measure).observe(document.body);

  // drag to turn, or to look around indoors
  let drag = null; const hint = $('#hint');
  canvas.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY, st.yawT, st.pitchT]; st.held = true; canvas.setPointerCapture(e.pointerId); hint.style.opacity = 0; });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; const k = st.s > 11.3 ? 1 : -1; st.yawT = clamp(drag[2] + k * (e.clientX - drag[0]) / innerWidth * 2.2, st.s > 11.3 ? -2 : -1.1, st.s > 11.3 ? 2 : 1.1); if (e.pointerType !== 'touch') st.pitchT = clamp(drag[3] + (e.clientY - drag[1]) / innerHeight * 1.2, -.5, .6); });
  const up = () => { drag = null; st.held = false; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  let mx = 0, my = 0; addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } }, { passive: true });

  // drawing / finished slider
  const wipe = $('#wipe'), wb = $('#wipeBtn'); let wd = false; const setW = (x) => { st.wipeUser = clamp(x, .04, .96); wb.setAttribute('aria-valuenow', Math.round(st.wipeUser * 100)); };
  wb.addEventListener('pointerdown', (e) => { wd = true; wb.setPointerCapture(e.pointerId); e.preventDefault(); }); wb.addEventListener('pointermove', (e) => { if (wd) setW(e.clientX / st.w); }); wb.addEventListener('pointerup', () => { wd = false; });
  wb.addEventListener('keydown', (e) => { const d = { ArrowLeft: -.04, ArrowRight: .04 }[e.key]; if (d) { e.preventDefault(); setW((st.wipeUser ?? st.wipe) + d); } });

  // quote lines light up their part of the home
  const parts = $$('#parts button'); let held = null; const pick = () => { st.pick = parts.find((b) => b.matches(':hover'))?.dataset.part || held; parts.forEach((b) => b.setAttribute('aria-pressed', b.dataset.part === st.pick)); };
  parts.forEach((b) => { b.addEventListener('pointerenter', pick); b.addEventListener('pointerleave', pick); b.addEventListener('focus', () => { held = b.dataset.part; pick(); }); b.addEventListener('click', () => { held = b.dataset.part; pick(); }); });

  // finish picker
  const VIEW = { living: [.95, 1.95, -.95, 4.9, 1.95, -5.6, 74], screen: [4.7, 1.95, -5.2, 1.6, 1.95, -.5, 72], dining: [4.9, 1.85, -4.6, 2.3, 1.85, -8.9, 66], kitchen: [5.05, 1.6, -8.2, 9.9, 1.6, -10.1, 64] }, picks = {}; let touched = false; st.nightK = 1; st.nightT = 1; st.night = 1; st.floorK = 0; st.floorT = 0;
  if (innerWidth / innerHeight < 1) { VIEW.kitchen[5] = -8.75; for (const [n, d] of [['living', .27], ['screen', .02], ['dining', .2], ['kitchen', .06]]) { const v = VIEW[n]; v[4] -= Math.hypot(v[3] - v[0], v[5] - v[2]) * d; } } // the panel covers the lower half of a phone, so look further down
  $$('#pick [data-set] button').forEach((b) => b.addEventListener('click', () => {
    const set = b.parentNode.dataset.set, v = b.dataset.v; $$('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x === b)); touched = st.touched = true;
    if (set === 'view') { st.yawT = st.pitchT = 0; A.setView(VIEW[v]); } if (set === 'light') st.nightT = v === 'evening' ? 1 : 0;
    if (set === 'floor') { st.floorT = v === 'Teak' ? 1 : 0; picks.floor = v.toLowerCase() + ' floor'; if (st.s >= 14 && !st.view) A.setView(VIEW.living); }
    if (set === 'kitchen') { A.setColour(['cab'], b.dataset.c); picks.kitchen = v.toLowerCase() + ' kitchen'; if (st.view !== VIEW.kitchen) { A.setView(VIEW.kitchen); $$('[data-set=view] button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === 'kitchen')); } }
    if (set === 'sofa') { A.setColour(['sofa'], b.dataset.c); picks.sofa = v.toLowerCase() + ' sofa'; if (st.view && st.view !== VIEW.living) { A.setView(VIEW.living); $$('[data-set=view] button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === 'living')); } }
  }));
  $('#useLook').addEventListener('click', () => { const t = Object.values(picks).join(', ') || 'marble floor, white kitchen, linen sofa'; dispatchEvent(new CustomEvent('acipl:look', { detail: t })); });

  // labels pinned to the home: [text, x, y, z, from, to, class]
  const TAG = [['Roof and terrace', 9.6, 19.0, .6, 1.42, 1.72], ['First floor', 10.7, 13.4, .6, 1.42, 1.72], ['Walls and brick screen', 10.7, 6.6, .6, 1.42, 1.72], ['Living, dining, kitchen', 10.9, 1.6, .8, 1.42, 1.72], ['Living', 2.3, .1, -2.7, 3.4, 3.88, 'chalk'], ['Dining', 2.9, .1, -8.6, 3.5, 3.88, 'chalk'], ['Kitchen', 9.0, .1, -8.9, 3.5, 3.88, 'chalk'], ['Car porch', 8.5, .1, -1.9, 3.45, 3.88, 'chalk'], ['Entrance', 5.2, .1, .5, 3.45, 3.88, 'chalk'], ['Drawing', 0, 0, 0, 5.12, 5.72, 'r'], ['Finished', 0, 0, 0, 5.12, 5.72, 'l'], ['Footing', 4.1, -1.0, .5, 6.62, 6.85], ['Column steel', 6.5, .75, .65, 6.55, 6.85], ['Firm soil', 2.1, -1.95, 0, 6.58, 6.85]];
  const tags = $('#tags'), shown = [], te = TAG.map((t) => { const s = document.createElement('span'); s.textContent = t[0]; if (t[6] === 'chalk') s.className = 'chalk'; tags.append(s); return s; });

  const snap = params.has('snap'); let s = 0, last = 0, slow = 0, seen = true, frames = 0, acc = 0; new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { rootMargin: '80px' }).observe(stage);
  st.shiftX = st.wide ? .145 : 0; st.shiftY = st.wide ? 0 : .17;
  if (!snap) { const ms = Math.max(await A.weigh(rest(position())), await A.weigh(8.6)); if (ms > 14) { dpr = clamp(dpr * Math.sqrt(12 / ms), .8, dpr); size(); if (ms > 70 && !params.has('3d') && await A.weigh(8.6) > 80) { A.dispose(); stills(); return; } } // too slow for live 3D: the pictures stay, and they never stutter
    } // start at a sharpness this device can keep up with
  s = rest(position()); await A.first(s); if (mode === 'still') return; s = rest(position()); A.render(s, 0, 0); early.forEach((b) => b.click()); early = null; canvas.classList.add('on'); setTimeout(() => A.finish(async () => { for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 60)); if (A.calm) return; } }), 1000); setTimeout(() => { if (mode === 'live') pics.stop(); }, 1000); setTimeout(() => { if (scrollY < 80 && matchMedia('(hover:hover)').matches) hint.hidden = false; }, 1200); let px = 0, py = 0; last = performance.now();
  const frame = (now) => {
    requestAnimationFrame(frame); if (!seen || document.hidden) { last = now; return; } const dt = Math.min(.1, (now - last) / 1000), raw = (now - last); last = now;
    const raw0 = position(), target = rest(raw0), k = 1 - Math.exp(-dt * 7.5); if (Math.abs(target - s) > 2.2) s = target - Math.sign(target - s) * 1.2; s += (target - s) * k; if (Math.abs(target - s) < .0004) s = target; if (snap) s = target; chrome(raw0);
    if (!drag && s < 13.9) { st.yawT *= 1 - dt * .9; st.pitchT *= 1 - dt * .9; } const inside = s > 11.3; px += (mx - px) * k * .5; py += (my - py) * k * .5; st.yaw += (st.yawT - st.yaw) * k; st.pitch += (st.pitchT - st.pitch) * k; if (!drag && Math.abs(st.yawT) < .02) st.yawT = 0; if (!drag && Math.abs(st.pitchT) < .02) st.pitchT = 0; if (Math.abs(st.yaw) < .004 && !st.yawT) st.yaw = 0; if (Math.abs(st.pitch) < .004 && !st.pitchT) st.pitch = 0; st.look = st.wide ? -px * .06 : 0;
    if (st.view) st.viewK += (1 - st.viewK) * (snap ? 1 : k * .6); if (target < 13.9 && st.view) st.view = null; if (target < 13) st.touched = false; if (!st.wide && s >= 13.99) { if (raw0 > 14.05) { st.touched = true; if (!st.view) A.setView(VIEW.living); } else if (raw0 < 13.95 && st.view) { st.touched = false; st.view = null; } } st.nightK += (st.nightT - st.nightK) * (snap ? 1 : k * .7); st.floorK += ((s > 10 || s < 1 ? st.floorT : 0) - st.floorK) * (snap ? 1 : k * .8);
    const wx = st.wide ? (s < .6 ? .145 : s > 2.9 && s < 3.95 ? .16 : s > 11.2 ? .055 : .15) : 0, wy = st.wide ? 0 : (s < .9 ? .17 : s > 10 && s < 11.2 ? .05 : s > 6.95 && s < 11.2 ? .11 : s < 11.2 ? .20 : raw0 > 14.05 && st.view ? .27 : .13); st.shiftX = (st.shiftX ?? wx) + (wx - (st.shiftX ?? wx)) * (snap ? 1 : k * .6); st.shiftY = (st.shiftY ?? wy) + (wy - (st.shiftY ?? wy)) * (snap ? 1 : k * .6);
    const drawn = A.render(s, now / 1000, snap ? 9 : dt);
    const showW = st.wipe >= 0 && s > 5.03; if (wipe.hidden === showW) wipe.hidden = !showW; if (showW) wipe.style.transform = `translateX(${st.wipe * st.w}px)`; if (s < 4.9 || s > 5.95) st.wipeUser = null;
    TAG.forEach((t, i) => {
      const on = s > t[4] && s < t[5], el = te[i]; if (on !== shown[i]) { shown[i] = on; el.style.opacity = on ? 1 : 0; } if (!on || !drawn) return; const ew = wide[i] ||= el.offsetWidth; let x, y;
      if (t[6] === 'r' || t[6] === 'l') { x = st.wipe * st.w + (t[6] === 'r' ? 24 : -24 - ew); y = 100; } else { const p = A.project(t[1], t[2], t[3]); x = p[0] - (t[6] === 'chalk' ? ew / 2 : 0); y = Math.max(p[1] - 14, st.wide ? 88 : 74); } x = clamp(x, 8, st.w - ew - 8); el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
    // keep it smooth: drop resolution first, fall back to pictures only if that is not enough
    if (raw < 250 && drawn) { acc += raw; frames++; } if (frames === 24) { const ms = acc / frames; frames = acc = 0; if (ms > 24 && dpr > .8) { dpr = Math.max(.75, dpr * .82); size(); } if (ms > 110 && dpr <= .8 && !params.has('3d')) { if (++slow > 1) { seen = false; stills(); } } else slow = 0; }
  }; requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stills(); });
}
measure(); addEventListener('load', measure); addEventListener('resize', measure);
// taps on the finish picker before the 3D is in are kept and played back
let early = []; $$('#pick [data-set] button').forEach((b) => b.addEventListener('click', () => { if (early) { $$('button', b.parentNode).forEach((x) => x.setAttribute('aria-pressed', x === b)); early = early.filter((x) => x.parentNode !== b.parentNode).concat(b); } }));
pics.start();
const begin = () => live().catch((e) => { console.error(e); stills(); });
if (calm || !hasGL() || navigator.connection?.saveData) stills(); else if (document.readyState === 'complete') begin(); else { let go = () => { go = () => {}; begin(); }; addEventListener('load', () => go()); setTimeout(() => go(), 2500); } // words and first picture come first
window.__acipl = { position, measure };
