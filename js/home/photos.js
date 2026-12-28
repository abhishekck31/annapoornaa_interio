// Where the scroll rests, the live scene settles into a full light-traced render of the same view.
// Each picture is mapped by direction from the exact spot it was made at, so it fits any window shape.
import * as T from '../../vendor/three.min.js';
import { picture } from './loader.js';
export async function createPhotos(R) {
  let list; try { const r = await fetch('assets/photos/photos.json', { priority: 'low' }); if (!r.ok) return null; list = await r.json(); } catch { return null; }
  const u = { t: { value: null }, k: { value: 0 }, inv: { value: new T.Matrix4() }, cw: { value: new T.Matrix4() }, pb: { value: new T.Matrix4() }, w: { value: new T.Vector4() } };
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const obj = new T.Mesh(g, new T.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'uniform mat4 inv; uniform mat4 cw,pb; varying vec3 d; void main(){ vec4 q=inv*vec4(position.xy,1.,1.); d=(mat3(cw)*(q.xyz/q.w))*mat3(pb); gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: 'uniform sampler2D t; uniform float k; uniform vec4 w; varying vec3 d; void main(){ vec2 a=d.xy/-d.z; vec2 p=(a-w.xz)/(w.yw-w.xz); if (d.z>=0.||p.x<0.||p.x>1.||p.y<0.||p.y>1.) discard; vec4 c=texture2D(t,p); vec2 e=smoothstep(vec2(0.),vec2(.012),p)*smoothstep(vec2(0.),vec2(.012),1.-p); gl_FragColor=vec4(c.rgb,c.a*k*e.x); }' }));
  obj.frustumCulled = false; obj.renderOrder = 60; obj.visible = false;
  const tex = {}, up = []; // up: decoded, waiting for a quiet frame to go to the graphics chip
  const load = (n) => (tex[n] ??= picture(`assets/photos/${n}.webp`, { generateMipmaps: false, minFilter: T.LinearFilter, anisotropy: 1 }).ready.then((t) => { up.push([n, t]); return t; }, () => { tex[n] = 0; }));
  const send = () => { const q = up.shift(); if (q) { R.initTexture(q[1]); tex[q[0]] = q[1]; } return !!q; };
  const names = Object.keys(list), B = new T.Matrix4(); let cur = '', k = 0;
  const pick = (s, asp) => { let b = null; for (const n of names) if (Math.abs(list[n].s - s) < .0016) b = n.split('.')[0]; if (!b) return ''; const v = asp >= (s > 11.3 ? .8 : 1.25) ? '.D' : asp < .8 ? '.P' : ''; return v && list[b + v] ? b + v : ''; };
  return { obj, list, send, get cur() { return cur; }, get k() { return k; },
    async first(s, asp) { const n = pick(s, asp); if (!n) return; await load(n); while (send()); this.set(s, asp, true, 0); if (cur === n) k = 1; }, // open on the picture itself, so the page never flashes from photo to model
    near(s, asp) { const v = asp >= .8 ? '.D' : '.P'; for (const n of names) if (n.endsWith(v) && list[n].s > s - 1.2 && list[n].s < s + (s < .5 ? 1 : 2.4)) load(n); },
    set(s, asp, ok, dt) { // returns how much of the picture is on screen, 0 to 1
      const n = pick(s, asp), on = ok && n && tex[n]?.isTexture; if (on && n !== cur && k < .02) { cur = n; const P = list[n], a = new T.Vector3(...P.P), b = new T.Vector3(...P.L); B.lookAt(a, b, new T.Vector3(0, 1, 0)); u.pb.value.copy(B); u.w.value.set(...P.w); u.t.value = tex[n]; }
      const want = on && n === cur ? 1 : 0; k += Math.sign(want - k) * Math.min(Math.abs(want - k), dt * (want ? 2.2 : 5)); obj.visible = k > .003; u.k.value = k * k * (3 - 2 * k); return k; },
    covers(fov, asp, sx, sy, look) { const P = list[cur]; if (!P) return false; const v = Math.tan(fov * Math.PI / 360), h = v * asp, w = P.w, e = Math.abs(look) * 1.6; return -h * (1 + 2 * sx) - e > w[0] && h * (1 - 2 * sx) + e < w[1] && -v * (1 + 2 * sy) > w[2] - .012 && v * (1 - 2 * sy) < w[3] + .012; },
    aim(cam) { u.inv.value.copy(cam.projectionMatrixInverse); u.cw.value.copy(cam.matrixWorld); } };
}
