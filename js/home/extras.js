// Sky, drafting lines, chalk plan, lamp glow and grass.
import * as T from '../../vendor/three.min.js';
import { EARTH } from './materials.js';
import { bytes } from './unpack.js';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };

export function makeSky() {
  const u = { h: { value: new T.Color() }, z: { value: new T.Color() }, stars: { value: 0 }, sd: { value: new T.Vector3(0, 1, 0) }, sc: { value: new T.Color() }, g: { value: new T.Color('#000') }, gk: { value: 0 }, uWipe: { value: -1 }, uTime: { value: 0 }, night: { value: 0 }, ex: { value: 1 } };
  const mat = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: u, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 h,z,sd,sc,g; uniform float stars,uWipe,uTime,gk,night,ex;
float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<5;i++){ a+=w*n2(p); p=p*2.03+17.; w*=.5; } return a; }
void main(){ vec3 q=normalize(d); float t=clamp((q.y+.05)/.8,0.,1.); vec3 m=mix(mix(z,vec3(dot(h,vec3(.33))),.50)+vec3(.02,.03,.03), mix(h,z,.45), night); float k=pow(t,.62); vec3 c=k<.42?mix(h,m,smoothstep(0.,1.,k/.42)):mix(m,z,smoothstep(0.,1.,(k-.42)/.58)); float s=max(dot(q,sd),0.);
 c += sc*(pow(s,60.)*.35+pow(s,6.)*.10)*(1.-night)*step(.001,dot(sc,vec3(1.)))*step(gk,.5);
 if (q.y>0. && gk<.5) { vec2 p=q.xz/(q.y+.16)*1.15; float f=fb(p*1.3+uTime*.004); float cl=smoothstep(.50,.86,f)*smoothstep(.0,.22,q.y); vec3 cc=mix(mix(h,vec3(1.),.55)*1.02, mix(h,vec3(1.),.35), night); c=mix(c,cc,cl*mix(.55,.35,night));
  if (stars>0.) { vec2 k=floor(q.xz/(q.y+.4)*220.); float r=h2(k); c+=step(.9975,r)*stars*.5*(.6+.4*sin(uTime*2.+r*900.))*smoothstep(.15,.5,q.y); } }
 if (q.y<0. && gk>.5) c=g; 
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 if (uWipe>=0. && gl_FragCoord.x>uWipe) { // drafting paper
  vec2 p=gl_FragCoord.xy; float a=min(abs(mod(p.x,32.)-16.),abs(mod(p.y,32.)-16.)), b=min(abs(mod(p.x,160.)-80.),abs(mod(p.y,160.)-80.)); vec3 k=vec3(.982,.984,.988); k-=vec3(.10,.085,.045)*step(a,.5)*.45+vec3(.15,.12,.06)*step(b,.5)*.6; gl_FragColor=vec4(k,1.); }
}` });
  const mesh = new T.Mesh(new T.SphereGeometry(1, 48, 32), mat); mesh.frustumCulled = false; mesh.renderOrder = -10;
  return { mesh, u, set(h, z, stars = 0, sd, sc, night = 0, g = null, ex = 1) { u.h.value.copy(h); u.z.value.copy(z); u.stars.value = stars; if (sd) u.sd.value.copy(sd); if (sc) u.sc.value.copy(sc); u.night.value = night; u.ex.value = ex; u.gk.value = 0; if (g) { u.g.value.set(g); u.gk.value = 1; } } };
}

export function buildLines(L, U) { // L: positions, draw order and part of each line, worked out in unpack.js
  const names = ['', 'foundation', 'structure', 'walls', 'openings', 'finishes', 'interiors'];
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(L.P, 3)); g.setAttribute('o', new T.BufferAttribute(L.O, 2)); g.setAttribute('k', new T.BufferAttribute(L.K, 1));
  const u = { uD: { value: 0 }, uA: { value: 1 }, uPick: { value: 0 }, uWipe: U.uWipe, uSketch: { value: 0 }, uX: { value: 0 }, uTime: U.uTime };
  const mat = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader: 'attribute vec2 o; attribute float k; varying vec2 vO; varying float vK; void main(){ vO=o; vK=k; vec4 p=modelViewMatrix*vec4(position,1.); p.xyz*=.9985; gl_Position=projectionMatrix*p; }',
    fragmentShader: `varying vec2 vO; varying float vK; uniform float uD,uA,uPick,uWipe,uSketch,uX,uTime; void main(){ if (uSketch<.5 && (uWipe<0. || gl_FragCoord.x<uWipe)) discard; float t=(uD*1.2-vO.x)/.2; if (vO.y>t) discard; float f=fract(vK), k=floor(vK+.01); float a=mix(.95,.34,step(.2,f)); a=mix(a,.22,step(.4,f)); if (uSketch>.5 && f>.2) discard; if (uX>.5 && (k>4.5 || k<.5)) discard; vec3 c=uX>.5 ? vec3(.33,.41,.62) : uSketch>.5 ? vec3(1.,.97,.90) : vec3(.05,.14,.44); if (uPick>.5) { if (abs(k-uPick)<.5) { c=vec3(.70,.46,.06); a=1.; } else a*=.38; } a+=smoothstep(.25,.0,t-vO.y)*step(uD,.999)*.6; gl_FragColor=vec4(c,a*uA); }` });
  const obj = new T.LineSegments(g, mat); obj.frustumCulled = false; obj.renderOrder = 8;
  return { obj, set(s, st) { const x = U.uXray.value; u.uX.value = x > 0 ? 1 : 0; if (x > 0) { obj.visible = true; u.uSketch.value = 1; u.uD.value = 1; u.uA.value = .6 * x; u.uPick.value = 0; return; } const sk = s > 2.2 && s < 3.1, dr = s > 3.95 && s < 5.95; obj.visible = sk || (dr && U.uWipe.value >= 0); u.uSketch.value = sk ? 1 : 0; u.uD.value = sk ? ss(2.25, 2.85, s) : ss(4.0, 4.42, s); u.uA.value = sk ? .85 * (1 - ss(2.92, 3.06, s)) : 1; u.uPick.value = st.pick ? names.indexOf(st.pick) : 0; } };
}

// The floor plan marked out on the ground in chalk powder, as it is on a real site.
const WALLS = [[0, 0, 4.2, 0], [4.2, 0, 4.2, 1.3], [4.2, 1.3, 4.55, 1.3], [5.85, 1.3, 6.5, 1.3], [6.5, 0, 6.5, 7.4], [0, 0, 0, 11], [0, 11, 1, 11], [5.4, 11, 7.4, 11], [9.7, 11, 10.5, 11], [10.5, 11, 10.5, 4.7], [6.5, 4.7, 8.9, 4.7], [9.8, 4.7, 10.5, 4.7], [6.5, 7.4, 10.5, 7.4]];
const THIN = [[1, 10.95, 5.4, 10.95], [1, 11.05, 5.4, 11.05], [7.4, 11, 9.7, 11], [6.5, -.7, 10.5, -.7], [6.5, -.7, 6.5, 0], [10.5, -.7, 10.5, 4.7], [5.3, 2.8, 5.3, 7.4], ...[...Array(10)].map((_, i) => [5.3, 2.8 + i * .51, 6.4, 2.8 + i * .51]), [3.1, 1.7, 4.1, 1.7], [4.1, 1.7, 4.1, 4.2], [4.1, 4.2, 3.1, 4.2], [3.1, 4.2, 3.1, 1.7], [1.8, 8.1, 4.1, 8.1], [4.1, 8.1, 4.1, 9.1], [4.1, 9.1, 1.8, 9.1], [1.8, 9.1, 1.8, 8.1], [7.1, 7.9, 8.2, 7.9], [8.2, 7.9, 8.2, 10], [8.2, 10, 7.1, 10], [7.1, 10, 7.1, 7.9], [9.8, 7.5, 9.8, 10.2], [6.7, 10.2, 9.8, 10.2]];
const DIM = [[0, -1.9, 10.5, -1.9], [0, -2.1, 0, -1.7], [6.5, -2.1, 6.5, -1.7], [10.5, -2.1, 10.5, -1.7], [-1.4, 0, -1.4, 11], [-1.6, 0, -1.2, 0], [-1.6, 5.6, -1.2, 5.6], [-1.6, 11, -1.2, 11]];
export function buildChalk(U) {
  const P = [], T2 = [], I = []; let tot = 0; const all = [...WALLS.map((w) => [...w, .11]), ...THIN.map((w) => [...w, .035]), ...DIM.map((w) => [...w, .03])], len = all.map((w) => Math.hypot(w[2] - w[0], w[3] - w[1])), sum = len.reduce((a, b) => a + b);
  all.forEach((w, i) => { const [a, b, c, d, r] = w, L = len[i], nx = -(d - b) / L * r, ny = (c - a) / L * r, k = P.length / 3; for (const [x, y, t, v] of [[a + nx, b + ny, 0, 1], [a - nx, b - ny, 0, -1], [c - nx, d - ny, 1, -1], [c + nx, d + ny, 1, 1]]) { P.push(x, .03, -y); T2.push((tot + t * L) / sum, v, r > .1 ? 1 : 0); } I.push(k, k + 1, k + 2, k, k + 2, k + 3); tot += L; });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('t', new T.Float32BufferAttribute(T2, 3)); g.setIndex(I); const u = { uD: { value: 0 }, uA: { value: 1 } };
  const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, vertexShader: 'attribute vec3 t; varying vec3 v; varying vec2 w; void main(){ v=t; w=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 v; varying vec2 w; uniform float uD,uA; float h2(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){ if (v.x>uD) discard; float n=n2(w*18.)*.55+n2(w*55.)*.45; float e=1.-abs(v.y); float a=smoothstep(.0,.45,e+ (n-.5)*.7)*(.62+.45*n); gl_FragColor=vec4(vec3(.98,.96,.90),a*uA); }` })); m.renderOrder = 3; m.frustumCulled = false;
  return { obj: m, set(s) { u.uD.value = ss(3.0, 3.62, s); u.uA.value = 1 - ss(3.88, 3.98, s) + (s > 5.95 ? 1 : 0); if (s > 5.95) { u.uD.value = 1; u.uA.value = 1 - ss(6.1, 6.35, s); } m.visible = s > 3 && (s < 3.99 || (s > 5.98 && s < 6.35)); } };
}

export function buildGlow(small) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,225,170,1)'); gr.addColorStop(.18, 'rgba(255,205,130,.42)'); gr.addColorStop(.5, 'rgba(255,190,110,.10)'); gr.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const tx = new T.CanvasTexture(c);
  const g = new T.Group(), out = [[-1.2, 1.05, 4.36, 1.3], [1.2, 1.05, 4.36, 1.3], [3.4, 1.05, 4.36, 1.3], [11.6, 1.05, 4.36, 1.3], [4.25, .4, 3.2, .8], [4.25, .4, 1.9, .8], [-.6, .4, 1, .8], [6.35, .4, 2.6, .8], [4.7, 2.95, .5, .7], [5.7, 2.95, .5, .7], [7.4, 6.6, .2, .7], [9.6, 6.6, .2, .7], [7.4, 3.1, -.4, .7], [9.6, 3.1, -.4, .7]], inn = [];
  for (let i = 0; i < 11; i++) { const a = i * 2.4, d = .1 + .04 * i; inn.push([2.45 + d * Math.cos(a), 3.55 + .21 * i, -(3 + d * Math.sin(a)), .62]); } for (const [px, y] of [[7.6, -8.45], [7.6, -9.45]]) inn.push([px, 2.03, y, .5]); inn.push([.53, 1.66, -6.5, .22], [.53, 1.66, -6.96, .22]);
  const mk = (l) => l.map(([a, b, d, r]) => { const s = new T.Sprite(new T.SpriteMaterial({ map: tx, blending: T.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false })); s.position.set(a, b, d); s.scale.setScalar(r); s.renderOrder = 9; g.add(s); return s; }); const o = mk(out), n = mk(inn);
  return { obj: g, set(k, s) { const inside = s > 11.3; for (const q of o) { q.material.opacity = k * .42; q.visible = k > .01 && !inside; } for (const q of n) { q.material.opacity = k * (inside ? .5 : .4); q.visible = k > .01; } } };
}

export async function buildGrass(small, U) {
  let b; try { b = await bytes('assets/3d/grass.bin'); } catch { return null; }
  // 12 bytes a tuft: x,z uint16 | rotation, scale | afternoon rgb | evening rgb | shade, spare
  const N = Math.floor(b.length / 12), n = small ? Math.floor(N * .4) : N, dv = new DataView(b.buffer, b.byteOffset), g = new T.InstancedBufferGeometry(), P = [], I = [], H = [];
  for (let k = 0; k < 4; k++) { const a = k * 1.6 + .3, cx = Math.cos(a), sx = Math.sin(a), o = P.length / 3, w = .009, ox = Math.cos(k * 2.4) * .035, oz = Math.sin(k * 2.4) * .035; for (const [t, ww, l] of [[0, 1, 0], [.55, .8, .012], [1, .05, .04]]) for (const e of [-1, 1]) { P.push(ox + cx * w * ww * e + sx * l, t * .085, oz + sx * w * ww * e - cx * l); H.push(t); } I.push(o, o + 1, o + 3, o, o + 3, o + 2, o + 2, o + 3, o + 5, o + 2, o + 5, o + 4); }
  g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('ht', new T.Float32BufferAttribute(H, 1)); g.setIndex(I); const A = new Float32Array(n * 4), LA = new Uint8Array(n * 4), LB = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) { const o = i * 12; A[i * 4] = -3.2 + dv.getUint16(o, true) / 65535 * 17; A[i * 4 + 1] = -14.6 + dv.getUint16(o + 2, true) / 65535 * 21; A[i * 4 + 2] = b[o + 4] / 255 * 6.283; A[i * 4 + 3] = .6 + b[o + 5] / 255 * .9; for (let j = 0; j < 3; j++) { LA[i * 4 + j] = b[o + 6 + j]; LB[i * 4 + j] = b[o + 9 + j]; } LA[i * 4 + 3] = (i * 97) % 256; }
  g.setAttribute('a', new T.InstancedBufferAttribute(A, 4)); g.setAttribute('la', new T.InstancedBufferAttribute(LA, 4, true)); g.setAttribute('lb', new T.InstancedBufferAttribute(LB, 4, true)); g.instanceCount = n;
  const u = { uA: { value: 1 }, uTime: U.uTime, uNight: U.uNight, uBake: U.uBake, uMA: U.uMA, uMB: U.uMB, uWipe: U.uWipe };
  const m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: 'attribute float ht; attribute vec4 a,la,lb; uniform float uTime,uNight,uBake,uMA,uMB,uA; varying vec3 c; void main(){ float s=sin(a.z),k=cos(a.z); vec3 p=position*a.w*vec3(1.,uA,1.); p=vec3(p.x*k-p.z*s,p.y,p.x*s+p.z*k); p.xz+=ht*ht*.014*vec2(sin(uTime*1.7+a.x*2.),cos(uTime*1.4+a.y*2.)); p+=vec3(a.x,.04,a.y); vec3 L=mix(pow(la.rgb,vec3(2.2))*uMA,pow(lb.rgb,vec3(2.2))*uMB,uNight); L=mix(vec3(1.5,1.4,1.2),L,uBake); vec3 g=mix(vec3(.035,.075,.012),vec3(.16,.27,.055),ht)*(.75+.6*la.a); c=g*L*mix(.55,1.25,ht); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
    fragmentShader: 'varying vec3 c; uniform float uWipe; void main(){ if (uWipe>=0. && gl_FragCoord.x>uWipe) discard; gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false;
  return { obj: m, set(k) { u.uA.value = k; m.visible = k > .02; } };
}

// The cut face of the ground on either side of the plot, for the foundation scene.
export function buildEarth(map, U) {
  const P = [], q = (x0, x1, y0, y1) => P.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0); q(-80, -3.2, -14, .02); q(13.8, 90, -14, .02); q(-3.2, 13.8, -14, -2.3);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
  const m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { tC: { value: map }, tE: U.tE }, vertexShader: 'varying vec3 c; void main(){ vec4 w=modelMatrix*vec4(position,1.); c=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'varying vec3 c; uniform sampler2D tC; float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }\n' + EARTH + '\nvoid main(){ vec3 e=earth(c,-c.y,pow(texture2D(tC,c.xy/3.).rgb,vec3(2.2)),pow(texture2D(tC,c.xy/1.1+.3).rgb,vec3(2.2))); gl_FragColor=vec4(e*1.5,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; return m;
}
