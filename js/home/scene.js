// The 3D story: one home, built in the light of one day.
import * as T from '../../vendor/three.min.js';
import { U, SPEC, depthMaterial } from './materials.js';
import { loadHome, picture } from './loader.js';
import { pacer, breathe, sleep } from './pace.js';
import { createPhotos } from './photos.js';
import { buildLines, buildChalk, buildGlow, buildGrass, buildEarth, makeSky } from './extras.js';

const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const C = (h) => new T.Color(h);

// ---- camera: [story position, camera xyz, look-at xyz, fov, sideways shift] ----
const CAM = [
  [0, [-6.2, 2.1, 17.6], [6.1, 3.75, -3], 40], [.75, [-8.5, 3.6, 18.4], [5.6, 3.6, -3], 40],
  [1.45, [-15, 10.5, 24], [4.6, 7.5, -4], 44], [1.75, [-15, 11.5, 23], [4.8, 7.2, -4], 44],
  [2.1, [-5.2, 6, 17], [5.2, .8, -4], 40], [2.8, [-4.2, 5.2, 16], [5.2, 1.6, -4], 40],
  [3.35, [3.2, 17.5, 5.5], [5.2, 0, -4.4], 42], [3.85, [6.2, 18.5, 2.6], [5.3, 0, -4.8], 40],
  [4.25, [-14, 12.5, 16.5], [5.2, 2.9, -4.6], 33], [4.85, [-12, 9.5, 19], [5.2, 3.1, -4.2], 33],
  [5.2, [-4.6, 4.6, 20], [5.3, 3.3, -3.6], 36], [5.8, [-3.6, 4.1, 20.2], [5.3, 3.3, -3.6], 36],
  [6.15, [-6, 6.4, 12.5], [4.2, -.4, -2.6], 40], [6.5, [-.6, 2.7, 8.4], [3.4, -.75, -.6], 40], [6.8, [1.2, 2.2, 8.2], [4.1, -.6, -.6], 40],
  [7.15, [-3.2, 5.0, 13.4], [4.8, 1.2, -4], 40], [7.7, [-4.0, 5.7, 14.6], [5.3, 2.2, -3.8], 40], [7.95, [-4.4, 5.7, 15], [5.2, 2.8, -3.9], 40],
  [8.4, [-4.5, 4.5, 15.8], [5.1, 3.1, -3.7], 40], [8.65, [-4.0, 4.1, 16.2], [5.2, 3.25, -3.6], 40], [8.95, [-3.9, 4.2, 16.2], [5.2, 3.3, -3.6], 40],
  [9.35, [-4.4, 6.0, 15.4], [5.2, 2.9, -4.6], 38], [9.8, [-5.2, 5.4, 15.6], [5.2, 3, -4.4], 38],
  [10.25, [-5.2, 4.2, 17], [5.4, 3.3, -3.6], 40], [10.85, [-5.2, 2.6, 17.4], [6, 3.6, -3], 39.6],
  [11.0, [1.2, 2.1, 12.4], [5.3, 2.5, -2], 46], [11.22, [5.0, 1.95, 4.4], [5.2, 2.1, -3], 52], [11.36, [5.15, 1.95, .2], [5.0, 2.0, -6], 62], [11.5, [5.0, 1.95, -2.3], [3.2, 1.9, -7], 68],
  [11.68, [4.9, 1.95, -4.9], [1.2, 2.5, -1.6], 70], [11.95, [4.6, 1.95, -5.3], [1.5, 1.95, -.5], 70],
  [12.25, [4.2, 1.85, -3.6], [2.3, 1.85, -8.2], 66], [12.5, [4.6, 1.85, -6.6], [8.6, 1.5, -9.4], 64], [12.8, [5.05, 1.6, -8.2], [9.9, 1.6, -10.1], 64],
  [13.1, [1.6, 2.1, -1.6], [5.0, 2.0, -6.4], 72], [13.95, [.95, 1.95, -.95], [4.9, 1.95, -5.6], 74], [14.2, [.95, 1.95, -.95], [4.9, 1.95, -5.6], 74], [15, [.95, 1.95, -.95], [4.9, 1.95, -5.6], 74],
];
const DAYX = 7.4, EVX = 1.6; // exposure indoors, by day and with the lamps on
// ---- light: story position -> sky, sun, exposure, baked state ----
const LIGHT = [ // s, horizon, zenith, sunIntensity, sunColour, sunDir(xyz), exposure, bake, night, stars
  [0, '#fbe3c6', '#d9dce6', 0, '#ffffff', [-.4, .5, .8], 1.12, 1, 1, 0], [1.0, '#fbe3c6', '#d9dce6', 0, '#ffffff', [-.4, .5, .8], 1.12, 1, 1, 0], [1.4, '#ece9e3', '#fbfaf8', 0, '#ffffff', [-.4, .5, .8], 1.25, 1, 1, 0], [1.55, '#ece9e3', '#fbfaf8', 0, '#ffffff', [-.4, .5, .8], 1.25, 1, 1, 0], [1.85, '#f7dcc0', '#d3dae6', .3, '#ffb27a', [-.8, .18, .5], 1.2, 1, 1, 0],
  [2.15, '#f9dcbc', '#c3d2e4', 2.1, '#ffd3a8', [-.8, .22, .5], 1.05, 0, 0, 0], [3.2, '#f7e6d0', '#b9cfe5', 2.8, '#ffe0bc', [-.5, .56, .6], 1, 0, 0, 0], [3.9, '#f6ecdd', '#b4cce4', 3.0, '#ffe8c9', [-.45, .62, .62], 1, 0, 0, 0],
  [4.05, '#f6ecdd', '#b4cce4', 2.8, '#ffe8c9', [-.4, .5, .8], 1.05, 1, 0, 0], [5.85, '#f6ecdd', '#b4cce4', 2.8, '#ffe8c9', [-.4, .5, .8], 1.05, 1, 0, 0],
  [6.05, '#f6ecdd', '#b4cce4', 3.0, '#ffe8c9', [-.62, .55, .56], 1, 0, 0, 0], [7.5, '#f4eee3', '#aac6e3', 3.6, '#ffedd2', [-.55, .62, .56], .95, 0, 0, 0], [8.96, '#f4ebdd', '#aec8e3', 3.5, '#ffebcf', [-.55, .60, .58], .95, 0, 0, 0], [9.18, '#ece9e3', '#fbfaf8', 1.5, '#fff6ea', [-.45, .72, .6], 1.2, 0, 0, 0], [9.74, '#ece9e3', '#fbfaf8', 1.5, '#fff6ea', [-.45, .72, .6], 1.2, 0, 0, 0], [9.94, '#f6ecdd', '#b4cce4', 3.4, '#ffeed6', [-.45, .66, .66], .95, 0, 0, 0],
  [10.3, '#f6ecdd', '#b4cce4', 3.2, '#ffe6c6', [-.42, .50, .80], 1, 0, 0, 0], [10.72, '#f6ecdd', '#b4cce4', 3.2, '#ffe6c6', [-.42, .50, .80], 1.02, 0, 0, 0], [10.95, '#f6ecdd', '#b4cce4', 3.2, '#ffe6c6', [-.42, .50, .80], 1.05, 1, 0, 0],
  [11.3, '#f6ecdd', '#b4cce4', 0, '#ffffff', [-.4, .5, .8], 1.2, 1, 0, 0], [11.5, '#f6ecdd', '#b4cce4', 0, '#ffffff', [-.4, .5, .8], DAYX, 1, 0, 0], [12.95, '#f6ecdd', '#b4cce4', 0, '#ffffff', [-.4, .5, .8], DAYX, 1, 0, 0],
  [13.2, '#fbe3c6', '#d9dce6', 0, '#ffffff', [-.4, .5, .8], EVX, 1, 1, 0], [15, '#fbe3c6', '#d9dce6', 0, '#ffffff', [-.4, .5, .8], EVX, 1, 1, 0],
].map((k) => ({ s: k[0], h: C(k[1]), z: C(k[2]), si: k[3], sc: C(k[4]), sd: new T.Vector3(...k[5]).normalize(), ex: k[6], bk: k[7], nt: k[8], st: k[9] }));
const DAYIN = LIGHT.find((l) => l.s === 12.95);
// ---- when each stage of work appears and is cleared away: [in0, in1, out0, out1] ----
const WORK = {
  backfill: 'dig', heaps: [6.12, 6.3, 9.9, 10.15], stock: [6.0, 6.2, 9.95, 10.2], rebar1: [6.28, 6.5], foot: [6.42, 6.78], plinth: [6.9, 7.1], gslab: [7.02, 7.2], col1: [7.12, 7.36], props: [7.28, 7.46, 7.98, 8.1], beam1: [7.4, 7.55], slabbar1: [7.46, 7.62, 8.2, 8.21], rebar2: [7.44, 7.58, 7.9, 7.91],
  slab1: [7.58, 7.76], col2: [7.72, 7.86], slab2: [7.86, 7.99], wall1: [8.06, 8.55], wall2: [8.4, 8.82], wall3: [8.78, 8.97], scaf: [8.1, 8.4, 10.5, 10.68], mep: [9.05, 9.6, 10.1, 10.11],
  fin: [10.2, 10.72], floor: [10.2, 10.4], door: [10.5, 10.7], furn: [10.45, 10.85], lights: [10.6, 10.8], bound: [10.5, 10.72], land: [10.5, 10.72], plants: [10.62, 10.92], ctx: 'ctx', ctxtree: 'ctx', soil: 'on',
};
const TEMP = new Set(['heaps', 'stock', 'rebar1', 'props', 'slabbar1', 'rebar2', 'scaf', 'mep', 'backfill']);
const LIFT = [0, .9, 3.7, 6.5, 8.6, 0];
const PARTS = { foundation: ['foot', 'plinth', 'gslab'], structure: ['col1', 'beam1', 'slab1', 'col2', 'slab2'], walls: ['wall1', 'wall2', 'wall3'], openings: null, finishes: null, interiors: ['furn'] };
const partOf = (d) => d.st === 'furn' ? 'interiors' : /^wall/.test(d.st) ? 'walls' : PARTS.structure.includes(d.st) ? 'structure' : PARTS.foundation.includes(d.st) ? 'foundation' : (d.st === 'door' || /alu|glass/.test(d.mat)) ? 'openings' : (d.st === 'fin' || d.st === 'floor') ? 'finishes' : null;

function track(K, s, get) { // smooth (monotone) interpolation through keyframes
  let i = 0; while (i < K.length - 2 && s > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], t = clamp((s - a[0]) / h), o = [];
  const p = K[Math.max(0, i - 1)], n = K[Math.min(K.length - 1, i + 2)], A = get(a), B = get(b), P = get(p), N = get(n);
  for (let j = 0; j < A.length; j++) {
    const d = (B[j] - A[j]) / h, d0 = a[0] - p[0] ? (A[j] - P[j]) / (a[0] - p[0]) : 0, d1 = n[0] - b[0] ? (N[j] - B[j]) / (n[0] - b[0]) : 0;
    let m0 = d0 * d <= 0 ? 0 : 2 / (1 / d0 + 1 / d), m1 = d1 * d <= 0 ? 0 : 2 / (1 / d1 + 1 / d); const t2 = t * t, t3 = t2 * t;
    o.push(A[j] * (2 * t3 - 3 * t2 + 1) + m0 * h * (t3 - 2 * t2 + t) + B[j] * (-2 * t3 + 3 * t2) + m1 * h * (t3 - t2));
  } return o;
}

export async function createScene({ canvas, small, still = false, start = 0 }) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }), gl = R.getContext(), pause = pacer(6);
  R.debug.checkShaderErrors = false; // asking for the report makes the browser wait for every shader
  R.toneMapping = T.AgXToneMapping; R.outputColorSpace = T.SRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.setSize(64, 64, false);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .08, 400), sky = makeSky(); scene.add(sky.mesh);
  const sun = new T.DirectionalLight('#fff', 0); sun.castShadow = true; sun.shadow.mapSize.setScalar(small ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 2; const sc = sun.shadow.camera; sc.left = -13; sc.right = 13; sc.top = 13; sc.bottom = -13; sc.near = 1; sc.far = 60; scene.add(sun, sun.target); sun.target.position.set(5.2, 2, -4.4);
  const pm = new T.PMREMGenerator(R), envOf = (h, z, g) => { const q = makeSky(); q.set(C(h), C(z), 0, new T.Vector3(-.4, .5, .8).normalize(), C('#ffd9ae'), 0, g); const s2 = new T.Scene(); s2.add(q.mesh); return pm.fromScene(s2, 0, .1, 300).texture; };
  const roomPic = ['A', 'B'].map((k) => picture(`assets/3d/room_${k}.webp`, { generateMipmaps: false, minFilter: T.LinearFilter })); // the lit room seen from its middle, afternoon and evening, for reflections
  const photosP = still ? null : createPhotos(R).then((p) => { p?.near(start, innerWidth / innerHeight); return p; }), grassP = buildGrass(small, U); photosP?.catch(() => {}); grassP.catch(() => {});
  await breathe(); const envA = envOf('#f6ecdd', '#b4cce4', '#a59684'); await breathe(); const envB = envOf('#d9b48c', '#8f919b', '#3c352e'), env = { sky: envA, room: envA }; await breathe();

  const home = new T.Group(); scene.add(home); let door = null; cam.updateMatrixWorld();
  const { meshes, lines: edge, tex, pictures, late } = await loadHome({ small, env, each(m) {
    const d = m.userData; d.part = partOf(d); d.own = !!m.material.u.uBake; m.visible = false; home.add(m);
    if (!['plants', 'ctx', 'ctxtree', 'lights', 'furn', 'land'].includes(d.st) && !SPEC[d.mat].glass && d.mat !== 'strata') { m.castShadow = true; m.customDepthMaterial = depthMaterial(m.material); }
    m.receiveShadow = !/^e_/.test(d.mat) && !['ctx', 'ctxtree'].includes(d.st);
    if (d.st === 'door') (door ||= []).push(m);
    R.compile(m, cam, scene); // hands the shader over; the browser builds it on its own threads
  } });
  const lines = buildLines(edge, U), chalk = buildChalk(U), glow = buildGlow(small); scene.add(lines.obj, chalk.obj, glow.obj);
  const tE = tex('section', 'x'); tE.anisotropy = 4; U.tE.value = tE; const earth = buildEarth(tex('soil', 'c'), U); scene.add(earth);
  { // earth lip where the open plot meets the ground around it
    const g = new T.BoxGeometry(17.02, .34, 21.02); g.translate(5.3, -.142, -4.1); const lip = new T.Mesh(g, [0, 1, 2, 3, 4, 5].map((i) => new T.MeshBasicMaterial({ color: '#5a3a26', side: T.BackSide, visible: i !== 2 && i !== 3 }))); lip.userData.lip = 1; scene.add(lip); scene.userData.lip = lip;
  }
  await pause(); const grass = await grassP; if (grass) scene.add(grass.obj); await pause();

  const photos = await photosP; if (photos) scene.add(photos.obj);
  const extra = [sky.mesh, lines.obj, chalk.obj, glow.obj, earth, scene.userData.lip, grass?.obj, photos?.obj].filter(Boolean); for (const o of extra) { R.compile(o, cam, scene); await pause(); }
  const st = { look: 0, touched: false, s: 0, yaw: 0, pitch: 0, yawT: 0, pitchT: 0, wipeUser: null, pick: null, night: null, view: null, floor: 0, w: 1, h: 1, dpr: 1, last: -1, dirty: true };
  // room reflections, from the two pictures of the lit room
  const envPic = (t) => {
    const m = new T.Mesh(new T.SphereGeometry(1, 48, 32), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, toneMapped: false, uniforms: { t: { value: t } }, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: 'varying vec3 d; uniform sampler2D t; void main(){ vec3 q=normalize(d); gl_FragColor=vec4(pow(texture2D(t,vec2(atan(q.x,q.z)/6.2831853+.5,asin(clamp(q.y,-1.,1.))/3.14159265+.5)).rgb,vec3(2.2)),1.); }' })); m.frustumCulled = false;
    const q = new T.Scene(); q.add(m); return pm.fromScene(q, 0, .1, 300).texture;
  };
  let roomA, roomB, envState = '';
  function setEnv(n) { const k = n > .5 ? 'B' : 'A'; if (k === envState || !roomA) return; envState = k; for (const m of meshes) m.material.envMap = m.material.defines.BOXENV ? (k === 'A' ? roomA : roomB) : (k === 'A' ? envA : envB); }

  let shadowAt = -1, shadowN = 0;
  function prog(name, s) {
    const w = WORK[name]; if (w === 'on') return 1; if (w === 'ctx') return 1; if (s < 2) return TEMP.has(name) ? (name === 'backfill' ? 1 : 0) : 1;
    if (w === 'dig') return s < 6.02 ? 1 : s < 6.7 ? 1 - ss(6.04, 6.3, s) : ss(6.74, 6.95, s);
    if (s >= 3.95 && s < 6) return TEMP.has(name) ? (name === 'backfill' ? 1 : 0) : 1; // drawings and the 3D model show the finished home
    if (!w) return 1; if (w[2] && s > w[2]) return 1 - ss(w[2], w[3], s); return clamp((s - w[0]) / (w[1] - w[0]));
  }
  function apply(s) {
    // light
    let i = 0; while (i < LIGHT.length - 2 && s > LIGHT[i + 1].s) i++; const a = LIGHT[i], b = LIGHT[i + 1], t = ss(a.s, b.s, s), hz = a.h.clone().lerp(b.h, t), zn = a.z.clone().lerp(b.z, t), sd = a.sd.clone().lerp(b.sd, t).normalize();
    let night = lerp(a.nt, b.nt, t), ex = lerp(a.ex, b.ex, t); const bk = lerp(a.bk, b.bk, t), inside = ss(11.3, 11.45, s);
    if (s > 13 && s < 14) { // the evening switch-on: the room dims, then lamplight spreads from the chandelier
      const on = ss(13.42, 13.72, s); U.uDim.value = lerp(1, .10, ss(13.0, 13.3, s)); night = s > 13.36 ? 1 : 0; U.uLamp.value = s > 13.36 ? on * 15 - 1 : 99; ex = lerp(DAYX, EVX, ss(13.36, 13.5, s)); if (s < 13.36) ex = DAYX;
    } else { U.uDim.value = 1; U.uLamp.value = 99; }
    if (s >= 14 && st.night !== null) { night = st.nightK; ex = lerp(DAYX, EVX, night); hz.copy(DAYIN.h).lerp(LIGHT[LIGHT.length - 1].h, night); zn.copy(DAYIN.z).lerp(LIGHT[LIGHT.length - 1].z, night); }
    if (s >= 13 && s < 14) { const k = ss(13.0, 13.34, s); hz.copy(C('#f6ecdd')).lerp(C('#fbe3c6'), k); zn.copy(C('#b4cce4')).lerp(C('#d9dce6'), k); if (s < 13.36) { hz.multiplyScalar(lerp(1, .5, k)); zn.multiplyScalar(lerp(1, .5, k)); } }
    U.uBake.value = bk; U.uNight.value = night; R.toneMappingExposure = ex; sky.set(hz, zn, lerp(a.st, b.st, t) * (night > .5 ? 1 : .0), sd, a.sc.clone().lerp(b.sc, t), Math.max(night, ss(9.02, 9.18, s) * (1 - ss(9.78, 9.92, s))), null, ex);
    U.uHaze.value.copy(hz).multiplyScalar((night > .5 ? 1. : 1.15) / Math.max(ex, .6)); sun.color.copy(a.sc).lerp(b.sc, t); sun.intensity = lerp(a.si, b.si, t) * 1.5; sun.position.copy(sun.target.position).addScaledVector(sd, 30); setEnv(night); scene.environmentIntensity = 1;
    U.uEnvI.value.set(lerp(.9, .28, inside), lerp(.9, 1, inside));
    // drawing / slider
    const paper = s > 3.9 && s < 6; let wipe = -1; if (paper) { const auto = s < 5 ? 0 : lerp(0, .56, ss(5.02, 5.3, s)); wipe = st.wipeUser !== null && s > 5.05 ? st.wipeUser : auto; if (s > 5.72) wipe = lerp(wipe, 1.02, ss(5.72, 5.86, s)); if (wipe >= 1) wipe = -1; }
    st.wipe = wipe; U.uWipe.value = wipe < 0 ? -1 : wipe * st.w * st.dpr; sky.u.uWipe.value = U.uWipe.value;
    // building
    const ex1 = ss(1.02, 1.42, s), fly = ss(1.66, 1.95, s), gone = s < 2 ? 1 - ss(1.72, 1.94, s) : 1, land6 = s >= 3.9 && s < 6.02 ? ss(3.9, 4.02, s) * (1 - ss(5.88, 6.0, s)) : 1, ctx = 1 - ss(1.02, 1.3, s) * (1 - ss(1.9, 2.12, s)) - ss(9.02, 9.18, s) * (1 - ss(9.78, 9.92, s));
    U.uPlaster.value = s < 2 || (s > 3.9 && s < 6) ? 9 : lerp(-1, 9, ss(9.86, 10.22, s)); U.uPaint.value = s < 2 || (s > 3.9 && s < 6) ? 9 : lerp(-1, 9, ss(10.12, 10.42, s)); U.uXray.value = ss(9.02, 9.18, s) * (1 - ss(9.78, 9.92, s)); U.uGlowK.value = U.uXray.value;
    { const k = s > 6.8 ? 1 - ss(6.86, 6.98, s) : ss(6.34, 6.52, s); U.uCut.value = k > 0 ? lerp(-14, .12, k) : -99; }
    for (const m of meshes) {
      const d = m.userData, u = m.material.u; let p = prog(d.st, s), al = 1, li = 0;
      if (s < 2) { li = LIFT[d.lay] * ex1 + (d.lay ? (d.lay * 2.2 + 1) * fly : 0); if (d.st !== 'soil' && d.st !== 'backfill') al = d.lay || !['land', 'bound', 'plants'].includes(d.st) ? gone : 1 - ss(1.5, 1.8, s); }
      if (s >= 3.9 && s < 6.02 && !['soil', 'backfill', 'ctx', 'ctxtree'].includes(d.st)) al = land6;
      if (U.uXray.value > 0) { const x = U.uXray.value; if (d.st === 'scaf' || d.st === 'stock' || d.st === 'heaps') al = Math.min(al, 1 - x); if (/^(slab|beam|col|ctx)/.test(d.st)) al = Math.min(al, 1 - x); }
      const street = d.st === 'land' && /asphalt|kerb/.test(d.mat); if (WORK[d.st] === 'ctx') al = d.st === 'ctxtree' ? (1 - ss(.9, 1.2, s) * (1 - ss(11.0, 11.1, s))) : ctx;
      if (street || (d.st === 'land' && d.mat === 'paver')) { p = street ? 1 : Math.max(p, .225); al = Math.max(al, 1); }
      if (s >= 2 && s < 3.9 && !['soil', 'backfill', 'ctx', 'ctxtree'].includes(d.st)) p = 0;
      if (d.mat === 'strata' && WORK[d.st]) al = 1;
      if (d.own) { u.uNight.value = s < 1.95 || s > 11 ? night : 0; u.uBake.value = 1; }
      if (d.st === 'ctx' && d.mat === 'boug' && (s >= 2 && s < 3.9 || s >= 6 && s < 10.7)) p = 0; // garden petals only once there is a garden
      u.uP.value = p; u.uAlpha.value = al; u.uLift.value = li; u.uPickThis.value = st.pick && d.part === st.pick ? 1 : 0; m.visible = p > .0005 && al > .004;
    }
    if (s >= 10.95 || s < 1) for (const m of meshes) if (m.userData.lay === 0 && ['soil', 'backfill', 'foot', 'plinth'].includes(m.userData.st)) m.visible = false;
    const op = ss(11.14, 11.3, s) * (1 - ss(11.46, 11.66, s)); for (const m of door || []) { const hx = 5.78, hz2 = -1.285, an = op * 1.75; m.rotation.y = an; const cs = Math.cos(an), sn = Math.sin(an); m.position.set(hx - (cs * hx + sn * hz2), 0, hz2 - (-sn * hx + cs * hz2)); }
    U.uFloorMix.value = st.floorK || 0;
    scene.userData.lip.visible = s > 1.95 && s < 11 && U.uCut.value < -20; earth.visible = U.uCut.value > -14; earth.position.z = -U.uCut.value; lines.set(s, st); chalk.set(s); glow.set(night * (s < 2 ? 1 - ex1 : 1) * bk, s); if (grass) grass.set((s < 1.5 ? 1 - ss(1.3, 1.5, s) : s > 3.9 && s < 6 ? land6 : ss(10.72, 10.95, s)), wipe);
    if (bk < 1 && s > 2 && s < 11 && s !== shadowAt && (!small || ++shadowN % 2 || Math.abs(s - shadowAt) > .1 || s === st.last)) { R.shadowMap.needsUpdate = true; shadowAt = s; } st.last = s;
  }
  function camera(s, t) {
    let [px, py, pz, tx, ty, tz, f] = track(CAM, s, (k) => [...k[1], ...k[2], k[3]]); const asp = st.w / st.h, inside = s > 11.3;
    if (st.view && s >= 14) { const v = st.view, k = st.viewK; px = lerp(st.from[0], v[0], k); py = lerp(st.from[1], v[1], k); pz = lerp(st.from[2], v[2], k); tx = lerp(st.from[3], v[3], k); ty = lerp(st.from[4], v[4], k); tz = lerp(st.from[5], v[5], k); f = v[6]; }
    st.cur = [px, py, pz, tx, ty, tz];
    const P = new T.Vector3(px, py, pz), L = new T.Vector3(tx, ty, tz), D = P.clone().sub(L);
    if (inside) { // look around from where you stand
      const dir = L.sub(P), r = dir.length(), yaw = Math.atan2(dir.x, dir.z) + st.yaw * 1.6, pit = clamp(Math.asin(dir.y / r) + st.pitch * .9, -.7, .8); L.set(P.x + r * Math.sin(yaw) * Math.cos(pit), P.y + r * Math.sin(pit), P.z + r * Math.cos(yaw) * Math.cos(pit));
    } else { const r = D.length(), yaw = Math.atan2(D.x, D.z) + st.yaw * 1.5, p0 = Math.asin(D.y / r), pit = clamp(p0 + st.pitch * .7, Math.min(.02, p0), 1.45); P.set(L.x + r * Math.sin(yaw) * Math.cos(pit), Math.max(.5, L.y + r * Math.sin(pit)), L.z + r * Math.cos(yaw) * Math.cos(pit)); }
    if (asp < 1.25 && !inside) { const k = lerp(1, 1.5, clamp((1.25 - asp) / .45)); P.sub(L).multiplyScalar(k).add(L); } if (asp < 1 && inside) f = Math.min(88, f * lerp(1, 1.18, clamp((1 - asp) / .5)));
    U.uNear.value = asp < 1 && s > 2 && s < 11.05 ? P.distanceTo(L) * .66 : 0; cam.position.copy(P); cam.lookAt(L); cam.rotateOnWorldAxis(new T.Vector3(0, 1, 0), st.look); cam.fov = f; cam.aspect = asp;
    const sx = st.shiftX || 0, sy = st.shiftY || 0; cam.setViewOffset(st.w, st.h, -sx * st.w, sy * st.h, st.w, st.h); cam.updateProjectionMatrix();
  }
  let seen = '', full = false, quiet = 0;
  const api = {
    st, cam, scene, R, meshes, U, info: () => R.info,
    resize(w, h, dpr) { st.w = w; st.h = h; st.dpr = dpr; R.setPixelRatio(dpr); R.setSize(w, h, false); st.dirty = true; },
    render(s, time, dt = 9) {
      st.s = s; const asp = st.w / st.h, now = [s, st.yaw, st.pitch, st.look, st.shiftX, st.shiftY, st.w, st.h, st.dpr, st.pick, st.wipeUser, st.viewK, st.view, st.nightK, st.floorK, st.touched, st.held, st.paint].join(), same = now === seen; seen = now;
      if (photos) { photos.near(s, asp); if (same || photos.k > .99) photos.send(); }
      if (same && full && photos.k > .999) return false; // a finished picture fills the screen and nothing has changed
      quiet = same && !full ? quiet + 1 : 0; if (quiet % 2) { if (!photos || photos.k === 0) return false; } // only leaves and clouds are moving
      U.uTime.value = time; sky.u.uTime.value = time; apply(s); camera(s, time); full = false;
      if (photos) {
        const k = photos.set(s, asp, !st.held && Math.abs(st.yaw) + Math.abs(st.pitch) < .012 && !st.view && !st.touched, dt); full = k > .999 && photos.covers(cam.fov, asp, st.shiftX || 0, st.shiftY || 0, st.look); photos.obj.visible = k > .003;
        cam.updateMatrixWorld(); photos.aim(cam); home.visible = !full; if (full) { if (R.shadowMap.needsUpdate) { R.shadowMap.needsUpdate = false; shadowAt = -1; } lines.obj.visible = chalk.obj.visible = glow.obj.visible = false; if (grass) grass.obj.visible = false; earth.visible = false; scene.userData.lip.visible = false; }
      }
      R.render(scene, cam); return true;
    },
    first: (s) => photos?.first(s, st.w / st.h),
    get calm() { return full || quiet > 1; }, get photo() { return photos ? photos.k : 0; },
    project(x, y, z) { const v = new T.Vector3(x, y, z).project(cam); return [(v.x * .5 + .5) * st.w, (-v.y * .5 + .5) * st.h, v.z < 1]; },
    setView(v) { st.from = st.cur.slice(); st.view = v; st.viewK = 0; },
    setColour(names, hex) { st.paint = (st.paint || 0) + 1; for (const m of meshes) if (names.includes(m.userData.mat)) m.material.color.set(hex); },
    dispose() { R.dispose(); },
  };
  // ---- get everything onto the graphics chip before it is shown, a little at a time ----
  const settled = async () => { const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); for (let i = 0; i < 400; i++) { const r = gl.clientWaitSync(f, 0, 0); if (r === gl.ALREADY_SIGNALED || r === gl.CONDITION_SATISFIED || r === gl.WAIT_FAILED) break; await sleep(i < 4 ? 2 : 8); } gl.deleteSync(f); };
  const shaders = [...meshes, ...extra].flatMap((o) => o.material || []).map((m) => R.properties.get(m).currentProgram).filter(Boolean);
  for (const p of new Set(shaders)) while (!p.isReady()) await sleep(20);
  await settled();
  for (const t of new Set(pictures)) { try { await t.ready; } catch { continue; } R.initTexture(t); await settled(); }
  await settled(); st.w = st.h = 64;
  { const [a, b] = await Promise.all(roomPic.map((t) => t.ready.then((x) => x, () => null))); roomA = a ? envPic(a) : envA; await breathe(); roomB = b ? envPic(b) : envB; await breathe(); }
  { // draw every object once, out of sight, so nothing has to be prepared during the first scroll
    apply(8.6); camera(8.6, 0); const list = [...meshes, ...extra], hide = () => { for (const o of list) o.visible = false; }; hide(); R.toneMappingExposure = 1; let n = 4;
    for (let i = 0; i < list.length;) { const t = performance.now(), part = list.slice(i, i += n); for (const o of part) o.visible = true; R.shadowMap.needsUpdate = true; R.render(scene, cam); hide(); const ms = performance.now() - t; n = Math.max(1, Math.min(24, Math.round(n * (ms < 4 ? 2 : ms > 9 ? .5 : 1)))); await settled(); }
    for (const o of extra) o.visible = true; envState = ''; shadowAt = -1;
  }
  api.weigh = async (s) => { let best = 1e9; for (let i = 0; i < 3; i++) { apply(s); camera(s, 0); if (photos) photos.obj.visible = false; home.visible = true; await settled(); const t = performance.now(); R.render(scene, cam); await settled(); best = Math.min(best, performance.now() - t); } seen = ''; return best; }; // how long one full frame takes here
  api.finish = async (idle) => { const got = late.map((t) => t.load().catch(() => null)); for (const [i, t] of late.entries()) { if (!await got[i]) continue; if (idle) await idle(); t.swap(); R.initTexture(t); seen = ''; } }; // fine surface grain, added once the home is on screen
  api.dbg = () => ({ roomA, roomB, envA });
  return api;
}
