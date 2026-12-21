import { Vector2, InstancedMesh, Object3D, ShapeGeometry, Scene, PerspectiveCamera, Mesh, PlaneGeometry, BoxGeometry, CylinderGeometry, SphereGeometry, IcosahedronGeometry, ShaderMaterial, MeshLambertMaterial, MeshBasicMaterial, AdditiveBlending, Points, BufferGeometry, BufferAttribute, Vector3, Group, HemisphereLight, DirectionalLight, PointLight, CanvasTexture, RepeatWrapping, DoubleSide, Fog, Color, QuadraticBezierCurve3, TubeGeometry, Shape, ExtrudeGeometry, Matrix4 } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { rng, NOISE, clamp, lerp, span, ease, easeOut } from './util.js'
import { stars, skyDome, fireworks } from './sky.js'

const UW = 5.3, STOREY = 2.55, RIDGE = 6.6
// The row, left to right as you face it. z is how far each front steps forward of ours; l and r are roof heights at each side.
const ROW = [
  { x: -2 * UW, z: 4.6, l: 5.0, r: 5.55, clad: 'black', yard: 4.6, on: 1 }, { x: -UW, z: 2.4, l: 5.45, r: 6.05, clad: 'dark', yard: 5.0, on: 0 },
  { x: 0, z: 0, l: 5.95, r: RIDGE, clad: 'grey', yard: 5.6, ours: true },
  { x: UW, z: -1.2, l: 6.15, r: 5.55, clad: 'dark', yard: 5.8, on: 1 }, { x: 2 * UW, z: -.7, l: 5.75, r: 5.1, clad: 'grey', yard: 5.0, on: 0 }
]
// The rest of the terraces, traced as outlines from above (pixels on the site plan, 14 to the metre)
const PLAN = (px, py) => { const a = px - 863, b = py - 769; return [(-.94 * a + .35 * b) / 14, (-.35 * a - .94 * b) / 14] }
const BLOCKS = [
  { h: 6.2, p: [[300, 110], [430, 185], [350, 405], [215, 320], [285, 150]] }, { h: 6, p: [[545, 280], [645, 405], [500, 515], [445, 430], [535, 370], [500, 330]] },
  { h: 6, p: [[430, 440], [500, 570], [370, 650], [295, 545]] }, { h: 6, p: [[235, 500], [340, 650], [260, 725], [185, 605], [225, 570]] },
  { h: 5.9, fade: true, p: [[750, 495], [820, 620], [735, 700], [740, 735], [655, 815], [580, 695], [670, 640], [665, 590], [715, 565], [700, 520]] },
  { h: 6, fade: true, p: [[525, 745], [610, 890], [380, 1010], [305, 870], [420, 810]] },
  { h: 6, p: [[140, 740], [185, 760], [145, 870], [90, 860]] }, { h: 6, p: [[170, 830], [245, 860], [200, 1030], [135, 940]] }, { h: 6, p: [[215, 990], [275, 1030], [240, 1130], [180, 1105]] },
  { h: 6, p: [[215, 1155], [430, 1290], [390, 1420], [240, 1360], [185, 1270]] }, { h: 8.8, p: [[735, 985], [805, 1110], [455, 1235], [395, 1105]] }, { h: 6, p: [[1110, 715], [1195, 840], [1125, 900], [1060, 770]] }
]
const LOT = [[280, 80], [470, 160], [660, 300], [830, 470], [925, 620], [900, 700], [1060, 770], [1000, 860], [760, 1080], [805, 1120], [455, 1245], [300, 1190], [215, 1000], [180, 740], [500, 560], [420, 420]]
const POOLS = [29, 96, 24, 68, 10, 55, -2, 40]
const DRIVE = [[38, 124], [35, 109], [33, 73], [21, 62], [10.7, 50], [1.3, 34], [-2.3, 21], [-6, 13]], MAIN_RD = [[40, 150], [46, 113], [70, 51], [102, -13], [116, -60]]
// Party colours, faded between slowly. No strobing: nothing changes faster than about once a second.
const PALETTE = `vec3 pal(float t){t=mod(t,5.);vec3 a=vec3(1.,.62,.22),b=vec3(1.,.30,.36),c=vec3(.66,.34,1.),d=vec3(.24,.70,1.),e=vec3(1.,.36,.66);
  vec3 x=a,y=b;float f=smoothstep(.25,.95,fract(t));if(t>=4.){x=e;y=a;}else if(t>=3.){x=d;y=e;}else if(t>=2.){x=c;y=d;}else if(t>=1.){x=b;y=c;}return mix(x,y,f);}`
const JS_PAL = [[1, .62, .22], [1, .30, .36], [.66, .34, 1], [.24, .70, 1], [1, .36, .66]]
const palJS = (t, out) => { t = ((t % 5) + 5) % 5; const i = t | 0, f0 = clamp((t - i - .25) / .7), f = f0 * f0 * (3 - 2 * f0), a = JS_PAL[i], b = JS_PAL[(i + 1) % 5]; return out.setRGB(lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)) }

function tile(w, h, draw, rx, ry) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t
}

export function makeStreet() {
  const scene = new Scene(), cam = new PerspectiveCamera(45, 1, 0.1, 900), R = rng(5)
  scene.fog = new Fog('#1a1236', 60, 330)
  const dome = skyDome(700, '#0a0617', '#1b1140', '#4a2a68'); scene.add(dome)
  const st = stars(1300, 690, 14, true); scene.add(st)
  scene.add(new HemisphereLight('#564cab', '#150d22', 1.15))
  const moon = new DirectionalLight('#8f9dff', .62); moon.position.set(-14, 20, 16); scene.add(moon)
  const party = new PointLight('#ff9a40', 20, 15, 1.6); party.position.set(1.0, 1.5, 2.9); scene.add(party)
  const warm = new PointLight('#ffb45e', 15, 14, 1.7); warm.position.set(-1.2, 3.0, 3.6); scene.add(warm)
  const lampL = new PointLight('#ffb070', 26, 22, 1.5); lampL.position.set(9.2, 4.6, 9.4); scene.add(lampL)

  // materials
  const boards = (base, line, n) => tile(256, 64, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const x = i * w / n; c.fillStyle = `rgba(255,255,255,${R() * .05})`; c.fillRect(x, 0, w / n, h); c.fillStyle = line; c.fillRect(x, 0, 2.4, h); c.fillStyle = 'rgba(255,255,255,.10)'; c.fillRect(x + 2.4, 0, 1.4, h) } }, 1, 1)
  // horizontal stained timber, eight boards to the metre, weathered unevenly
  const timber = (base, line, wear) => tile(512, 256, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h)
    for (let i = 0; i < 8; i++) { const y = i * h / 8; c.fillStyle = `rgba(${R() < .5 ? '255,250,245' : '0,0,10'},${R() * .10})`; c.fillRect(0, y, w, h / 8)
      for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(${wear},${.03 + R() * .10})`; c.fillRect(R() * w, y + R() * h / 9, 40 + R() * 190, 1 + R() * 3) }
      c.fillStyle = line; c.fillRect(0, y, w, 4.5); c.fillStyle = 'rgba(255,255,255,.13)'; c.fillRect(0, y + 4.5, w, 2) }
  }, 1, 1)
  const M = {
    grey: new MeshLambertMaterial({ map: timber('#8f8692', '#3a3541', '225,215,215') }), dark: new MeshLambertMaterial({ map: timber('#4b4757', '#1c1926', '190,180,190') }), black: new MeshLambertMaterial({ map: timber('#3a3745', '#14121c', '150,140,150') }),
    steel: new MeshLambertMaterial({ map: boards('#5a4a4c', '#2b2126', 6) }), panel: new MeshLambertMaterial({ map: boards('#e9e2dc', '#a49a9c', 6) }), fascia: new MeshLambertMaterial({ color: '#4e4145' }),
    roof: new MeshLambertMaterial({ map: boards('#a99aa0', '#6d6070', 7) }), trim: new MeshLambertMaterial({ color: '#17142a' }), slat: new MeshLambertMaterial({ color: '#a5968c' }), post: new MeshLambertMaterial({ color: '#8a7558' }),
    fence: new MeshLambertMaterial({ map: boards('#7b5c47', '#2c1d18', 20) }), conc: new MeshLambertMaterial({ color: '#8b8494' }), leaf: new MeshLambertMaterial({ color: '#5f8a5a', side: DoubleSide }), grass: new MeshLambertMaterial({ color: '#7fae55', side: DoubleSide }), trunk: new MeshLambertMaterial({ color: '#4c3d3d' }), car: new MeshLambertMaterial({ color: '#3a3d5e' }), carb: new MeshLambertMaterial({ color: '#b9b1a4' })
  }
  const bag = {}, add = (k, g) => { (bag[k] = bag[k] || []).push(g.index ? g.toNonIndexed() : g) }
  const box = (k, w, h, d, x, y, z, tw) => {
    const g = new BoxGeometry(w, h, d), uv = g.attributes.uv, n = g.attributes.normal
    for (let i = 0; i < uv.count; i++) { const wide = Math.abs(n.getX(i)) > .5 ? d : w; uv.setXY(i, uv.getX(i) * wide / (tw || 2.6), uv.getY(i) * h) }
    g.translate(x, y, z); add(k, g)
  }
  // a wall whose top follows the roof slope
  const wedge = (k, w, y0, hl, hr, d, x, y, z, tw) => {
    const s = new Shape(); s.moveTo(-w / 2, y0); s.lineTo(w / 2, y0); s.lineTo(w / 2, hr); s.lineTo(-w / 2, hl); s.closePath()
    const g = new ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), uv = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > .5 ? p.getZ(i) : p.getX(i)) / (tw || 2.6), p.getY(i))
    g.translate(x, y, z); add(k, g)
  }
  const slab = (k, w, t, d, x, y, z, rz) => { const g = new BoxGeometry(w, t, d); g.applyMatrix4(new Matrix4().makeRotationZ(rz)); g.translate(x, y, z); add(k, g) }

  // glowing rooms
  const uT = { value: 0 }, uBeat = { value: 0 }
  const room = (w, h, x, y, z, o) => {
    const m = new Mesh(new PlaneGeometry(w, h), new ShaderMaterial({
      uniforms: { uT, uBeat, uW: { value: w }, uH: { value: h }, uSeed: { value: o.seed || 0 }, uPeople: { value: o.people || 0 }, uParty: { value: o.party || 0 }, uWarm: { value: new Color(o.warm || '#ffb866') }, uA: { value: o.a == null ? 1 : o.a }, uBall: { value: o.ball ? 1 : 0 }, uPanes: { value: o.panes || 1 }, uBlind: { value: o.blind || 0 }, uFloor: { value: o.floor || 0 } },
      vertexShader: `varying vec2 u;varying vec3 v;void main(){u=uv;vec4 m=modelMatrix*vec4(position,1.);v=m.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*m;}`,
      fragmentShader: `${NOISE}${PALETTE}varying vec2 u;varying vec3 v;uniform float uT,uBeat,uW,uH,uSeed,uPeople,uParty,uA,uBall,uPanes,uBlind,uFloor;uniform vec3 uWarm;
      float cap(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
      float who(vec2 p,float h,float up,float sway){p.x-=sway*p.y*.10;float d=length((p-vec2(sway*.03,h-.11))*vec2(1.08,.95))-.105;
        d=min(d,cap(p,vec2(0.,.86),vec2(0.,h-.40),.155));d=min(d,cap(p,vec2(-.08,-.3),vec2(-.05,.85),.08));d=min(d,cap(p,vec2(.10,-.3),vec2(.05,.85),.08));
        vec2 e1=vec2(-.30,h-.52+.18*up),e2=vec2(.30,h-.52+.14*up);d=min(d,cap(p,vec2(-.14,h-.36),e1,.05));d=min(d,cap(p,e1,vec2(-.24-.06*sway,h-.52+.62*up),.042));
        d=min(d,cap(p,vec2(.14,h-.36),e2,.05));return min(d,cap(p,e2,vec2(.27+.08*sway,h-.60+.60*up),.042));}
      void main(){vec2 par=v.xy/max(-v.z,.5);vec2 p=vec2((u.x-.5)*uW,u.y*uH);
        vec2 b=p+par*2.6;b.x=clamp(b.x,-uW*.5-1.6,uW*.5+1.6);
        float t=uT*.42+uSeed;vec3 A=pal(t),B=pal(t+1.7);
        vec3 c=mix(uWarm*.95,mix(A,B,smoothstep(-uW*.6,uW*.6,b.x+sin(uT*.7+uSeed)*.8)),uParty*.72);
        c*=.50+.34*smoothstep(-.2,uH*1.1,b.y);
        c+=uParty*B*.50*exp(-dot(b-vec2(sin(uT*.9+uSeed)*uW*.4,uH*.7),b-vec2(sin(uT*.9+uSeed)*uW*.4,uH*.7))*1.6);
        c+=uParty*A*.42*exp(-dot(b-vec2(cos(uT*.63+uSeed)*uW*.45,uH*.45),b-vec2(cos(uT*.63+uSeed)*uW*.45,uH*.45))*1.3);
        c+=.18*uParty*uBeat*A;
        vec2 bc=vec2(0.,uH-.42);if(uBall>.5){vec2 q=(p+par*1.3-bc);
          vec2 g=vec2(atan(q.x,1.2)*5.4+uT*.42,q.y*3.1);vec2 f=fract(g)-.5;float dots=smoothstep(.20,.06,length(f))*step(.35,h2(floor(g)));c+=dots*vec3(1.,.95,.85)*.42*uParty;}
        c*=mix(1.,.78+.22*step(.5,fract(b.x*.9)),.25);
        float fl=smoothstep(.0,.5,b.y);c=mix(c*.55,c,fl);
        for(int i=0;i<7;i++){float k=float(i);if(k>=uPeople)break;float r=h1(k*7.1+uSeed*3.);float layer=step(3.5,k);vec2 q=p+par*mix(.7,1.7,layer);
          float slot=(mod(k,4.)+.5+(r-.5)*.7)/min(uPeople,4.)-.5;q.x-=slot*uW*1.02+layer*uW*.12;float bp=uT*3.2+r*6.28;q.y-=.05*abs(sin(bp))-.06-layer*.05-uFloor;
          float d=who(q*mix(1.,1.12,layer),1.56+r*.28,.25+.75*step(.45,h1(k+uSeed))*(.75+.25*sin(bp)),sin(bp*.5));
          float s=smoothstep(.02,-.02,d);vec3 dark=mix(vec3(.05,.025,.09),c*.45,layer*.6);c=mix(c,dark,s*.96);c+=(A*.5+.5)*smoothstep(.05,.0,abs(d+.0))*(1.-s)*.10;}
        if(uBall>.5){vec2 q=p+par*1.3-bc;float r=length(q);float s=smoothstep(.215,.20,r);vec2 g=floor(vec2(asin(clamp(q.x/.21,-1.,1.))*7.+uT*.8,asin(clamp(q.y/.21,-1.,1.))*7.));
          float gl=h2(g+floor(uT*1.5));c=mix(c,mix(vec3(.28,.26,.42),vec3(1.,.97,.92),pow(gl,3.))+A*.18,s);c+=smoothstep(.012,.0,abs(q.x))*step(0.,q.y)*step(.2,r)*.2;c+=vec3(1.,.95,.85)*.30*exp(-r*5.);}
        if(uBlind>0.){float s=step(1.-uBlind,u.y);c=mix(c,uWarm*(.62+.10*sin(p.y*85.)),s*.85);}
        vec2 e=min(u,1.-u)*vec2(uW,uH);float fr=smoothstep(.045,.06,min(e.x,e.y));if(uPanes>8.5){fr*=smoothstep(.035,.05,abs(u.x-.66)*uW);if(u.x>.66)fr*=smoothstep(.03,.045,abs(u.y-.5)*uH);}else{float px=fract(u.x*uPanes);fr*=smoothstep(.02,.03,min(px,1.-px)*uW/uPanes);}
        c*=uA;c=c/(1.+max(max(c.r,c.g),c.b)*.16)*1.12;c=mix(vec3(.05,.04,.09),c,fr);c+=vec3(.10,.10,.22)*pow(1.-u.y,2.)*.0+vec3(.5,.5,.9)*.05*smoothstep(.3,.0,abs(u.x*uW-u.y*uH*.5-uW*.35))*fr;gl_FragColor=vec4(c,1.);}`
    })); m.position.set(x, y + h / 2, z); scene.add(m); return m
  }
  const frame = (w, h, x, y, z) => { const t = .09; box('trim', w + t * 2, t, .16, x, y - t / 2, z); box('trim', w + t * 2, t, .16, x, y + h + t / 2, z); box('trim', t, h, .16, x - w / 2 - t / 2, y + h / 2, z); box('trim', t, h, .16, x + w / 2 + t / 2, y + h / 2, z) }
  const win = (w, h, x, y, z, o) => { frame(w, h, x, y, z); return room(w, h, x, y, z + .03, o) }

  const halo = (w, h, x, y, z, seed, k) => {
    const m = new Mesh(new PlaneGeometry(w * 2.6, h * 2.8), new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: true, blending: AdditiveBlending, uniforms: { uT, uBeat, uS: { value: seed }, uK: { value: k }, uD: { value: new Vector2(w, h) }, uP: { value: new Vector2(w * 2.6, h * 2.8) } },
      vertexShader: `varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `${PALETTE}varying vec2 u;uniform float uT,uBeat,uS,uK;uniform vec2 uD,uP;void main(){vec2 p=u*uP;vec2 d=max(abs(p)-uD*.5,0.);float r=length(d);vec2 e=1.-smoothstep(.36,.5,abs(u));float g=(exp(-r*2.1)*.6+exp(-r*7.)*.5)*mix(.10,1.,step(.001,r));vec3 c=mix(pal(uT*.42+uS),pal(uT*.42+uS+1.7),smoothstep(-uD.x,uD.x,p.x));gl_FragColor=vec4(c*g*e.x*e.y*uK*(.85+.25*uBeat),1.);}` }))
    m.position.set(x, y + h / 2, z); m.renderOrder = 3; scene.add(m)
  }

  // the row
  const D = 10
  const fence = (x0, x1, z, h) => { const n = Math.round(h / .145); for (let i = 0; i < n; i++) box('slat', x1 - x0, .108, .04, (x0 + x1) / 2, .11 + i * .145, z); for (let x = x0 + .06; x < x1 + .01; x += Math.max(.6, (x1 - x0 - .12) / Math.max(1, Math.round((x1 - x0) / 1.7)))) box('post', .09, h + .04, .09, x, h / 2, z - .07) }
  const sideFence = (x, z0, z1, h) => { const n = Math.round(h / .145); for (let i = 0; i < n; i++) box('slat', .04, .108, z1 - z0, x, .11 + i * .145, (z0 + z1) / 2) }
  for (const n of ROW) {
    const { x, z, l, r } = n, s = Math.atan2(r - l, UW), hAt = u => l + (r - l) * (u / UW + .5)
    wedge('steel', UW - .02, 0, l, r, D - .3, x, 0, z - D)
    wedge('panel', UW - .3, 0, STOREY + .1, STOREY + .1, .3, x, 0, z - .3, 1.6)
    wedge(n.clad, UW - .26, STOREY, l, r, .62, x, 0, z - .3)
    box('trim', UW - .26, .05, .04, x, STOREY - .02, z + .3)
    for (const k of [-1, 1]) box('steel', .27, hAt(k * (UW / 2 - .13)), 1.5, x + k * (UW / 2 - .02), hAt(k * (UW / 2 - .13)) / 2, z + .45, 1.2)
    slab('roof', UW / Math.cos(s) + .24, .16, D + 1.5, x, (l + r) / 2 + .12, z - D / 2 + .68, s)
    slab('fascia', UW / Math.cos(s) + .26, .36, .12, x, (l + r) / 2 - .02, z + 1.42, s); slab('fascia', UW / Math.cos(s), .05, 1.2, x, (l + r) / 2 - .17, z + .8, s)
    // door on the left, slider on the right, one wide window upstairs
    const dx = x - 1.72, wx = x + .92
    if (n.ours) {
      win(2.45, 2.18, wx, .1, z + .02, { party: 1, people: 7, ball: 1, seed: 0, panes: 2, a: 1.12 })
      win(2.55, 1.5, wx, 3.45, z + .34, { party: 1, people: 3, seed: 2.2, panes: 9, floor: .72 })
      halo(2.45, 2.18, wx, .1, z + .26, 0, .46); halo(2.55, 1.5, wx, 3.45, z + .52, 2.2, .42)
      box('trim', 1.02, 2.42, .1, dx, 1.21, z + .02); room(.82, .34, dx, 2.0, z + .09, { a: 1.15, party: .5, seed: 1.1 })
    } else {
      win(2.35, 2.1, wx, .1, z + .02, { a: n.on ? 1.0 : .12, warm: '#ffb067', seed: n.x, panes: 2 })
      win(2.45, 1.45, wx, 3.4, z + .34, { a: n.on ? .10 : .95, warm: '#ffb866', blind: .45, seed: n.x + 1, panes: 9 })
      box('trim', 1.02, 2.42, .1, dx, 1.21, z + .02)
    }
    const fz = z + n.yard, gx = n.ours ? x + 1.72 : x - 1.05
    if (n.ours) {
      fence(x - UW / 2 + .1, gx - .5, fz, 1.05); fence(gx + .5, x + UW / 2 - .02, fz, 1.05)
      for (let i = 0; i <= 8; i++) box('trim', .022, .9, .022, gx - .44 + i * .11, .56, fz); box('trim', .94, .035, .03, gx, 1.02, fz); box('trim', .94, .035, .03, gx, .12, fz)
    } else fence(x - UW / 2 + .1, x + UW / 2 - .1, fz, 1.05)
    sideFence(x - UW / 2, z + 1.2, fz, 1.05)
    box('conc', 1.0, .05, n.yard, n.ours ? gx : dx, .0, z + n.yard / 2); box('conc', UW - .4, .06, 1.3, x, .0, z + .75)
  }
  sideFence(2.5 * UW, .5, 4.2, 1.05)
  // letterbox by the gate, with our number on it
  box('trim', .42, .30, .24, .96, 1.18, 5.68); slab('trim', .46, .03, .30, .96, 1.35, 5.68, 0); box('trim', .06, 1.05, .06, .96, .52, 5.66)

  // ground: lawn behind the fence, then the shared lane
  const spill = { uT, uBeat }
  const gnd = new Mesh(new PlaneGeometry(420, 420), new ShaderMaterial({
    uniforms: spill,
    vertexShader: `varying vec3 w;void main(){vec4 m=modelMatrix*vec4(position,1.);w=m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
    fragmentShader: `${NOISE}${PALETTE}varying vec3 w;uniform float uT,uBeat;void main(){float z=w.z;float g=n2(w.xz*9.)*.5+n2(w.xz*31.)*.5;float D=length(w-cameraPosition);
      vec3 grass=vec3(.075,.115,.085)*(.55+.9*g);float lawn=step(-13.3,w.x)*step(w.x,13.3)*step(z,9.4);
      vec3 c=mix(vec3(.048,.088,.074)*(.6+.8*n2(w.xz*.7)),grass,lawn);
      vec3 A=pal(uT*.42),B=pal(uT*.42+1.7);float wd=1.9+max(z,0.)*.36;float s=exp(-pow((w.x-.95)/wd,2.))*exp(-max(z-1.,0.)*.13)*step(-.2,z);
      c+=mix(A,B,smoothstep(-2.,3.,w.x))*s*(.34+.30*g)*(.9+.12*uBeat)*mix(vec3(1.),vec3(.7,1.,.6),lawn*.5);
      c=mix(c,vec3(.085,.062,.175),smoothstep(70.,300.,D));gl_FragColor=vec4(c,1.);}`
  })); gnd.rotation.x = -Math.PI / 2; gnd.position.set(0, -.05, 0); scene.add(gnd)
  const roadMat = new ShaderMaterial({
    uniforms: spill, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: gnd.material.vertexShader,
    fragmentShader: `${NOISE}${PALETTE}varying vec3 w;uniform float uT,uBeat;uniform vec2 uPool[14];void main(){float z=w.z;float g=n2(w.xz*9.)*.5+n2(w.xz*31.)*.5;float D=length(w-cameraPosition);
      vec3 c=vec3(.105,.096,.175)*(.75+.5*g);for(int i=0;i<14;i++){vec2 q=w.xz-uPool[i];c+=vec3(1.,.64,.34)*.34*exp(-dot(q,q)*.035);}vec3 A=pal(uT*.42),B=pal(uT*.42+1.7);float wd=1.7+max(z,0.)*.34;float s=exp(-pow((w.x-.95)/wd,2.))*exp(-max(z-5.5,0.)*.15)*step(0.,z);
      float wet=.55+.9*pow(n2(vec2(w.x*2.2,z*.35)+3.),2.);c+=mix(A,B,smoothstep(-2.,3.,w.x))*s*.42*wet*(.9+.12*uBeat);
      vec2 q=vec2(atan(w.x-.95,z+1.)*9.+uT*.42,log(max(z,0.)+1.)*7.);float d=smoothstep(.24,.08,length(fract(q)-.5))*step(.5,h2(floor(q)));c+=d*vec3(1.,.93,.82)*s*.26;
      c+=vec3(1.,.62,.32)*exp(-dot(w.xz-vec2(9.2,9.4),w.xz-vec2(9.2,9.4))*.03)*.26*(.7+.5*g);
      c=mix(c,vec3(.085,.062,.175),smoothstep(70.,300.,D));gl_FragColor=vec4(c,1.);}`
  })
  const poolU = Array.from({ length: 14 }, () => new Vector2(9e3, 9e3)); roadMat.uniforms = { uT, uBeat, uPool: { value: poolU } }
  const flat = (pts, y, mat) => { const s = new Shape(); pts.forEach(([x, z], i) => i ? s.lineTo(x, -z) : s.moveTo(x, -z)); const g = new ShapeGeometry(s); g.rotateX(-Math.PI / 2); const m = new Mesh(g, mat); m.position.y = y; scene.add(m); return m }
  const ribbon = (pts, w, y) => { const a = [], b = []; pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)], dx = q[0] - o[0], dz = q[1] - o[1], L = Math.hypot(dx, dz); a.push([p[0] - dz / L * w / 2, p[1] + dx / L * w / 2]); b.unshift([p[0] + dz / L * w / 2, p[1] - dx / L * w / 2]) }); flat([...a, ...b], y, roadMat) }
  // the lane starts at our fence line; the lot fills in behind it
  flat([[-13.4, 9.6], [-7.95, 9.2], [-7.95, 7.5], [-2.65, 7.4], [-2.65, 5.75], [2.65, 5.75], [2.65, 4.75], [13.4, 4.4], [15, -8], [44, -8], [60, 6], [58, 34], [30, 40], [14, 52], [2, 40], [-13, 22]], -.02, roadMat)
  ribbon(DRIVE, 6.4, -.012); ribbon(MAIN_RD, 9, -.03)
  // the big painted arrow on the lane
  { const t = tile(512, 192, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#fff'; c.fillRect(10, 78, 330, 36); c.beginPath(); c.moveTo(322, 14); c.lineTo(502, 96); c.lineTo(322, 178); c.closePath(); c.fill(); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(0,0,0,${R() * .8})`; c.fillRect(R() * w, R() * h, 1 + R() * 7, 1 + R() * 2) } }, 1, 1)
    const a = new Mesh(new PlaneGeometry(5.6, 1.9), new MeshBasicMaterial({ map: t, transparent: true, opacity: .34, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); a.rotation.set(-Math.PI / 2, 0, .34); a.position.set(3.2, .0, 9.3); scene.add(a) }

  // neighbouring terraces: outlines from the site plan, windows lit at random
  const fadeU = { value: 0 }, one = { value: 0 }
  for (const b of BLOCKS) {
    const pts = b.p.map(q => PLAN(...q)), P = [], U = [], N = [], n = pts.length, cx0 = pts.reduce((a, p) => a + p[0], 0) / n; let run = 0
    const top = x => b.h + clamp((x - cx0) * .05, -.5, .5)
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = [p[0], 0, p[1]], c = [q[0], 0, q[1]], d = [p[0], top(p[0]), p[1]], e = [q[0], top(q[0]), q[1]]
      P.push(...a, ...c, ...d, ...c, ...e, ...d); U.push(run, 0, run + L, 0, run, d[1], run + L, 0, run + L, e[1], run, d[1]); const nx = -(q[1] - p[1]) / L, nz = (q[0] - p[0]) / L; for (let k = 0; k < 6; k++) N.push(nx, 0, nz); run += Math.ceil(L / 2.65) * 2.65 }
    const sh = new Shape(); pts.forEach(([x, z], i) => i ? sh.lineTo(x, -z) : sh.moveTo(x, -z)); const rg = new ShapeGeometry(sh).toNonIndexed(), rp = rg.attributes.position
    for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), z = -rp.getY(i); P.push(x, top(x), z); U.push(x, z); N.push(0, 1, 0) }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3))
    const m = new Mesh(g, new ShaderMaterial({ side: DoubleSide, uniforms: { uFade: b.fade ? fadeU : one, uS: { value: R() * 90 } },
      vertexShader: `varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader: `${NOISE}varying vec2 u;varying vec3 n,w;uniform float uFade,uS;void main(){if(uFade>0.&&h2(gl_FragCoord.xy+fract(uFade*17.)*61.)<uFade*1.02)discard;
        vec3 c;if(n.y>.5){float rib=smoothstep(.0,.10,abs(fract(u.x*2.2)-.5)*2.);c=vec3(.200,.185,.300)*(.82+.18*rib);}
        else{vec2 g=u/vec2(2.65,2.75);vec2 f=fract(g);vec2 id=floor(g);float r=h2(id+uS);float win=step(.2,f.x)*step(f.x,.8)*step(.22,f.y)*step(f.y,.74);float seam=smoothstep(.12,.0,abs(fract(u.x*2.4)-.5));
          c=mix(vec3(.105,.090,.135),vec3(.17,.155,.20),step(.6,h2(id*1.3+uS)))*(1.-.25*seam);c=mix(c,mix(vec3(.05,.045,.09),mix(vec3(1.,.66,.32),vec3(1.,.80,.56),h2(id+3.))*(.55+.4*f.y),step(.52,r)),win);}
        float D=length(w-cameraPosition);c=mix(c,vec3(.085,.062,.175),smoothstep(70.,320.,D));gl_FragColor=vec4(c,1.);}` })); scene.add(m)
  }

  const leafy = tile(256, 256, (c, w, h) => { c.fillStyle = '#9a9a9a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = R() < .5 ? 40 + R() * 60 : 170 + R() * 85; c.fillStyle = `rgba(${v},${v},${v},${.25 + R() * .4})`; c.beginPath(); c.ellipse(R() * w, R() * h, 3 + R() * 8, 2 + R() * 4, R() * 3, 0, 7); c.fill() } }, 4, 3)
  // bush: the hill behind, the slope down the drive, the gully to the main road
  const rise = (x, z) => { const back = clamp((-z - 13 - Math.max(0, x - 13) * .12) / 62), side = clamp((-x - 24 + z * .10) / 60), rt = clamp((x - 56 + z * .25) / 40); return 25 * back * back * (3 - 2 * back) + 26 * side * side * (3 - 2 * side) - 5 * rt }
  { const g = new PlaneGeometry(320, 300, 80, 76); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 20; p.setXYZ(i, x, Math.max(rise(x, z), 0) - .35, z) } g.computeVertexNormals(); scene.add(new Mesh(g, new MeshLambertMaterial({ color: '#2c3c40' }))) }
  const inside = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > z) !== (e > z) && x < (d - a) * (z - b) / (e - b) + a) c = !c } return c }
  const near = (x, z, pts, w) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], t = clamp(((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); if (Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t) < w) return true } return false }
  const lot = LOT.map(q => PLAN(...q)), polys = BLOCKS.map(b => b.p.map(q => PLAN(...q)))
  { const max = 1500, tg = new IcosahedronGeometry(1, 1), tp = tg.attributes.position, seen = {}; for (let i = 0; i < tp.count; i++) { const k = [tp.getX(i), tp.getY(i), tp.getZ(i)].map(v => v.toFixed(3)).join(); const f = seen[k] || (seen[k] = .78 + R() * .42); tp.setXYZ(i, tp.getX(i) * f, tp.getY(i) * f, tp.getZ(i) * f) } { const nn = tg.attributes.normal, q = new Vector3(); for (let i = 0; i < tp.count; i++) { q.set(tp.getX(i), tp.getY(i) + .15, tp.getZ(i)).normalize(); nn.setXYZ(i, q.x, q.y, q.z) } }
    const im = new InstancedMesh(tg, new MeshLambertMaterial({ map: leafy }), max), o = new Object3D(), c = new Color(); let n = 0
    for (let tries = 0; n < max && tries < 14000; tries++) {
      const close = R() < .42, x = close ? (R() - .5) * 90 : (R() - .5) * 230 + 10, z = close ? -12.5 - R() * 40 : 130 - R() * 230
      const s = close ? 1.3 + R() * 1.7 : 1.9 + R() * 2.6
      if ((Math.abs(x) < 14.5 + s && z > -11.5 - s && z < 14) || inside(x, z, lot) || polys.some(p => inside(x, z, p)) || near(x, z, DRIVE, 4 + s) || near(x, z, MAIN_RD, 5.5 + s)) continue
      if (polys.some(p => p.some(q => Math.hypot(q[0] - x, q[1] - z) < s + .6)) || (z > 8 && Math.abs(x - 2) < 9 && z < 44)) continue
      o.position.set(x, Math.max(rise(x, z), 0) + s * .45, z); o.scale.set(s * (.9 + R() * .3), s * (.85 + R() * .5), s * (.9 + R() * .3)); o.rotation.set(R(), R() * 6, R()); o.updateMatrix(); im.setMatrixAt(n, o.matrix)
      c.setHSL(.27 + R() * .11, .30 + R() * .2, .34 + R() * .24); im.setColorAt(n, c); n++
    } im.count = n; im.frustumCulled = false; scene.add(im) }
  // the big old pine on the skyline
  { const P0 = [10.5, rise(10.5, -44) - 1, -44], put = (dx, dy, r, sq) => { const g = new IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .22 * Math.sin(p.getX(i) * 7.3 + p.getY(i) * 5.1 + dx); p.setXYZ(i, p.getX(i) * k, p.getY(i) * sq * k, p.getZ(i) * k) } const nn = g.attributes.normal, q = new Vector3(); for (let i = 0; i < p.count; i++) { q.set(p.getX(i), p.getY(i) * 1.6, p.getZ(i)).normalize(); nn.setXYZ(i, q.x, q.y, q.z) } g.translate(P0[0] + dx, P0[1] + dy, P0[2]); add('pine', g) }
    M.pine = new MeshLambertMaterial({ color: '#5f7d6c', map: leafy })
    const t = new CylinderGeometry(.35, .8, 13, 7); t.translate(P0[0], P0[1] + 6, P0[2]); add('trunk', t)
    for (const [a, b, L] of [[-.7, 8, 6], [.75, 9, 6.5], [-.35, 11, 5], [.4, 12, 5]]) { const g = new CylinderGeometry(.12, .3, L, 5); g.translate(0, L / 2, 0); g.applyMatrix4(new Matrix4().makeRotationZ(-a)); g.translate(P0[0], P0[1] + b, P0[2]); add('trunk', g) }
    for (const q of [[-5.2, 13, 2.9, .5], [-2.6, 16, 3.4, .5], [.8, 18.2, 3.6, .55], [4.2, 16.2, 3.3, .5], [6.6, 13.6, 2.7, .48], [-6.8, 10.8, 1.9, .5], [2.4, 14, 2.6, .45], [-1.2, 13.4, 2.4, .45], [7.8, 11, 1.8, .45]]) put(...q) }

  // planting: cabbage trees and flax
  const blade = (x, y, z, len, wid, yaw, lift, droop) => {
    const p = [], n = 5, dir = [Math.cos(yaw), Math.sin(yaw)]; let px0 = 0, py0 = 0, a = lift; const pts = [[0, 0]]
    for (let i = 0; i < n; i++) { px0 += Math.cos(a) * len / n; py0 += Math.sin(a) * len / n; a -= droop / n; pts.push([px0, py0]) }
    const side = [-dir[1], dir[0]]; const at = (i, s) => { const q = pts[i], ww = wid * (1 - i / n) * (i ? 1 : .6); return [x + dir[0] * q[0] + side[0] * s * ww, y + q[1], z + dir[1] * q[0] + side[1] * s * ww] }
    for (let i = 0; i < n; i++) { const a1 = at(i, -1), b1 = at(i, 1), c1 = at(i + 1, -1), d1 = at(i + 1, 1); p.push(...a1, ...b1, ...c1, ...b1, ...d1, ...c1) }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); g.computeVertexNormals(); g.setAttribute('uv', new BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); add('leaf', g)
  }
  const cabbage = (x, y, z, h, heads) => {
    const t = new CylinderGeometry(.07, .13, h, 7); t.translate(x, y + h / 2, z); add('trunk', t)
    for (const [dx, dy, dz, s] of heads) { const b = new CylinderGeometry(.045, .06, Math.hypot(dx, dy, dz), 6); b.translate(0, Math.hypot(dx, dy, dz) / 2, 0); b.applyMatrix4(new Matrix4().lookAt(new Vector3(), new Vector3(dx, dy, dz), new Vector3(0, 0, 1)).multiply(new Matrix4().makeRotationX(-Math.PI / 2))); b.translate(x, y + h, z); add('trunk', b)
      for (let i = 0; i < 46; i++) blade(x + dx, y + h + dy, z + dz, s * (.8 + R() * .35), .038, R() * 6.2832, lerp(-.5, 1.45, R()), .8 + R() * .7) }
  }
  const flax = (x, y, z, s) => { for (let i = 0; i < 22; i++) blade(x + (R() - .5) * .3, y, z + (R() - .5) * .3, s * (.7 + R() * .5), .05, R() * 6.2832, .9 + R() * .55, .5 + R() * .8) }
  for (const f of [[3.1, .02, 5.7, .95], [4.0, .02, 5.4, .7], [8.3, .0, 5.2, .9], [-3.0, .0, 7.9, .9], [-6.8, .0, 8.0, .8]]) flax(...f)
  // hedge on the boundary to our right, and in front of next door
  { M.hedge = new MeshLambertMaterial({ color: '#6b8f62', map: leafy }); const tuft = (x, y, z, r) => { const g = new IcosahedronGeometry(r, 0), nn = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < p.count; i++) nn.setXYZ(i, p.getX(i) / r, p.getY(i) / r, p.getZ(i) / r); g.applyMatrix4(new Matrix4().makeRotationY(R() * 6)); g.translate(x, y, z); add('hedge', g) }
    const hedge = (x0, x1, z, h) => { for (let i = 0; i < (x1 - x0) * h * 84; i++) tuft(lerp(x0, x1, R()), .15 + Math.pow(R(), .8) * (h - .2), z + (R() - .5) * .7, .12 + R() * .12) }
    hedge(2.95, 7.6, 4.45, 1.5); hedge(-7.6, -5.4, 7.0, 1.2) }
  // our bit of lawn
  for (let i = 0; i < 620; i++) { const x = (R() - .5) * 4.9, z = 1.5 + R() * 3.9; if (Math.abs(x - 1.72) < .56) continue; const a = R() * 6.28, h = .07 + R() * .13, g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([x - .018, 0, z, x + .018, 0, z, x + Math.cos(a) * .05, h, z + Math.sin(a) * .05]), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(6), 2)); g.setAttribute('normal', new BufferAttribute(new Float32Array([0, .8, .6, 0, .8, .6, 0, .8, .6]), 3)); add('grass', g) }

  // street lamp, parked car
  const LX = 9.2, LZ = 8.2
  { const p = new CylinderGeometry(.05, .08, 6, 8); p.translate(LX, 3, LZ - 1.2); add('trim', p); const a = new BoxGeometry(.08, .08, 1.3); a.translate(LX, 6, LZ - .6); add('trim', a) }
  const lampHead = new Mesh(new SphereGeometry(.13, 12, 8), new MeshBasicMaterial({ color: '#ffe2b8', fog: false })); lampHead.position.set(LX, 5.9, LZ); scene.add(lampHead)
  const parked = (cx, cz, a, k) => { const M4 = new Matrix4().makeRotationY(a).setPosition(cx, 0, cz), b = new BoxGeometry(4.1, .62, 1.75); b.translate(0, .62, 0); b.applyMatrix4(M4); add(k, b); const s = new Shape(); s.moveTo(-1.45, 0); s.lineTo(1.35, 0); s.lineTo(.8, .58); s.lineTo(-1.1, .58); s.closePath(); const g = new ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: false }); g.translate(0, .92, -.75); g.applyMatrix4(M4); add('trim', g) }
  for (const [px, py, a, k] of [[445, 1000, 1.9, 'car'], [490, 980, 1.9, 'trim'], [545, 955, 1.9, 'car'], [595, 925, 1.9, 'carb'], [395, 740, 1.0, 'car'], [655, 275, .9, 'carb'], [885, 590, .8, 'car']]) { const [x, z] = PLAN(px, py); parked(x, z, a, k) }

  for (const k in bag) { const g = mergeGeometries(bag[k].map(q => { for (const a of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(a)) q.deleteAttribute(a); return q })); scene.add(new Mesh(g, M[k])) }

  // the number by the door, whatever number the invite says
  const nc = document.createElement('canvas'); nc.width = nc.height = 128; const nt = new CanvasTexture(nc)
  const num = new Mesh(new PlaneGeometry(.52, .52), new MeshBasicMaterial({ map: nt, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false })); num.position.set(-1.72, 1.55, .1); num.scale.setScalar(.8); scene.add(num)
  const num2 = new Mesh(num.geometry, num.material); num2.position.set(.96, 1.18, 5.83); num2.scale.setScalar(.52); scene.add(num2)
  const setNumber = s => { const c = nc.getContext('2d'); c.clearRect(0, 0, 128, 128); c.fillStyle = '#ffe0a8'; c.shadowColor = '#ff9a3c'; c.shadowBlur = 16; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 ${String(s).length > 2 ? 54 : 88}px Bricolage, system-ui, sans-serif`; c.fillText(s, 64, 68); nt.needsUpdate = true }

  // street lights down the drive and along the main road, and a scatter of houses beyond
  const hp = [], hs = [], hk = []
  for (const [x, z] of [[33, 96], [28, 68], [14, 55], [2, 40]]) { hp.push(x - 4, 5.5, z); hs.push(2.2, R()); hk.push(1, .74, .42) }
  for (const [px, py] of [[455, 665], [610, 860], [300, 1050], [770, 930], [880, 700], [300, 770], [500, 1040], [650, 600]]) { const [x, z] = PLAN(px, py); if (z > 4 && Math.abs(x) < 9) continue; hp.push(x, 3.4, z); hs.push(1.7, R()); hk.push(1, .76, .46); POOLS.push(x, z) }
  for (let i = 0; i < 9; i++) { const q = i / 8 * 3.999, k = q | 0, f = q - k; hp.push(lerp(MAIN_RD[k][0], MAIN_RD[k + 1][0], f) + 5, 6, lerp(MAIN_RD[k][1], MAIN_RD[k + 1][1], f)); hs.push(2.6, R()); hk.push(1, .70, .36) }
  for (let i = 0; i < 60; i++) { hp.push(118 + R() * 60, 2 + R() * 16, 60 - R() * 150); hs.push(1.2 + R(), R()); hk.push(...(R() < .7 ? [1, .7, .36] : [.9, .9, 1])) }
  for (let i = 0; i < 14 && i * 2 < POOLS.length; i++) poolU[i].set(POOLS[i * 2], POOLS[i * 2 + 1])
  const glowPts = (P, S, K) => {
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('s', new BufferAttribute(new Float32Array(S), 2)); g.setAttribute('c', new BufferAttribute(new Float32Array(K), 3))
    const m = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT, uPx: { value: 1 }, uK: { value: 1 } },
      vertexShader: `attribute vec2 s;attribute vec3 c;uniform float uT,uPx,uK;varying vec3 k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*s.x*uK*1020./-m.z,1.2*uPx,90.*uPx);k=c*(.85+.15*sin(uT*2.+s.y*40.));}`,
      fragmentShader: `varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,0.,d);gl_FragColor=vec4(k*(g*g*g*.7+smoothstep(.26,.12,d)),1.);}` })); m.frustumCulled = false; scene.add(m); return m
  }
  const hillLights = glowPts(hp, hs, hk)
  const lampGlow = glowPts([LX, 5.85, LZ + .05], [2.6, .3], [1, .74, .42])

  // string lights: one bulb brightens for each person coming
  const bulbs = [], wires = new MeshBasicMaterial({ color: '#0d0a18' })
  const strand = (a, b, sag, n) => {
    const m = a.clone().add(b).multiplyScalar(.5); m.y -= sag * 2; const c = new QuadraticBezierCurve3(a, m, b)
    scene.add(new Mesh(new TubeGeometry(c, 24, .012, 4), wires)); for (let i = 0; i < n; i++) { const p = c.getPoint((i + .5) / n); p.y -= .09; bulbs.push(p) }
  }
  const v = (x, y, z) => new Vector3(x, y, z), postY = 3.0, PZ = 5.45
  for (const x of [-2.5, 2.5]) { const g = new Mesh(new CylinderGeometry(.035, .045, postY + .1, 8), M.trim); g.position.set(x, postY / 2, PZ); scene.add(g) }
  strand(v(-2.5, postY, PZ), v(2.5, postY, PZ), .36, 11)
  strand(v(-2.55, 2.95, 1.2), v(-2.5, postY, PZ), .26, 6); strand(v(2.55, 2.95, 1.2), v(2.5, postY, PZ), .26, 6)
  strand(v(-.6, 2.62, .36), v(-2.5, postY, PZ), .30, 7); strand(v(-.6, 2.62, .36), v(2.5, postY, PZ), .30, 7)
  // fill the front string first, middle outwards, so the lit ones are the ones you see
  const order = bulbs.map((p, i) => [i < 11 ? Math.abs(i - 5) + (i > 5 ? .1 : 0) : 20 + R() * 20, p]).sort((a, b) => a[0] - b[0]).map(q => q[1])
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(new Float32Array(order.flatMap(p => [p.x, p.y, p.z])), 3)); bg.setAttribute('i', new BufferAttribute(new Float32Array(order.map((_, i) => i)), 1))
  const bU = { uT, uPx: { value: 1 }, uLit: { value: 0 }, uMe: { value: -1 }, uPop: { value: 0 } }
  const bulb = new Points(bg, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: bU,
    vertexShader: `attribute float i;uniform float uT,uPx,uLit,uMe,uPop;varying vec3 k;varying float on;varying float f;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;on=clamp(uLit-i,0.,1.);float me=1.-step(.5,abs(i-uMe));
      f=me;gl_PointSize=clamp(uPx*(300.+on*430.+me*on*(260.+900.*uPop))/-m.z,2.,190.*uPx);k=mix(vec3(1.,.55,.24)*.42,vec3(1.,.80,.44)*(1.02+.08*sin(uT*1.7+i*2.)),on);}`,
    fragmentShader: `varying vec3 k;varying float on,f;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);float g=smoothstep(1.,0.,d);float st=smoothstep(.05,0.,min(abs(u.x),abs(u.y)))*g*g*on*(.35+.5*f);gl_FragColor=vec4(k*(g*g*g*.75+st)+vec3(1.,.93,.78)*smoothstep(mix(.24,.15,on),.06,d)*mix(.45,1.,on),1.);}`
  })); bulb.frustumCulled = false; scene.add(bulb)

  // two people out front with sparklers
  const sparkler = (x, y, z, s, seed) => {
    const m = new Mesh(new PlaneGeometry(s, s), new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uT, uS: { value: seed } },
      vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);m.xy+=position.xy;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `${NOISE}varying vec2 u;uniform float uT,uS;void main(){float r=length(u),a=atan(u.y,u.x)/6.28318+.5;float k=0.;
        for(int j=0;j<3;j++){float J=float(j);float fr=floor(uT*11.+J*.33)+uS+J*7.;float n=22.+J*7.;float id=floor(a*n);float q=h2(vec2(id,fr));float w=abs(fract(a*n)-.5)*2.*r*6.28/n;float L=.25+.7*q;float s=smoothstep(.018,.0,w)*step(r,L)*smoothstep(L-.45,L,r+.12);k+=s*(.4+q)*.55;}
        k+=exp(-r*13.)*1.6+exp(-r*3.6)*.30;gl_FragColor=vec4(mix(vec3(1.,.64,.28),vec3(1.,.96,.85),exp(-r*3.))*k*smoothstep(1.,.75,r),1.);}` })); m.position.set(x, y, z); m.frustumCulled = false; scene.add(m); return m
  }
  const person = (x, y, z, h, side, c1) => {
    const g = new Group(), mat = new MeshLambertMaterial({ color: '#1c1433' }), sk = mat
    const cap = (r, a, b, m) => { const d = b.clone().sub(a), L = d.length(), q = new Mesh(new CylinderGeometry(r, r, L, 8), m); q.position.copy(a).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(v(0, 1, 0), d.normalize()); g.add(q); const e = new Mesh(new SphereGeometry(r, 8, 6), m); e.position.copy(b); g.add(e) }
    cap(.068, v(-.09, 0, 0), v(-.08, h * .5, 0), mat); cap(.068, v(.09, 0, 0), v(.08, h * .5, 0), mat); cap(.135, v(0, h * .50, 0), v(0, h * .775, 0), mat)
    cap(.05, v(side * .17, h * .76, 0), v(side * .42, h * .80, .1), mat); cap(.042, v(side * .42, h * .80, .1), v(side * .50, h * .99, .14), sk)
    cap(.05, v(-side * .17, h * .76, 0), v(-side * .27, h * .55, .05), mat)
    const hd = new Mesh(new SphereGeometry(.105, 12, 10), sk); hd.position.set(0, h * .92, 0); g.add(hd); const hair = new Mesh(new SphereGeometry(.115, 12, 10), mat); hair.position.set(0, h * .94, -.03); hair.scale.set(1, 1, .95); g.add(hair)
    g.position.set(x, y, z); scene.add(g); return g
  }
  const pa = person(-2.0, 0, 4.0, 1.66, -1), pb = person(-.52, 0, 4.1, 1.72, 1)
  const sa = sparkler(-2.50, 1.80, 4.16, 1.4, 0), sb = sparkler(-.02, 1.88, 4.26, 1.4, 40)

  const fw = fireworks([
    { at: [-15, 27, -58], t: 12.4, every: 7.3, col: [1, .78, .36] }, { at: [13, 31, -60], t: 14.1, every: 8.9, col: [.55, .86, 1] }, { at: [-4, 36, -64], t: 16.0, every: 10.7, col: [1, .42, .36] }, { at: [21, 25, -58], t: 18.3, every: 9.7, col: [.78, .5, 1] }, { at: [-22, 34, -62], t: 20.0, every: 11.9, col: [1, .5, .75] }
  ], 9, 8, 130); scene.add(fw)

  const C = [[1, .78, .36], [.55, .86, 1], [1, .42, .36], [.78, .5, 1], [1, .5, .75]]
  const fw2 = fireworks(Array.from({ length: 11 }, (_, i) => ({ at: [(R() - .5) * 46, 24 + R() * 16, -56 - R() * 8], t: i * .37, every: 2.9 + R() * 1.6, col: C[i % 5] })), 10, 31, 110); fw2.visible = false; scene.add(fw2)

  const mark = new Mesh(new PlaneGeometry(26, 26), new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms: { uT, uA: { value: 0 } },
    vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 u;uniform float uT,uA;void main(){float r=length(u*vec2(1.,.82));float k=smoothstep(.03,.0,abs(r-.44))+.30*exp(-abs(r-.44)*18.);float q=fract(uT*.7);k+=smoothstep(.03,.0,abs(r-.44-q*.4))*(1.-q)*.6;gl_FragColor=vec4(vec3(1.,.80,.45)*k*uA,1.);}` })); mark.rotation.x = -Math.PI / 2; mark.position.set(0, 6.8, -2.6); scene.add(mark)

  const tgt = new Vector3(), end = new Vector3(), from = new Vector3(15, 112, 104), pcol = new Color()
  let lit = 0, litTo = 0, pop = 0, lastT = 0, roof = .40, base = .84
  function update(t, tl, aspect, px, size, o) {
    cam.aspect = aspect
    const q0 = o.still ? 1 : span(t, tl.street[0], tl.street[1]), q = lerp(q0 * .10, 1, ease(clamp((q0 - .10) / .90))), e = 1 - Math.pow(1 - q, 2.0)
    const tall = clamp((1.0 - aspect) / .54)
    const hold = o.still ? 0 : ease(span(t, tl.street[1] - .4, tl.street[1] + 1.5)), k = o.still || t < tl.street[1] ? 1 : .06
    roof += (o.roof - roof) * k; base += (o.ground - base) * k
    // stand back far enough that our whole house fits between the words and the address
    cam.fov = lerp(45, 42, tall); const half = Math.tan(cam.fov * Math.PI / 360), camY = lerp(2.4, 2.0, tall)
    const dist = clamp((RIDGE + .55) / Math.max(.2, base - roof) / (2 * half), 15, 38)
    end.set(lerp(2.3, 1.7, tall) + Math.sin(t * .16) * .35 * hold, lerp(2.4, 2.0, tall) + Math.sin(t * .11) * .12 * hold, dist)
    cam.position.set(lerp(from.x, end.x, e), lerp(from.y, end.y, 1 - Math.pow(1 - q, 2.15)), lerp(from.z, end.z, e))
    const f = camY + dist * Math.tan(Math.atan((RIDGE + .35 - camY) / dist) - Math.atan((1 - 2 * roof) * half))
    tgt.set(lerp(13, lerp(.1, -.35, tall), ease(clamp(q * 1.5))), lerp(0, f, e) + (o.scroll || 0) * 1.5, lerp(14, 0, ease(clamp(q * 1.4))))
    fadeU.value = o.still ? 1 : ease(span(q, .30, .62)); mark.material.uniforms.uA.value = o.still ? 0 : span(q0, .04, .16) * (1 - span(q, .30, .55))
    cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    uT.value = t; const b = (Math.sin(t * 3.2) + 1) / 2; uBeat.value = b * b
    palJS(t * .42, pcol); party.color.copy(pcol); party.intensity = 17 + 3 * uBeat.value
    const s = size / 844; lampGlow.material.uniforms.uPx.value = hillLights.material.uniforms.uPx.value = bU.uPx.value = px * s; st.material.uniforms.uPx.value = px; st.material.uniforms.uT.value = t
    fw.material.uniforms.uT.value = t; fw.material.uniforms.uA.value = lerp(1, .5, span(t, tl.street[1] + .5, tl.street[1] + 3)); fw.material.uniforms.uPx.value = px * s
    const dt = clamp(t - lastT, 0, .1); lastT = t; lit += (litTo - lit) * Math.min(1, dt * 3.2); if (o.still) lit = litTo; pop *= Math.pow(.12, dt); bU.uLit.value = lit; bU.uPop.value = pop
    pa.rotation.z = Math.sin(t * 1.5) * .035; pb.rotation.z = Math.sin(t * 1.3 + 1) * .035
    sa.position.x = -2.50 - Math.sin(t * 1.5) * .06; sb.position.x = -.02 - Math.sin(t * 1.3 + 1) * .06
    fw.visible = !o.still; fw2.visible = !!o.party && !o.still; fw2.material.uniforms.uT.value = t; fw2.material.uniforms.uA.value = .8; fw2.material.uniforms.uPx.value = px * s
  }
  const setParty = p => { const n = Math.min(p.lit || 0, order.length); if (n > litTo && p.me) pop = 1; litTo = n; bU.uMe.value = p.me ? n - 1 : -1; if (p.number != null) setNumber(p.number) }
  return { scene, cam, update, setParty }
}
