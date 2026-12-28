// Brings the 3D home in without holding up the page: files download quietly, a worker unpacks the model,
// pictures are decoded off the page's thread, and meshes are built a few at a time.
import * as T from '../../vendor/three.min.js';
import { makeMaterial, SPEC, U } from './materials.js';
import { pacer, breathe } from './pace.js';

// ---- pictures ----
let flips; // can this browser decode upside down, away from the page, with see-through parts left alone?
const canFlip = () => flips ??= (async () => { try { const d = new ImageData(1, 2); d.data.set([255, 0, 0, 255, 0, 0, 255, 255]); const c = document.createElement('canvas'); c.width = 1; c.height = 2; const x = c.getContext('2d', { willReadFrequently: true }); x.putImageData(d, 0, 0); const png = await new Promise((r) => c.toBlob(r)); const b = await createImageBitmap(png, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); x.drawImage(b, 0, 0); return x.getImageData(0, 0, 1, 1).data[2] > 200; } catch { return false; } })();
let flat; const plain = () => { if (!flat) { flat = document.createElement('canvas'); flat.width = flat.height = 1; const x = flat.getContext('2d'); x.fillStyle = 'rgb(128,128,205)'; x.fillRect(0, 0, 1, 1); } return flat; };
export function picture(url, set = {}, late = false) { // a texture that fills in when its file has arrived; .ready says when. late: a smooth surface stands in until .swap()
  const t = Object.assign(new T.Texture(), { colorSpace: T.NoColorSpace }, set); if (late) { t.image = plain(); t.needsUpdate = true; } const put = (im, flip) => { const go = () => { t.image = im; t.flipY = flip; t.needsUpdate = true; }; if (late) t.swap = () => { t.dispose(); go(); }; else go(); };
  const load = async () => {
    const r = await fetch(url, { priority: 'low' }); if (!r.ok) throw new Error(url); const blob = await r.blob();
    if (await canFlip()) { const b = await createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); put(b, false); }
    else { const im = new Image(), u = URL.createObjectURL(blob); im.src = u; await im.decode(); URL.revokeObjectURL(u); put(im, true); }
    return t;
  }; if (late) t.load = load; else { t.ready = load(); t.ready.catch(() => {}); } return t;
}

// ---- model: in a worker if we can, on the page in small pieces if not ----
function feed(base, take) {
  return new Promise((ok, no) => {
    let w, begun = false; const here = async () => { try { const { unpack } = await import('./unpack.js'); await unpack(base, take, pacer(5)); ok(); } catch (e) { no(e); } };
    try { w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); } catch { return here(); }
    w.onmessage = ({ data }) => { if (data.err) { w.terminate(); return begun ? no(new Error(data.err)) : here(); } begun = true; take(data); if (data.done) { w.terminate(); ok(); } };
    w.onerror = (e) => { e.preventDefault?.(); w.terminate(); begun ? no(new Error('unpack')) : here(); }; w.postMessage(base);
  });
}

export async function loadHome({ small, env, each }) {
  const A = 'assets/', q = small ? 'm' : 'd', cache = {}, all = [], late = [], meshes = [], queue = []; let head, lines, over = false;
  const img = (url, rep, l) => cache[url] || ((l ? late : all).push(cache[url] = picture(url, rep ? { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, anisotropy: small ? 4 : 8 } : { anisotropy: small ? 2 : 4 }, l)), cache[url]);
  const tex = (n, k) => img(`${A}tex/${n}_${k}.webp`, 1, k === 'n'), lm = (g, s) => img(`${A}3d/${g}_${s}_${q}.webp`, 0);
  const fed = feed(new URL(A + '3d/', document.baseURI).href, (m) => { if (m.head) head = m.head; else if (m.lines) lines = m.lines; else if (m.mesh) queue.push(m.mesh); }).finally(() => { over = true; });
  fed.catch(() => {}); for (const g of ['ext', 'ctxh', 'ctx', 'site', 'low', 'fur', 'int']) for (const s of 'BA') lm(g, s); // these start downloading at once; the rest are asked for as the meshes arrive
  const pause = pacer(6), il = (b, n) => new T.InterleavedBufferAttribute(new T.InterleavedBuffer(b, 4), n, 0, true);
  while (!over || queue.length) {
    const d = queue.shift(); if (!d) { await Promise.race([fed.catch(() => {}), new Promise((r) => setTimeout(r, 30))]); continue; }
    const e = d.info; if (!SPEC[e.mat]) continue; U.uMA.value = head.M.A; U.uMB.value = head.M.B;
    const g = new T.BufferGeometry(); g.setIndex(new T.BufferAttribute(d.I, 1)); g.setAttribute('position', new T.BufferAttribute(d.P, 3)); g.setAttribute('normal', il(d.n, 3)); g.setAttribute('uv', new T.BufferAttribute(d.UV, 2)); g.setAttribute('aA', new T.BufferAttribute(d.a, 4, true)); g.setAttribute('aZ', new T.BufferAttribute(d.z, 2, true));
    const o = { ...e, lm: !!d.l, vx: !!d.cA, ao: !!d.o && e.st !== 'backfill', own: /^ctx/.test(e.st) || (e.st === 'land' && /asphalt|kerb/.test(e.mat)), inside: e.grp === 'int' || (e.grp === 'fur') };
    if (d.l) { g.setAttribute('aL', new T.BufferAttribute(d.l, 2, true)); o.rA = head.RG.A?.[e.grp]; o.rB = head.RG.B?.[e.grp]; o.lA = lm(e.grp, 'A'); o.lB = lm(e.grp, 'B'); }
    if (d.cA) { g.setAttribute('cA', il(d.cA, 3)); g.setAttribute('cB', il(d.cB, 3)); }
    if (d.o) g.setAttribute('aO', il(d.o, 1));
    const m = new T.Mesh(g, makeMaterial(e.mat, o, tex, env)); m.name = e.name; m.userData = { st: e.st, lay: e.lay, grp: e.grp, mat: e.mat }; m.frustumCulled = false;
    if (SPEC[e.mat].glass || SPEC[e.mat].sheer) m.renderOrder = 5; meshes.push(m); each(m); await pause();
  }
  await fed; await breathe(); return { meshes, lines, tex, pictures: all, late };
}
