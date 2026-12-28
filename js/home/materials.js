// Every surface in the home. tex = file in assets/tex, tile = metres per repeat.
import * as T from '../../vendor/three.min.js';

const M = (tex, tile, tint, rough, metal = 0, extra = {}) => ({ tex, tile: [].concat(tile), tint, rough, metal, ...extra });
export const SPEC = {
  paint: M('plaster', 2, '#f7f4ee', .85, 0, { wall: 1 }), paint_in: M('plaster', 2, '#f8f6f1', .8, 0, { wall: 1 }), ceil: M(null, 1, '#f8f6f2', .9), dark: M(null, 1, '#17181a', .8),
  concrete: M('concrete', 2.4, '#ffffff', .75), conc_new: M('render', 2.4, '#d8d6d2', .9), pcc: M('render', 2, '#b9b6b0', .95), soilfill: M('soil', 3, '#f0dab6', .95, 0, { dull: .30 }),
  soil: M('soil', 3, '#f0dab6', .95, 0, { dull: .30 }), strata: M('soil', 3, '#ffffff', .95, 0, { strata: 1 }), sand: M('render', 1.2, '#e0b878', .95), gravel: M('asphalt', 1.2, '#ffffff', .95, 0, { boost: 2.4 }),
  steel: M(null, 1, '#6f5a4c', .55, .5), steel_b: M(null, 1, '#a9adb0', .3, 1), prop: M(null, 1, '#b4552e', .5, .3), scaf: M(null, 1, '#a3a8ac', .4, .5), ply: M('oakfloor', 2.4, '#e8c090', .8), plank: M('oakfloor', 2.4, '#ecc896', .8), blockpc: M('render', 1, '#d6d1c8', .95, 0, { vary: .16 }), cement: M('linen', 1, '#c3bba8', .9),
  mep_e: M(null, 1, '#e0950f', .4, 0, { glow: .5 }), mep_w: M(null, 1, '#1f63d0', .4, 0, { glow: .5 }), mep_d: M(null, 1, '#6f7b8a', .4, 0, { glow: .25 }), mep_box: M(null, 1, '#fff1cc', .4, 0, { glow: 2. }), tank: M(null, 1, '#23262c', .5),
  terracotta: M('terracotta', 1, '#ffffff', .86, 0, { vary: .22 }), terracotta_p: M('terracotta', 1, '#ffffff', .8), stone: M('stone', 1.8, '#ffffff', .8), stone_t: M('stone', 1.8, '#d0d0d0', .6),
  teakdark: M('walnut', [1.2, 2.4], '#ead2b4', .42, 0, { vary: .12 }), teakceil: M('teak', [1.2, 2.4], '#fff2e0', .5), teakdeck: M('teak', [1.2, 2.4], '#e8dccb', .6), teaktop: M('walnut', [1.2, 2.4], '#ffeed6', .35), walnut: M('walnut', [1.2, 2.4], '#fff0dc', .4),
  floor: M('marble', 3.2, '#ffffff', .12, 0, { polish: 1 }), quartz: M('quartz', 2.4, '#ffffff', .15), splash: M('quartz', 2.4, '#fbf8f2', .2), greenmarble: M('greenmarble', 1.6, '#ffffff', .12),
  alu: M(null, 1, '#26282b', .45, .3), blackmetal: M(null, 1, '#1d1f22', .45, .4), brass: M(null, 1, '#d3a657', .26, 1), tv: M(null, 1, '#08090b', .08), solar: M(null, 1, '#101a38', .15, .2),
  glass: M(null, 1, '#cfdfe4', .02, 0, { glass: .05 }), glassrail: M(null, 1, '#d6ebea', .02, 0, { glass: .10 }), water: M(null, 1, '#0d1f24', .04, 0, { water: 1 }),
  paver: M('paver', 1.6, '#ffffff', .85), paver_l: M('render', 2, '#efe6d8', .8), kerb: M('render', 2, '#d5d2cb', .9), asphalt: M('asphalt', 3, '#fff2e2', .97, 0, { boost: 1.7 }), grass: M('grass', 1.6, '#ffffff', .95),
  bark: M('bark', 1, '#ffffff', .9), leaf_champa: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1 }), leaf_palm: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1, boost: 1.15 }), leaf_dark: M('foliage', 1, '#e6ecd8', .4, 0, { leaf: 1, boost: 1.2 }), leaf_lime: M('foliage', 1, '#fffbd0', .4, 0, { leaf: 1 }), leaf_lin: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1 }), leaf_tree: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1, boost: 1.45 }), leaf_tuft: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1 }), leaf_shaft: M(null, 1, '#8d9c50', .5), leafcore: M(null, 1, '#1c2814', .95), cane: M(null, 1, '#9a9450', .5), petal: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1 }), boug: M('foliage', 1, '#ffffff', .4, 0, { leaf: 1 }), bract: M(null, 1, '#b5447f', .7), lime: M(null, 1, '#9fb63a', .4), mango: M(null, 1, '#e6a02c', .4), marigold: M(null, 1, '#e58a1c', .8),
  pot: M('render', 1.2, '#f0ebe0', .8), sofa: M('boucle', .42, '#e2d8c6', .95), cush_gold: M('linen', .5, '#c39a52', .95), cush_navy: M('linen', .5, '#4d5f8c', .95), cush_navy_c: M(null, 1, '#1c2a5e', .25), cush_ivory: M('linen', .5, '#f1ebdf', .95), cush_rust: M('linen', .5, '#a86a4a', .95),
  cane_weave: M('caneweave', .22, '#ffffff', .55, 0, { cut: 1 }), fluted: M(null, 1, '#efe9dd', .5), rug: M('rug', 1, '#ffffff', .95), sheer: M(null, 1, '#fbf6ea', .9, 0, { sheer: 1 }),
  book1: M(null, 1, '#4a5a80', .6), book2: M(null, 1, '#cbb996', .6), book3: M(null, 1, '#9a5f45', .6), book4: M(null, 1, '#e6dfd0', .6),
  cab: M(null, 1, '#ebe6dc', .35), cabwall: M(null, 1, '#f1ede4', .35), island: M('teak', [1.2, 2.4], '#f2e2cc', .5), onyx: M(null, 1, '#ffdca0', .4, 0, { emit: [.55, 1.5] }),
  nb1: M('plaster', 2, '#e9e3d6', .85), nb2: M('plaster', 2, '#dccfba', .85), nb3: M('plaster', 2, '#cfcfc4', .85), nb4: M('plaster', 2, '#d2b9a4', .85), nbglass: M(null, 1, '#262a2c', .15), earth: M('soil', 5, '#b9a893', .95, 0, { dull: .30 }),
  dryleaf: M(null, 1, '#7a5a30', .9), manhole: M(null, 1, '#2c2c2e', .6, .6), patch: M('asphalt', 3, '#b8b4ae', .95, 0, { boost: 2.2 }),
  mixer: M(null, 1, '#b06a3e', .5, .2), wire: M(null, 1, '#15161a', .6), pole: M('render', 2, '#b9b5ab', .9), scoot_r: M(null, 1, '#5e1c1a', .25), scoot_b: M(null, 1, '#23364f', .25), tyre: M(null, 1, '#141416', .9), cloth1: M(null, 1, '#d9c9a8', .95), cloth2: M(null, 1, '#b98468', .95), cloth3: M(null, 1, '#8d99a6', .95), cloth4: M(null, 1, '#e9e6df', .95), pebble: M('render', 1, '#9b8d7c', .95, 0, { vary: .3 }), puddle: M(null, 1, '#2a201a', .03), weed: M('foliage', 1, '#fff4cc', .4, 0, { leaf: 1 }), railing: M(null, 1, '#2b2d31', .5, .2), bluebarrel: M(null, 1, '#56687c', .4),
  ceram: M(null, 1, '#efeae0', .42, 0), ceram_blue: M(null, 1, '#3c4f78', .30, 0), page: M(null, 1, '#ece4d2', .95, 0), book5: M(null, 1, '#6d7358', .7, 0), book6: M(null, 1, '#3a3a3c', .7, 0), cush_tan: M('linen', .5, '#a07c5c', .7, 0), throw: M('boucle', .35, '#d8c6a8', .97, 0), runner: M('linen', .35, '#e4d8c2', .95, 0), fringe: M(null, 1, '#e6dfcf', .95, 0), switch: M(null, 1, '#f3f1ec', .35, 0), placemat: M('linen', .18, '#bda884', .95, 0), potsoil: M(null, 1, '#2e221a', .98, 0), sinkwell: M(null, 1, '#4a4c4e', .35, .8), travertine: M('travertine', 1.6, '#ffffff', .45, 0), art1: M('art1', 1, '#ffffff', .85, 0), silver: M(null, 1, '#c9ccce', .35, .9), nbframe: M(null, 1, '#d9d6cf', .4, 0), nbbase: M('render', 2, '#8f8a82', .9, 0), glassware: M(null, 1, '#e4ecec', .02, 0, { glass: .16 }),
  e_cove: M(null, 1, '#ffdcab', 1, 0, { emit: [.35, 5] }), e_spot: M(null, 1, '#ffe6c4', 1, 0, { emit: [.5, 9] }), e_globe: M(null, 1, '#ffe9c8', 1, 0, { emit: [.9, 4.2] }), e_bulb: M(null, 1, '#ffd79a', 1, 0, { emit: [.5, 9] }), e_flame: M(null, 1, '#ffb84d', 1, 0, { emit: [5, 9] }), e_wall: M(null, 1, '#ffd08a', 1, 0, { emit: [.5, 7] }), e_shade: M(null, 1, '#ffdcae', 1, 0, { emit: [.7, 4] }), e_win: M(null, 1, '#ffd9a0', 1, 0, { emit: [.02, .9] }),
};

// ---- shared uniforms -------------------------------------------------------
export const U = {
  uTime: { value: 0 }, uBake: { value: 1 }, uNight: { value: 1 }, uDim: { value: 1 }, uLamp: { value: 99 }, uLampPos: { value: new T.Vector3(2.45, 4.3, -3) },
  uMA: { value: 1 }, uMB: { value: 1 }, uWipe: { value: -1 }, uPlaster: { value: 9 }, uPaint: { value: 9 }, uXray: { value: 0 }, uCut: { value: -99 }, uNear: { value: 0 },
  tE: { value: null }, uInk: { value: new T.Color('#00104f') }, uEnvI: { value: new T.Vector2(1, 1) }, uHaze: { value: new T.Color('#fff') }, uPick: { value: -1 }, uGlowK: { value: 0 },
  uBoxMin: { value: new T.Vector3(.2, .45, -10.8) }, uBoxMax: { value: new T.Vector3(10.4, 7, -.2) }, uBoxPos: { value: new T.Vector3(3.9, 1.9, -5.4) }, uFloorMix: { value: 0 },
};

// layers of a Bengaluru plot: topsoil, red laterite, weathered rock
export const EARTH = `uniform sampler2D tE; vec3 earth(vec3 c,float d,vec3 a,vec3 b){ float dd=max(d,0.); if (dd>4.9) dd=3.2+abs(mod(dd-4.9,3.4)-1.7); float mx=1.-abs(mod((c.x+3.2)/17.,2.)-1.); vec3 e=pow(texture2D(tE,vec2(mx,1.-(dd+.04)/5.08)).rgb,vec3(2.2))*vec3(.74,.62,.56); return e*mix(1.,.4,smoothstep(4.6,9.,d)); }`;
const VERT_HEAD = `
attribute vec4 aA; attribute vec2 aZ;
#ifdef LM
attribute vec2 aL; varying vec2 vL;
#endif
#ifdef VX
attribute vec3 cA; attribute vec3 cB; varying vec3 vCA; varying vec3 vCB;
#endif
#ifdef AOV
attribute float aO; varying float vAO;
#endif
uniform float uP, uLift, uSpread, uDrop, uTime;
varying vec2 vU; varying vec3 vW; varying vec4 vPart; varying float vClip;
float easeO(float t){ t=1.-t; return 1.-t*t*t; }
`;
const VERT_BODY = `
vU = uv; 
#ifdef LM
vL = aL;
#endif
#ifdef VX
vCA = cA; vCB = cB;
#endif
#ifdef AOV
vAO = aO;
#endif
float knd = floor(aA.w*4. + .001);
float pp = clamp((uP*1.3 - aA.x)/.3, 0., 1.);
vPart = vec4(pp, fract(aA.w*4.), knd, 0.);
vW = (modelMatrix*vec4(transformed,1.)).xyz;
#ifdef LEAF
transformed.xz += vec2(sin(uTime*1.3+vW.x*1.7+vW.y), cos(uTime*1.1+vW.z*1.9))*.012*smoothstep(.3,3.,vW.y);
#endif
#ifdef GLOW
transformed += normal*.022;
#endif
vec2 zr = aZ*15. - 3.;
vClip = mix(zr.x-.01, zr.y+.02, easeO(pp));
if (knd < .5) transformed.y += (1.-easeO(pp))*uDrop;
if (knd > 1.5) transformed.y += (1.-easeO(pp))*.35;
transformed.y += uLift;
`;
const FRAG_HEAD = `
uniform float uBake,uNight,uDim,uLamp,uMA,uMB,uWipe,uPlaster,uPaint,uXray,uCut,uNear,uP,uTime,uGlowK,uAlpha,uPickThis;
uniform vec3 uLampPos,uInk,uHaze; uniform vec2 uEnvI; uniform vec2 uTile; uniform sampler2D tC,tN; uniform vec2 uEmit; uniform float uVary,uBoost,uDull,uGlowM,uGlass,uNS;
#ifdef LM
uniform sampler2D lA,lB; uniform float uLA,uLB; varying vec2 vL;
#endif
#ifdef VX
varying vec3 vCA; varying vec3 vCB;
#endif
#ifdef AOV
varying float vAO;
#endif
#ifdef WALL
uniform sampler2D tBlk,tBlkN,tRen;
#endif
#ifdef FLOOR
uniform sampler2D tC2,tN2; uniform float uFloorMix; uniform vec2 uTile2;
#endif
#ifdef BOXENV
uniform vec3 uBoxMin,uBoxMax,uBoxPos;
#endif
varying vec2 vU; varying vec3 vW;
#ifdef BOXENV
vec3 boxFix(vec3 d){ vec3 a=(uBoxMax-vW)/d, b=(uBoxMin-vW)/d; vec3 m=max(a,b); float t=min(min(m.x,m.y),m.z); return vW+d*max(t,0.)-uBoxPos; }
#endif
varying vec4 vPart; varying float vClip;
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float bay(vec2 p){ p=mod(floor(p),4.); vec2 a=mod(p,2.), b=floor(p*.5); float m=mod(a.x*2.+a.y*3.,4.), n=mod(b.x*2.+b.y*3.,4.); return (m*4.+n+.5)/16.; }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
`+EARTH+`
vec3 dec(vec3 c,float m){ return pow(c,vec3(2.2))*m; }
vec3 dec3(vec3 c,float m){ return c*c*c*m; }
vec3 gE; vec3 gNR; float gRough; float gBk;
`;
// discard + "drawing" branch, placed first
const FRAG_START = `
#ifdef CUT
vec4 fo; { vec2 fu=vU/uTile; fo=texture2D(tC,fu); vec2 dx=dFdx(fu*CUT),dy=dFdy(fu*CUT); float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))+1e-6)); fo.a*=1.+lod*.28; fo.a=clamp((fo.a-.46)/max(fwidth(fo.a),1e-3)+.5,0.,1.); if (fo.a<.04) discard; }
#endif
if (vPart.x <= 0.) discard;
if (vPart.z > .5 && vPart.z < 1.5) {
#ifdef WALL
  if (uP < .999) { vec2 g=vU/vec2(.4,.2); g.x+=mod(floor(g.y),2.)*.5; float n=(floor(g.y)+h21(floor(g))*1.6)*.2; if (n > vClip) discard; }
#else
  if (vW.y > vClip) discard;
#endif
}
#ifdef NEARCUT
if (distance(vW, cameraPosition) < uNear) discard;
#endif
#ifdef SOILCUT
if (-vW.z < uCut) discard;
#ifdef CAP
if (!gl_FrontFacing && uCut > -6.) { // the cut face of the earth
  vec3 rd = vW-cameraPosition; float k = (-uCut-cameraPosition.z)/rd.z; vec3 c = cameraPosition+rd*k; float d=-c.y;
  vec3 e = earth(c,d,pow(texture2D(tC,c.xy/3.).rgb,vec3(2.2)),pow(texture2D(tC,c.xy/1.1+.3).rgb,vec3(2.2)));
  gl_FragColor = linearToOutputTexel(vec4(toneMapping(e*1.5),1.)); return; }
#endif
#endif
if (uAlpha < .999 && bay(gl_FragCoord.xy) > uAlpha) discard;
#ifdef WALL
if (uXray > .001 && bay(gl_FragCoord.xy) < uXray*1.01) discard;
#endif
`;
const FRAG_MAP = `
vec2 tu = vU/uTile;
#ifdef CAP
 if (abs(normalize(cross(dFdx(vW),dFdy(vW))).y)>.6) tu = vec2(vW.x,-vW.z)/uTile;
#endif
#ifdef TEX
#ifdef CUT
  diffuseColor.rgb *= pow(fo.rgb, vec3(2.2)); gNR = texture2D(tN,tu).rgb;
#else
  diffuseColor.rgb *= pow(texture2D(tC,tu).rgb, vec3(2.2)); gNR = texture2D(tN,tu).rgb;
#endif
#else
  gNR = vec3(.5,.5,roughness);
#endif
#ifdef FLOOR
  if (uFloorMix > 0.) { vec2 t2=vU/uTile2; diffuseColor.rgb = mix(diffuseColor.rgb, pow(texture2D(tC2,t2).rgb,vec3(2.2)), uFloorMix); gNR = mix(gNR, texture2D(tN2,t2).rgb, uFloorMix); }
#endif
#ifdef WALL
{ float ed = vW.y + (ns(vU*2.2)-.5)*.7 + (ns(vU*9.)-.5)*.12;
  vec3 raw = pow(texture2D(tBlk,vU/1.6).rgb,vec3(2.2)), rn = texture2D(tBlkN,vU/1.6).rgb; vec3 ren = pow(texture2D(tRen,vU/2.4).rgb,vec3(2.2));
  float a = smoothstep(uPlaster-.03,uPlaster+.03,ed), b = smoothstep(uPaint-.04,uPaint+.04,ed);
  diffuseColor.rgb = mix(diffuseColor.rgb, ren, b); gNR = mix(gNR, vec3(.5,.5,.92), b);
  diffuseColor.rgb = mix(diffuseColor.rgb, raw, a); gNR = mix(gNR, rn, a); }
#endif
  diffuseColor.rgb *= 1. + (vPart.y-.5)*uVary*2.;
#ifdef LEAF
  { float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb = mix(vec3(l),diffuseColor.rgb,.88)*(.80+.42*ns(vW.xz*2.3+vW.y*1.7)); }
#endif
#ifdef GROUND
 { float g1=ns(vW.xz*.45), g2=ns(vW.xz*2.6), g3=ns(vW.xz*9.); float hl=smoothstep(.45,.75,g1)*.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.225,.14),hl*g3); diffuseColor.rgb*=mix(1.,.62,smoothstep(.55,.85,g2)*.6);
   float wob=sin(-vW.z*.7)*.25, tr=0.; vec4 xs=vec4(8.,9.55,-1.55,-.3); for(int i=0;i<4;i++) tr=max(tr,1.-smoothstep(.10,.19,abs(vW.x+wob-xs[i]))); tr*=smoothstep(.30,.60,ns(vW.xz*1.9+5.)); if (uP > 2.) tr=0.; diffuseColor.rgb*=1.-tr*(.42+.12*sin(vW.z*62.)); }
#endif
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.25,1.,.78), uDull)*uBoost;
#ifdef STRATA
{ vec3 c=vec3(vW.x+vW.z,vW.y,0.); diffuseColor.rgb = earth(c,-vW.y,diffuseColor.rgb,pow(texture2D(tC,vU/1.1+.3).rgb,vec3(2.2))); }
#endif
#ifdef EMIT
 gE = diffuseColor.rgb;
#ifdef WIN
 { float hh=vW.x-vW.z, rn=h21(vec2(floor(hh*.42),floor(vW.y*.323))); float fo=.72+.28*sin(hh*46.+ns(vW.xz)*9.), zf=fract((vW.y-1.3)*.3226); gE*=mix(vec3(1.,.62,.32),vec3(1.,.9,.72),rn)*fo*(.45+.75*(1.-abs(zf-.3)))*(.3+.9*rn); }
 diffuseColor.rgb = vec3(.035,.045,.055);
#endif
#endif
#ifdef GRASSY
 { float g1=ns(vW.xz*.45), g2=ns(vW.xz*2.1+7.); diffuseColor.rgb = mix(diffuseColor.rgb*vec3(1.45,1.15,1.3), vec3(.25,.22,.10), .22+g1*g2*.7)*mix(.85,1.25,ns(vW.xz*.16+3.));
#ifdef HAZE
   vec2 a=max(vec2(-3.2-vW.x,-14.6-vW.z),vec2(vW.x-13.8,vW.z-6.4)); float ds=max(max(a.x,a.y),0.); float e=smoothstep(.05,1.5,ds+(ns(vW.xz*1.7)-.5)*1.5+(ns(vW.xz*7.)-.5)*.5); diffuseColor.rgb=mix(vec3(.255,.135,.075)*mix(.8,1.2,g2),diffuseColor.rgb,e); 
#endif
 }
#endif
#ifdef WATER
  { vec2 w=vW.xz*9.; gNR.xy = .5 + vec2(ns(w+uTime*.6)-.5, ns(w.yx-uTime*.5)-.5)*.10; }
#endif
`;
const FRAG_NORMAL = `
{ vec3 q0=dFdx(-vViewPosition), q1=dFdy(-vViewPosition); vec2 s0=dFdx(vU), s1=dFdy(vU); vec3 S=normalize(q0*s1.t-q1*s0.t+1e-9), Tt=normalize(-q0*s1.s+q1*s0.s+1e-9);
  vec3 nn=vec3((gNR.xy*2.-1.)*uNS,1.); float dt=sign(s0.x*s1.y-s1.x*s0.y); normal=normalize(S*nn.x*dt+Tt*nn.y*dt+normal*nn.z); }
`;
const FRAG_LIGHT = `
{
  float lit = uNight; vec3 bk=vec3(0.);
  float wave = smoothstep(uLamp+.9, uLamp-.9, distance(vW,uLampPos)); 
#ifdef LM
  bk = mix(dec3(texture2D(lA,vL).rgb,uLA)*uDim, dec3(texture2D(lB,vL).rgb,uLB), lit*wave);
#endif
#ifdef VX
  bk = mix(dec(vCA,uMA)*uDim, dec(vCB,uMB), lit*wave);
#endif
#ifdef BOXENV
  bk *= mix(vec3(1.), vec3(1.10,1.03,.95), lit*wave); // the warmth of the finished photograph
#else
  if (vW.x>.15 && vW.x<10.45 && vW.z>-10.85 && vW.z<-.15 && vW.y>.4 && vW.y<8.5) bk *= mix(vec3(1.), vec3(1.10,1.03,.95), lit*wave);
#endif
#ifdef NOLM
  bk = mix(vec3(1.1,1.,.9)*uDim, vec3(.42,.36,.30), lit);
#endif
  float ao=1.;
#ifdef AOV
  ao = vAO;
#endif
  { // open shade: most of the light under a slab is bounced off warm ground, not blue sky
    vec3 iD=reflectedLight.indirectDiffuse; float y=dot(iD,vec3(.2126,.7152,.0722)); iD=mix(y*mix(vec3(.62,.40,.28),vec3(1.10,1.,.88),smoothstep(0.,.8,ao))*1.25, iD, .30*ao); reflectedLight.indirectDiffuse = mix(iD*mix(.22,1.,ao), bk*diffuseColor.rgb, uBake); }
#ifdef GLASS
  reflectedLight.indirectDiffuse *= 0.;
#endif
  reflectedLight.directDiffuse *= 1.-uBake; reflectedLight.directSpecular *= 1.-uBake;
  gBk = dot(bk,vec3(.33)); 
  reflectedLight.indirectSpecular *= mix(ao, mix(uEnvI.x,uEnvI.y,lit*wave)*SPECOCC, uBake);
#ifdef EMIT
  totalEmissiveRadiance = gE*mix(uEmit.x*mix(.25,1.,min(uDim,1.)), uEmit.y, lit*wave);
#endif
#ifdef GLOW
  totalEmissiveRadiance += diffuseColor.rgb*uGlowM*uGlowK;
#endif
  if (uPickThis > 0.) totalEmissiveRadiance += vec3(.92,.62,.16)*uPickThis*(.35+.25*sin(uTime*4.));
}
`;
const FRAG_END = `
#ifdef CUT
gl_FragColor.a = fo.a;
#endif
{ vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,1.10); q=mix(q,q*q*(3.-2.*q),.24); gl_FragColor.rgb=clamp(q,0.,1.); }
#ifdef GLASS
{ float f = pow(1.-abs(dot(normalize(vViewPosition),normal)),4.); gl_FragColor.a = clamp(uGlass + f*.75 + dot(reflectedLight.indirectSpecular,vec3(.3)), 0., .95)*uAlpha; }
#endif
#ifdef SHEER
gl_FragColor.a = .72;
#endif
if (gl_FragCoord.x > uWipe && uWipe >= 0.) { // the drawing side of the slider
#ifdef HIDEDRAW
  discard;
#endif
  float sh = .5+.5*dot(normal, normalize(vec3(-.3,.7,.6))); gl_FragColor = vec4(mix(mix(vec3(.80,.83,.90),vec3(.985,.988,.994),smoothstep(.15,1.,sh)), vec3(.96,.80,.48), uPickThis*(.62+.14*sin(uTime*4.))), 1.);
}
`;

export function makeMaterial(name, o, tex, env) {
  const s = SPEC[name] || SPEC.paint, noLM = !o.lm && !o.vx, D = { };
  const mat = new T.MeshStandardMaterial({ color: s.tint, roughness: s.rough, metalness: s.metal, envMap: o.inside ? env.room : env.sky, envMapIntensity: 1, side: (s.leaf || s.sheer || name === 'cane_weave' || o.st === 'soil' || o.st === 'backfill' || name === 'cane') ? T.DoubleSide : T.FrontSide });
  if (s.tex) D.TEX = 1; if (o.lm) D.LM = 1; if (o.vx) D.VX = 1; if (o.ao) D.AOV = 1; if (noLM) D.NOLM = 1;
  if (s.wall && /^wall/.test(o.st)) D.WALL = 1; if (s.polish) D.FLOOR = 1; if (o.inside) D.BOXENV = 1; if (s.leaf) D.LEAF = 1; if (s.leaf || s.cut) { D.CUT = s.leaf ? '2048.' : '512.'; mat.alphaToCoverage = true; mat.blending = 5; mat.blendSrc = 201; mat.blendDst = 200; mat.blendSrcAlpha = 200; mat.blendDstAlpha = 201; } // three.js constants: custom blending, one, zero. Soft leaf edges; the canvas itself stays opaque
  if (o.st === 'soil' && name === 'soil') D.GROUND = 1; if (s.strata) D.STRATA = 1; if (s.water) D.WATER = 1; if (s.emit) D.EMIT = 1; if (name === 'e_win') D.WIN = 1; if (name === 'grass') D.GRASSY = 1; if (/^ctx/.test(o.st)) D.HAZE = 1; if (s.glow) D.GLOW = 1;
  if (s.glass) { D.GLASS = 1; mat.transparent = true; mat.depthWrite = false; } if (s.sheer) { D.SHEER = 1; mat.transparent = true; }
  if (/^(soil|backfill|heaps|stock|ctx|ctxtree|land)$/.test(o.st)) { D.SOILCUT = 1; if (/soil|strata/.test(name) && !/heaps|ctx/.test(o.st)) D.CAP = 1; }
  if (o.st === 'ctx' && /leaf|bark|wire|pole|cloth/.test(name)) D.NEARCUT = 1;
  if (s.glass || s.leaf || s.sheer || o.st === 'ctx' || o.st === 'ctxtree' || o.st === 'plants') D.HIDEDRAW = 1;
  D.SPECOCC = s.leaf ? 'clamp(gBk*.35,0.,.32)' : s.metal > .5 || s.polish || s.water ? '1.' : 'clamp(gBk*2.2+.06,0.,1.)';
  mat.defines = { ...mat.defines, ...D };
  mat.u = { ...(o.own ? { uBake: { value: 1 }, uNight: { value: 0 } } : {}), uVary: { value: s.vary || 0 }, uBoost: { value: s.boost || 1 }, uDull: { value: s.dull || 0 }, uGlowM: { value: s.glow || 0 }, uGlass: { value: s.glass || 0 }, uNS: { value: /marble|quartz/.test(s.tex) && s.tex !== 'greenmarble' ? .4 : 1 }, uP: { value: 1 }, uLift: { value: 0 }, uSpread: { value: 0 }, uDrop: { value: o.st === 'plants' ? .0 : 1.6 }, uAlpha: { value: 1 }, uPickThis: { value: 0 }, uTile: { value: new T.Vector2(s.tile[0], s.tile[1] || s.tile[0]) }, uEmit: { value: new T.Vector2(...(s.emit || [0, 0])) }, tC: { value: null }, tN: { value: null }, uLA: { value: o.rA || 1 }, uLB: { value: o.rB || 1 }, lA: { value: o.lA || null }, lB: { value: o.lB || null } };
  if (s.tex) { mat.u.tC.value = tex(s.tex, 'c'); mat.u.tN.value = tex(s.tex, 'n'); }
  if (D.WALL) { mat.u.tBlk = { value: tex('block', 'c') }; mat.u.tBlkN = { value: tex('block', 'n') }; mat.u.tRen = { value: tex('render', 'c') }; }
  if (D.FLOOR) { mat.u.tC2 = { value: tex('teak', 'c') }; mat.u.tN2 = { value: tex('teak', 'n') }; mat.u.uTile2 = { value: new T.Vector2(1.2, 2.4) }; }
  const key = JSON.stringify(D); mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, mat.u);
    sh.vertexShader = VERT_HEAD + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VERT_BODY).replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\n');
    let f = sh.fragmentShader;
    f = f.replace('#include <clipping_planes_fragment>', FRAG_START).replace('#include <map_fragment>', FRAG_MAP)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(' + (s.tex ? 'gNR.b*' + (s.polish || /marble|quartz/.test(s.tex) ? '1.' : '1.') : 'roughness') + ',.03,1.);')
      .replace('#include <normal_fragment_maps>', (s.tex || s.water) ? FRAG_NORMAL : '')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + FRAG_LIGHT)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n#ifdef HAZE\n{ float dz=length(vViewPosition); gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze, (1.-exp(-max(0.,dz-20.)*.0085))*.75); }\n#endif').replace('#include <dithering_fragment>', '#include <dithering_fragment>\n' + FRAG_END);
    if (D.BOXENV) {
      f = f.replace('#include <envmap_physical_pars_fragment>', T.ShaderChunk.envmap_physical_pars_fragment.replace(/(vec4 envMapColor = textureLod\( envMap, envMapRotation \* reflectVec)/, 'reflectVec = boxFix(reflectVec);\n$1'));
    }
    sh.fragmentShader = FRAG_HEAD + f;
  };
  return mat;
}

const DV = VERT_HEAD.replace('varying float vClip;', 'varying float vClip;');
export function depthMaterial(mat, D0) {
  const D = {}; for (const k of ['WALL', 'SOILCUT', 'LEAF', 'BRICK']) if (mat.defines[k] !== undefined) D[k] = mat.defines[k];
  const m = new T.MeshDepthMaterial({ side: T.DoubleSide }); m.defines = { ...m.defines, ...D };
  const key = 'd' + JSON.stringify(D); m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U, mat.u);
    sh.vertexShader = DV + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VERT_BODY.replace('vU = uv;', 'vU = uv;'));
    sh.fragmentShader = 'uniform float uP,uCut,uAlpha,uXray; varying vec2 vU; varying vec3 vW; varying vec4 vPart; varying float vClip;\nfloat h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }\nfloat bay(vec2 p){ p=mod(floor(p),4.); vec2 a=mod(p,2.), b=floor(p*.5); float m=mod(a.x*2.+a.y*3.,4.), n=mod(b.x*2.+b.y*3.,4.); return (m*4.+n+.5)/16.; }\n'
      + sh.fragmentShader.replace('#include <clipping_planes_fragment>', FRAG_START.replace(/#ifdef CAP[\s\S]*?#endif\n/, '').replace(/#ifdef WALL\nif \(uXray[\s\S]*?#endif/, ''));
  };
  return m;
}
