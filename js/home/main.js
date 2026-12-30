import { film } from './film.js';
import { pano } from './pano.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
window.__film = film($('#process'));
const p = pano($('#pano'));
$$('.ctl [data-set]').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', g).forEach((x) => x.setAttribute('aria-pressed', x === b)); p.set(g.dataset.set, b.dataset.v); }));
