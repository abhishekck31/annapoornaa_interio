// The build film: a row of rendered pictures, moved by the scroll. No live 3D, so every phone and laptop gets the same quality.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function film(root) {
  const stage = root.querySelector('#stage'), cv = root.querySelector('#film'), cx = cv.getContext('2d', { alpha: false }), arts = [...root.querySelectorAll('.step')], ticks = [...root.querySelectorAll('.six6 li')], lines = root.querySelector('#lines');
  const S = JSON.parse(root.dataset.steps), len = S.reduce((a, s) => a + s[2], 0), saver = navigator.connection?.saveData;
  const phone = matchMedia('(max-width:900px) and (orientation:portrait)'); let every = 1, kind, N, dir, blobs, bits, order, busy, cur = -1, shown = -1, want = 0, on = false, started = false;
  let off = 0;
  const setup = () => { off = parseFloat(getComputedStyle(stage).top) || 0;
    const k = phone.matches ? 'p' : 'd'; if (k === kind) return; kind = k; N = 161; dir = `assets/film/${k}/`; blobs = new Map(); bits?.forEach((b) => b.close?.()); bits = new Map(); busy = 0; shown = -1;
    every = saver ? 4 : k === 'p' ? 2 : +root.dataset.every || 1; order = []; const seen = new Set(); // a coarse pass first, then the gaps
    for (const st of [16, 8, 4, 2, 1]) if (st >= every) for (let i = 0; i < N; i += st) if (!seen.has(i)) { seen.add(i); order.push(i); }
    lines.src = k === 'p' ? lines.dataset.p : lines.dataset.d;
  };
  const name = (i) => dir + String(i).padStart(3, '0') + '.webp';
  const pull = () => { // four at a time, the ones near the reader first once the coarse pass is in
    while (started && busy < 4 && order.length) {
      let q = 0; if (blobs.size > 10) { let best = 1e9; order.forEach((i, j) => { const d = Math.abs(i - want) + j * .02; if (d < best) { best = d; q = j; } }); }
      const i = order.splice(q, 1)[0], map = blobs, tries = 0; busy++;
      fetch(name(i)).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { map.set(i, b); if (map === blobs) paint(true); }).catch(() => {}).finally(() => { if (map === blobs) { busy--; pull(); } });
    }
  };
  const near = (f) => { let a = -1, b = -1; for (let i = Math.floor(f); i >= 0; i--) if (blobs.has(i)) { a = i; break; } for (let i = Math.ceil(f); i < N; i++) if (blobs.has(i)) { b = i; break; } return [a < 0 ? b : a, b < 0 ? a : b]; };
  const making = new Set();
  const ready = (i) => { // decoded pictures are kept only around the reader, to stay light on memory
    if (i < 0 || bits.has(i) || making.has(i) || !blobs.has(i)) return bits.get(i); making.add(i); const m = bits;
    createImageBitmap(blobs.get(i)).then((b) => { making.delete(i); if (m !== bits) return b.close(); bits.set(i, b); if (bits.size > 22) { const far = [...bits.keys()].sort((x, y) => Math.abs(y - want) - Math.abs(x - want)); while (bits.size > 18) { const k = far.shift(); bits.get(k).close(); bits.delete(k); } } paint(true); }).catch(() => making.delete(i));
  };
  const put = (b, a) => { const w = cv.width, h = cv.height, k = Math.max(w / b.width, h / b.height), W = b.width * k, H = b.height * k; cx.globalAlpha = a; cx.drawImage(b, (w - W) / 2, (h - H) * (kind === 'p' ? .5 : w / h > 2.2 ? .45 : 0), W, H); };
  const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, kind === 'p' ? 2 : 1.5); const w = Math.round(r.width * d), h = Math.round(r.height * d); if (w && (w !== cv.width || h !== cv.height)) { cv.width = w; cv.height = h; shown = -1; } };
  let last = '';
  function paint(force) {
    if (!on && !force) return; const f = want, [a, b] = near(f); if (a < 0) return; const A = ready(a), B = ready(b); for (const d of [1, 2, 3, 4, -1, -2]) { const [x, y] = near(clamp(f + d, 0, N - 1)); ready(x); ready(y); }
    let p = A || B; if (!p) { let best = 1e9; bits.forEach((v, i) => { const d = Math.abs(i - f); if (d < best) { best = d; p = v; } }); } if (!p) return;
    const t = A && B && a !== b ? (f - a) / (b - a) : 0, key = `${bits.size && A ? a : 'x'}|${B ? b : 'x'}|${t.toFixed(3)}|${cv.width}x${cv.height}`; if (key === last && A) return; last = key;
    put(p, 1); if (t > .01) put(B, t); cv.classList.add('on');
  }
  let y = -1, aim = 0, then = 0; const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const tick = (now = 0) => {
    if (!on) return; requestAnimationFrame(tick); const dt = Math.min(64, now - then); then = now; const r = root.getBoundingClientRect(), vh = innerHeight, p = clamp((off - r.top) / Math.max(1, r.height - stage.offsetHeight)) * len; if (p !== y) { y = p;
      let i = 0, q = p; while (i < S.length - 1 && q > S[i][2]) { q -= S[i][2]; i++; } const u = clamp(q / S[i][2]), hold = .16; // each step rests a moment before it moves on
      const v = clamp((u - hold * .5) / (1 - hold)); aim = (S[i][3] + (S[i][4] - S[i][3]) * v) * (N - 1);
      if (i !== cur) { cur = i; arts.forEach((e, j) => e.classList.toggle('on', j === i)); ticks.forEach((e, j) => { e.classList.toggle('now', j === S[i][1] - 1); e.classList.toggle('done', j < S[i][1] - 1); if (j === S[i][1] - 1) e.querySelector('a').setAttribute('aria-current', 'step'); else e.querySelector('a').removeAttribute('aria-current'); }); }
      const st = S[i][1], same = S.map((s, j) => [s, j]).filter(([s]) => s[1] === st), before = same.filter(([, j]) => j < i).reduce((z, [s]) => z + s[2], 0), all = same.reduce((z, [s]) => z + s[2], 0); ticks[st - 1].style.setProperty('--p', clamp((before + q) / all));
      lines.style.opacity = S[i][0] === 'design' ? clamp((u - .12) / .22) * (1 - clamp((u - .86) / .14)) : 0; lines.style.clipPath = S[i][0] === 'design' ? `inset(0 ${100 - clamp((u - .1) / .5) * 100}% 0 0)` : '';
    }
    const near1 = Math.round(aim / every) * every, gap = near1 - want; // it settles on a whole picture, so a pause is always sharp
    want = calm.matches || Math.abs(gap) < .01 || Math.abs(gap) > 40 ? near1 : want + gap * (1 - Math.exp(-dt / 85)); // a mouse wheel moves in jumps, the film does not
    size(); paint();
  };
  setup(); phone.addEventListener('change', () => { setup(); pull(); });
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }, { rootMargin: '20% 0px' }).observe(root);
  const go = () => { if (!started) { started = true; pull(); } };
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); go(); } }, { rootMargin: '250% 0px' }).observe(root); // starts well before it is needed
  if (document.readyState === 'complete') setTimeout(go, 2500); else addEventListener('load', () => setTimeout(go, 2500));
  return { get at() { return want; }, get loaded() { return blobs.size; } };
}
