// Look around a finished room: one rendered 360 degree picture, turned by the hand. The view is bent a little (a Panini projection), so round things stay round near the edges.
export function pano(box) {
  const cv = box.querySelector('canvas'), still = box.querySelector('img'), hint = box.querySelector('.drag'), gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  const START = { living: [.0, -.03], kitchen: [-.02, -.1], bedroom: [.0, -.03], terrace: [.0, 0] }; let room = 'living', light = 'evening', yaw = 0, pit = -.03, vy = 0, vp = 0, down = null, tex = {}, mix = 1, from = null, to = null, live = false, vis = false, fov = 1.16, touched = false;
  const file = (r, l, s = '') => `assets/rooms/${r}-${l}${s}.webp`;
  const api = { set(k, v) { if (k === 'room') { room = v; [yaw, pit] = START[v]; } else light = v; still.src = file(room, light, '-s'); load(); } };
  if (!gl) { box.classList.add('flat'); return api; } // without a graphics chip the wide still is shown and can be scrolled sideways
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D a,b;uniform float m,f,r,y,q;
const float D=.6;
void main(){float X=v.x*r*f,Y=v.y*f,k=X*X/((D+1.)*(D+1.)),cl=(-k*D+sqrt(k*k*D*D-(k+1.)*(k*D*D-1.)))/(k+1.),S=(D+1.)/(D+cl),lo=atan(X,S*cl),la=atan(Y,S);vec3 d=vec3(sin(lo)*cos(la),sin(la),-cos(lo)*cos(la));float c=cos(q),s=sin(q);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float t=atan(d.x,-d.z)+y;vec2 u=vec2(fract(t/6.2831853+.5),acos(clamp(d.y,-1.,1.))/3.14159265);gl_FragColor=mix(texture2D(a,u),texture2D(b,u),m);}`));
  gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['a', 'b', 'm', 'f', 'r', 'y', 'q'].map((n) => [n, gl.getUniformLocation(pr, n)])); gl.uniform1i(U.a, 0); gl.uniform1i(U.b, 1);
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE), small = innerWidth < 900 || max < 4096;
  async function get(r, l) {
    const k = r + l; if (tex[k]) return tex[k]; return tex[k] = (async () => { const b = await createImageBitmap(await (await fetch(file(r, l, small ? '-m' : ''))).blob()); const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, b); b.close(); for (const [p, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, p, v); return t; })();
  }
  async function load() { if (!live) return; const k = room + light; let t; try { t = await get(room, light); } catch { delete tex[k]; return; } if (k !== room + light || t === to) return; from = to || t; to = t; mix = from === to ? 1 : 0; cv.classList.add('on'); draw(); }
  let raf = 0; const draw = () => { if (!raf && vis) raf = requestAnimationFrame(frame); };
  let t0 = 0;
  function frame(t) {
    raf = 0; const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t; if (!to) return;
    if (!down) { yaw += vy * dt; pit += vp * dt; vy *= Math.exp(-dt * 4); vp *= Math.exp(-dt * 6); } pit = Math.max(-.75, Math.min(.65, pit)); mix = Math.min(1, mix + dt * 2.2);
    if (!touched && !matchMedia('(prefers-reduced-motion:reduce)').matches) yaw += dt * .035;
    const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, from); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, to); const r = w / h, f = Math.tan(fov / 2) / Math.max(1, r / 1.5); gl.uniform1f(U.m, mix * mix * (3 - 2 * mix)); gl.uniform1f(U.f, f); gl.uniform1f(U.r, r); gl.uniform1f(U.y, yaw); gl.uniform1f(U.q, pit); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (down || !touched || Math.abs(vy) + Math.abs(vp) > .002 || mix < 1) draw();
  }
  const rad = () => fov / cv.clientHeight / Math.max(1, cv.clientWidth / cv.clientHeight / 1.5);
  cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, e.timeStamp]; cv.setPointerCapture(e.pointerId); touched = true; hint.classList.add('off'); vy = vp = 0; draw(); });
  cv.addEventListener('pointermove', (e) => { if (!down) return; const k = rad(), dx = (e.clientX - down[0]) * k, dy = (e.clientY - down[1]) * k, dt = Math.max(8, e.timeStamp - down[2]) / 1000; yaw -= dx; if (e.pointerType === 'mouse') pit += dy; vy = -dx / dt * .6; vp = e.pointerType === 'mouse' ? dy / dt * .4 : 0; down = [e.clientX, e.clientY, e.timeStamp]; draw(); });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { down = null; draw(); });
  box.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k) return; e.preventDefault(); touched = true; hint.classList.add('off'); vy += k[0] * .7; vp += k[1] * .5; draw(); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { live = true; load(); o.disconnect(); } }, { rootMargin: '90% 0px' }).observe(box);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; draw(); }).observe(box); addEventListener('resize', draw);
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cv.classList.remove('on'); });
  return api;
}
