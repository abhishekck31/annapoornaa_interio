// Downloads assets/3d/model.json + model.bin and turns the compressed buffers into ready-to-draw arrays.
// Runs in a worker where the browser allows one (worker.js), otherwise on the page in short pieces (loader.js).
export const TEXT = ''; // '.txt' on hosts that refuse .bin files: the same data as base64 text
const SZ = { p: 8, n: 4, u: 4, a: 4, z: 4, l: 4, cA: 4, cB: 4, o: 4 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export async function bytes(url) {
  const r = TEXT ? null : await fetch(url, { priority: 'low' }).catch(() => null);
  if (r?.ok) return new Uint8Array(await r.arrayBuffer());
  const t = await fetch(url + '.txt', { priority: 'low' }); if (!t.ok) throw new Error('Could not load ' + url);
  const s = await t.text(), u = new Uint8Array(s.length * .75 - (s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0)), C = 32768; // in parts, because atob on the whole file would block
  for (let i = 0, o = 0; i < s.length; i += C) { const b = atob(s.slice(i, i + C)); for (let j = 0; j < b.length; j++) u[o++] = b.charCodeAt(j); }
  return u;
}
const gunzip = async (u) => (u[0] === 31 && u[1] === 139 ? new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : u);

// ---- drafting lines: edges where two faces meet at more than 32 degrees ----
const NAMES = ['', 'foundation', 'structure', 'walls', 'openings', 'finishes', 'interiors'];
const KEY = { foot: 'foundation', plinth: 'foundation', col1: 'structure', col2: 'structure', slab1: 'structure', slab2: 'structure', wall1: 'walls', wall2: 'walls', wall3: 'walls', door: 'openings' };
const wanted = (d) => (/^(wall|slab[12]$)/.test(d.st) || ['foot', 'plinth', 'col1', 'col2', 'land', 'bound'].includes(d.st) || (['fin', 'door'].includes(d.st) && /concrete|alu|teakdark|blackmetal|terracotta|paver_l/.test(d.mat))) && d.mat !== 'glass' && !(d.st === 'bound' && d.grp === 'vtx' && d.mat === 'paint');
async function edges(d, P, Q, I, out, pause) { // P metres, Q the same points as whole numbers (exact to compare)
  const n = Q.length / 4, id = new Uint32Array(n), first = new Map(), cos = Math.cos(32 * Math.PI / 180), brick = d.mat === 'terracotta', v = NAMES.indexOf(KEY[d.st] || (d.mat === 'alu' ? 'openings' : 'finishes')) + (brick ? .45 : /blackmetal|teakdark/.test(d.mat) ? .3 : 0);
  for (let i = 0; i < n; i++) { const k = Q[i * 4] + Q[i * 4 + 1] * 65536 + Q[i * 4 + 2] * 4294967296; let j = first.get(k); if (j === undefined) { j = i; first.set(k, i); } id[i] = j; }
  const add = (a, b) => {
    a *= 3; b *= 3; const x = P[a], y = P[a + 1], z = P[a + 2], X = P[b], Y = P[b + 1], Z = P[b + 2]; if ((brick && y !== Y) || Math.hypot(x - X, y - Y, z - Z) < .05) return;
    const o = clamp((Math.min(y, Y) + 1.6) / 11) * .72 + Math.random() * .1; out.P.push(x, y, z, X, Y, Z); out.O.push(o, 0, o, 1); out.K.push(v, v);
  };
  const open = new Map(), N = new Float32Array(I.length);
  for (let t = 0; t < I.length; t += 3) {
    const a = id[I[t]], b = id[I[t + 1]], c = id[I[t + 2]]; if (a === b || b === c || a === c) continue;
    const ux = P[c * 3] - P[b * 3], uy = P[c * 3 + 1] - P[b * 3 + 1], uz = P[c * 3 + 2] - P[b * 3 + 2], wx = P[a * 3] - P[b * 3], wy = P[a * 3 + 1] - P[b * 3 + 1], wz = P[a * 3 + 2] - P[b * 3 + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx; const l = Math.hypot(nx, ny, nz) || 1; N[t] = nx /= l; N[t + 1] = ny /= l; N[t + 2] = nz /= l;
    for (const [p, q] of [[a, b], [b, c], [c, a]]) { const back = q * n + p, o = open.get(back); if (o !== undefined && o >= 0) { if (nx * N[o] + ny * N[o + 1] + nz * N[o + 2] <= cos) add(p, q); open.set(back, -1); } else { const k = p * n + q; if (!open.has(k)) open.set(k, t); } }
    if (!(t % 1536)) await pause?.();
  }
  for (const [k, o] of open) if (o >= 0) add(Math.floor(k / n), k % n);
}

export async function unpack(base, send, pause) {
  const [J, bin, D] = await Promise.all([fetch(base + 'model.json').then((r) => r.json()), bytes(base + 'model.bin').then(gunzip), import('../../vendor/meshopt.js').then(({ MeshoptDecoder: m }) => m.ready.then(() => m)).catch(() => import('../../vendor/meshopt-js.js').then((m) => m.MeshoptDecoder))]); // plain-script decoder where a host refuses WebAssembly
  const { objs, ...head } = J; send({ head: { ...head, n: objs.length } }); const out = { P: [], O: [], K: [] };
  for (const e of objs) {
    const at = {}; for (const k in e.at) { const [o, l] = e.at[k], b = new Uint8Array(e.nv * SZ[k]); D.decodeVertexBuffer(b, e.nv, SZ[k], bin.subarray(o, o + l)); at[k] = b; } await pause?.();
    const ib = new Uint8Array(e.ni * 4); D.decodeIndexBuffer(ib, e.ni, 4, bin.subarray(e.ix[0], e.ix[0] + e.ix[1])); let I = new Uint32Array(ib.buffer); if (e.nv < 65536) I = new Uint16Array(I);
    const Q = new Uint16Array(at.p.buffer), P = new Float32Array(e.nv * 3), k = e.sc / 65535; for (let i = 0; i < e.nv; i++) for (let j = 0; j < 3; j++) P[i * 3 + j] = e.lo[j] + Q[i * 4 + j] * k; // back to metres
    const uq = new Uint16Array(at.u.buffer), UV = new Float32Array(e.nv * 2), ku = e.usc / 65535; for (let i = 0; i < e.nv; i++) { UV[i * 2] = e.ulo[0] + uq[i * 2] * ku; UV[i * 2 + 1] = e.ulo[1] + uq[i * 2 + 1] * ku; } await pause?.();
    if (wanted(e)) await edges(e, P, Q, I, out, pause);
    if (e.st === 'mep' && /mep_[ewd]/.test(e.mat)) { const n = new Int8Array(at.n.buffer); for (let i = 0; i < e.nv; i++) for (let j = 0; j < 3; j++) P[i * 3 + j] += Math.max(-1, n[i * 4 + j] / 127) * .022; } // pipes a little thicker, so they read from outside
    const { at: _a, ix: _i, ...info } = e, m = { info, I, P, UV, n: new Int8Array(at.n.buffer), a: at.a, z: new Uint16Array(at.z.buffer), l: at.l && new Uint16Array(at.l.buffer), cA: at.cA, cB: at.cB, o: at.o };
    send({ mesh: m }, Object.values(m).filter((x) => x?.buffer).map((x) => x.buffer)); await pause?.();
  }
  const L = { P: new Float32Array(out.P), O: new Float32Array(out.O), K: new Float32Array(out.K) }; send({ lines: L }, [L.P.buffer, L.O.buffer, L.K.buffer]); send({ done: 1 });
}
