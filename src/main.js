import { WebGLRenderer, ColorManagement, LinearSRGBColorSpace, TextureLoader, WebGLRenderTarget, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, LinearFilter, LinearMipmapLinearFilter, LinearMipmapNearestFilter, Vector2, CustomBlending, ZeroFactor, SrcAlphaFactor, AddEquation } from 'three'
import { NOISE, span, ease, clamp, lerp, breathe } from './util.js'
import { makeSpace, lapAt } from './space.js'
import { makeGalaxy } from './galaxy.js'
import { makeCity } from './city.js'
import { makeStreet } from './street.js'
import { makeQuality, noChip } from './quality.js'
import { STOPS, SPOTS, EDGE } from './plan.js'

// Seconds, with zero where the Earth's year begins. In from outside the Milky Way, past the outer planets, one lap of the sun, dive to New Zealand, over Wellington, down to the house.
export const TL = { start: -8.4, galaxy: [-8.4, -3], zoom: -5.5, cutG: [-3.8, -3], solar: -3.8, lap: [0.3, 5.2], dive: [4.9, 8.3], city: [7.9, 11.7], street: [11.2, 16.6], cutA: [7.75, 8.6], cutB: [11.05, 11.85], end: 16.6 }

async function create(canvas, base = '', { still = false } = {}) {
  ColorManagement.enabled = false
  // no graphics chip: smoothing edges costs more there than drawing extra pixels, so spend it on pixels
  const soft = noChip(), renderer = new WebGLRenderer({ canvas, antialias: !soft, alpha: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = LinearSRGBColorSpace; renderer.setClearColor('#0a0614', 1)
  renderer.info.autoReset = true
  const sharp = makeQuality({ device: window.devicePixelRatio || 1, soft })
  let dpr = sharp.dpr, W = 1, H = 1, street = await makeStreet(), galaxy = null, space = null, city = null
  street.bake(renderer)
  const buf = new Vector2()
  function resize() {
    const r = canvas.getBoundingClientRect(); const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height))
    if (w === W && h === H && renderer.getPixelRatio() === dpr) return
    if (w !== W || h !== H) sharp.hush(performance.now() + 700)
    W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false)
    if (rtA) fitTargets()
  }
  // the two changeovers are blurred on purpose, so both sides can be drawn a little smaller
  let rtA = null, rtB = null
  const fitTargets = () => { renderer.getDrawingBufferSize(buf); const k = Math.min(1, (soft ? Math.max(.5 * dpr, .9) : 1.6) / dpr), w = Math.ceil(buf.x * k), h = Math.ceil(buf.y * k); for (const t of [rtA, rtB]) t.setSize(w, h); pm.uniforms.uR.value.set(w, h) }
  const post = new Scene(), pc = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const pm = new ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { A: { value: null }, B: { value: null }, q: { value: 0 }, uT: { value: 0 }, uCloud: { value: 1 }, uAsp: { value: 1 }, uR: { value: new Vector2(1, 1) } },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `${NOISE}
#define N ${soft ? 4 : 9}
varying vec2 u;uniform sampler2D A,B;uniform float q,uT,uCloud,uAsp;uniform vec2 uR;void main(){vec2 c=u-.5;
      float bl=sin(3.14159*q)*.30;float zA=1.+q*q*2.2,zB=1.-.0*q;zB=mix(.55,1.,smoothstep(0.,1.,q));vec3 a=vec3(0.),b=vec3(0.);
      // each step along the blur reads a copy already softened by the length of the step, so there is no speckle and no ghosting
      float far=length(c*uR)*bl/float(N),la=log2(max(1.,far/zA)),lb=log2(max(1.,far*zB*.6));
      for(int i=0;i<N;i++){float s=(float(i)+.5)/float(N);a+=textureLod(A,.5+c/(zA*(1.+bl*s)),la).rgb;b+=textureLod(B,.5+c*zB*(1.-bl*s*.6),lb).rgb;}
      a/=float(N);b/=float(N);float m=smoothstep(.30,.72,q+(length(c)-.35)*-.25);vec3 col=mix(a,b,m);
      if(uCloud>0.){vec2 p=c*vec2(uAsp,1.);float z=exp(-fract(q)*1.5);float d=fbm2(p*5.*z+3.+q*2.)*.62+fbm2(p*13.*z-q*3.)*.38;float k=smoothstep(.25,.75,d+sin(3.14159*q)*.62-.36)*smoothstep(0.,.22,q)*smoothstep(1.,.74,q);
        col=mix(col,mix(vec3(.17,.13,.32),vec3(.52,.47,.74),d*1.25-.1),k*.94*uCloud);}
      gl_FragColor=vec4(col,1.);}`
  }); const quad = new Mesh(new PlaneGeometry(2, 2), pm); quad.frustumCulled = false; post.add(quad)
  let meltK = still ? 1 : 0
  // the bottom of the picture melts into the page; done here because a CSS mask over moving pixels is slow on phones
  const melt = new Scene(), mm = new ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: ZeroFactor, blendDst: SrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: SrcAlphaFactor,
    vertexShader: `varying float y;void main(){y=uv.y;gl_Position=vec4(position.x,mix(-1.,-.68,uv.y),0.,1.);}`, uniforms: { k: { value: 1 } }, fragmentShader: `varying float y;uniform float k;void main(){gl_FragColor=vec4(0.,0.,0.,mix(1.,y,k));}` }), mq = new Mesh(new PlaneGeometry(2, 2), mm); mq.frustumCulled = false; melt.add(mq)

  const view = { still, melt: false, scroll: 0, roof: 0.40, ground: 0.84, party: false }
  let T = still ? TL.end + 1.2 : TL.end, rate = 1, flying = false, run = false, last = 0, done = null, onFrame = null, minGap = 0, raf = 0
  const size = () => Math.max(H, 480)

  // ——— parking tour ———
  const tour = { b: 0, bTo: 0, x: .6, z: 3, d: 31, a: 0, lift: 0, glow: 0, vx: 0, vz: 0, trip: null, held: false, onMove: null }
  const reach = d => d * (W / H < .75 ? 1 : W / H < 1.2 ? .86 : .74) * (tour.lift ? Math.max(.95, .78 / (1 - tour.lift)) : 1)
  const keep = () => { tour.x = clamp(tour.x, ...EDGE.x); tour.z = clamp(tour.z, ...EDGE.z); tour.d = clamp(tour.d, ...EDGE.d) }
  function endTrip(ok) { const q = tour.trip; tour.trip = null; if (q) q.done(ok) }
  function tourStep(dt) {
    tour.b += clamp(tour.bTo - tour.b, -dt / 1.9, dt / 1.5); tour.glow = clamp(tour.glow + (tour.bTo ? dt * .9 : -dt * 2))
    const q = tour.trip
    if (q) {
      q.t += dt; const e = ease(clamp(q.t / q.len))
      tour.x = lerp(q.a.x, q.b.x, e); tour.z = lerp(q.a.z, q.b.z, e); tour.a = lerp(q.a.a, q.b.a, e)
      tour.d = Math.exp(lerp(Math.log(q.a.d), Math.log(q.b.d), e) + q.up * Math.pow(Math.sin(Math.PI * e), 2))
      if (q.t >= q.len) endTrip(true)
    } else if (!tour.held && (tour.vx || tour.vz)) {
      tour.x += tour.vx * dt; tour.z += tour.vz * dt; const k = Math.pow(.035, dt); tour.vx *= k; tour.vz *= k; keep()
      if (Math.hypot(tour.vx, tour.vz) < .15) tour.vx = tour.vz = 0
    }
    if (tour.b <= 0 && !tour.bTo) { view.tour = null; minGap = 24; sharp.enter('front'); tune(); if (tour.closed) { const f = tour.closed; tour.closed = null; f() } }
  }
  function draw(t) {
    resize(); const asp = W / H, S = size()
    const inG = !!galaxy && t > TL.cutG[0] && t < TL.cutG[1], inA = t > TL.cutA[0] && t < TL.cutA[1], inB = t > TL.cutB[0] && t < TL.cutB[1]
    if (galaxy && t < TL.cutG[1]) galaxy.update(t, TL, asp, dpr, S)
    if (space && t > TL.cutG[0] && t < TL.cutA[1]) space.update(t, TL, asp, dpr, S)
    if (city && t > TL.cutA[0] && t < TL.cutB[1]) city.update(t, TL, asp, dpr, S)
    if (t > TL.cutB[0]) street.update(t, TL, asp, dpr, S, view)
    if (inG || inA || inB) {
      const a = inG ? galaxy : inA ? space : city, b = inG ? space : inA ? city : street, c = inG ? TL.cutG : inA ? TL.cutA : TL.cutB, q = span(t, c[0], c[1])
      if (!rtA) { const o = { minFilter: soft ? LinearMipmapNearestFilter : LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, samples: soft ? 0 : 4 }; rtA = new WebGLRenderTarget(4, 4, o); rtB = new WebGLRenderTarget(4, 4, o); fitTargets(); pm.uniforms.A.value = rtA.texture; pm.uniforms.B.value = rtB.texture }
      // skip whichever side is still fully hidden
      if (q < .82) { renderer.setRenderTarget(rtA); renderer.render(a.scene, a.cam) }
      if (q > .20) { renderer.setRenderTarget(rtB); renderer.render(b.scene, b.cam) }
      renderer.setRenderTarget(null); pm.uniforms.q.value = q; pm.uniforms.uT.value = t; pm.uniforms.uCloud.value = inA ? 1 : 0; pm.uniforms.uAsp.value = asp
      renderer.render(post, pc); return
    }
    const s = t <= TL.cutG[0] ? galaxy : t <= TL.cutA[0] ? space : t <= TL.cutB[0] ? city : street
    if (s) renderer.render(s.scene, s.cam)
    if (still) meltK = view.melt && !view.tour ? 1 : 0
    if (meltK > .01) { mm.uniforms.k.value = meltK; renderer.autoClear = false; renderer.render(melt, pc); renderer.autoClear = true }
  }
  function tune() { dpr = sharp.dpr; street.lite(sharp.lite) }
  const typing = () => { const e = document.activeElement; return !!e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) }
  function pace(gap, now) { if (typing()) sharp.hush(now + 900); else if (sharp.frame(gap, now)) tune() }
  function loop(now) {
    if (!run) return
    raf = requestAnimationFrame(loop)
    const gap = now - last; if (gap < minGap) return
    last = now; const dt = Math.min(gap, 66) / 1000
    pace(gap, now)
    if (view.tour) tourStep(dt)
    meltK += ((view.melt && !flying && !tour.bTo ? 1 : 0) - meltK) * Math.min(1, dt * 5)
    T += dt * (flying ? rate : 1); if (flying) rate += (1 - rate) * Math.min(1, dt * 1.1)
    const T1 = T - dt * (flying ? rate : 1)
    draw(T); if (onFrame) onFrame(T, rate); if (view.tour && tour.onMove) tour.onMove()
    if (api.onBoom && !flying && !view.tour && T > TL.end) for (const f of view.party ? street.far.concat(street.big) : street.far) if (T >= f.t && Math.floor((T - f.t) / f.every) > Math.floor((T1 - f.t) / f.every)) api.onBoom(f.at[0] / 24, view.party)
    if (flying && T >= TL.end) { flying = false; onFrame = null; if (done) { const d = done; done = null; d() } drop() }
  }
  function drop() { minGap = 24; sharp.enter('front'); if (soft) clock([TL.end + 1], 29); tune(); if (rtA) { rtA.dispose(); rtB.dispose(); rtA = rtB = null } }
  const px = new Uint8Array(4), gl = renderer.getContext()
  async function warm(times) {
    const keep = T, was = view.tour, small = new WebGLRenderTarget(48, 96); view.tour = null
    for (const t of times) {
      if (flying) break
      const s = t < TL.cutG[0] ? galaxy : t < TL.cutA[1] ? space : t < TL.cutB[1] ? city : street; if (!s) continue
      s.update(t, TL, W / H, dpr, size(), view); renderer.setRenderTarget(small); renderer.render(s.scene, s.cam); renderer.setRenderTarget(null); await new Promise(r => setTimeout(r, 4))
    }
    small.dispose(); view.tour = was; if (!flying && !run) T = keep
  }
  // Time one frame at one pixel per point. The best of a few tries, because a chip that has just woken up is slow at first.
  const cost = (t, tries = soft ? 1 : 3) => { let c = 1e9; draw(t); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); for (let i = 1; i <= tries; i++) { const a = performance.now(); draw(t + .02 * i); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); c = Math.min(c, performance.now() - a) } return c }
  const fits = (ms, ok = soft ? 23 : 30) => Math.sqrt(ok / Math.max(ms, 1))
  // the same measurement for the long flight, taken while it loads rather than as it starts
  let known = null
  async function clockAhead(times) {
    let worst = 0; for (const t of times) { if (flying || run) { dpr = sharp.dpr; return } dpr = 1; resize(); worst = Math.max(worst, cost(t)); dpr = sharp.dpr; await new Promise(r => setTimeout(r)) }
    known = { W, H, d: fits(worst) }
  }
  function clock(times, room) { dpr = 1; resize(); let worst = 0; for (const t of times) worst = Math.max(worst, cost(t)); sharp.hint(fits(worst, room)); dpr = sharp.dpr; return worst }
  const api = {
    get pace() { return { dpr, lite: sharp.lite, soft, steps: sharp.steps, mode: sharp.mode } }, clock,
    TL, view, canvas, onBoom: null,
    async loadFlight() {
      if (space) return
      const L = new TextureLoader(), get = f => L.loadAsync((window.JOURNEY_FILES && window.JOURNEY_FILES[f]) || base + f)
      const [day, night, clouds, nz, nzl, wlg] = await Promise.all(['earth-day.webp', 'earth-night.webp', 'earth-clouds.webp', 'nz-day.webp', 'nz-lights.webp', 'wellington.webp'].map(get))
      for (const t of [day, night, clouds, nz, nzl]) { t.anisotropy = 8; t.minFilter = LinearMipmapLinearFilter } wlg.minFilter = LinearFilter; wlg.generateMipmaps = false
      day.wrapS = night.wrapS = clouds.wrapS = 1000
      await breathe(); const c = await makeCity({ wlg }), s = makeSpace({ day, night, clouds, nz, nzl })
      const g = makeGalaxy(); await breathe(); await g.bake(renderer); await breathe(); c.bake(renderer); await breathe(); s.bake(renderer); resize(); for (const x of [g, s, c, street]) { if (renderer.compileAsync) await renderer.compileAsync(x.scene, x.cam); else renderer.compile(x.scene, x.cam) }
      galaxy = g; city = c; space = s
      // draw a small frame of every part first, so nothing is uploaded or compiled mid-flight, and time it to pick a sharpness this phone can hold
      if (!flying) { await warm([-8, -4.2, -2.2, -1, 1, 4, 6.6, 9, 10.6, 11.9, 12.6, 14, 15.6, TL.end + 1]); await clockAhead([-6, -3.4, 6.6, 8.3, 13]) }
    },
    // short: just the terraces from above and the drop to our door, which needs none of the Earth files
    fly(cb, short) { onFrame = cb; sharp.enter('flight'); if (!short && known && known.W === W && known.H === H) sharp.hint(known.d); else if (soft) clock(short ? [15] : [-6, -3.4, 6.6, 8.3, 13]); tune(); resize(); T = short ? TL.cutB[1] + .05 : TL.start; rate = 1; flying = true; minGap = 0; api.start(); return new Promise(r => { done = r }) },
    hurry() { if (flying) rate = 4.5 },
    land() { if (T < TL.end) T = TL.end; flying = false; onFrame = null; if (done) { const d = done; done = null; d() } drop() },
    start() { if (view.still) { draw(T); return } if (run) return; run = true; last = performance.now(); sharp.hush(last + 500); raf = requestAnimationFrame(loop) },
    stop() { run = false; cancelAnimationFrame(raf) },
    draw, setParty(p) { street.setParty(p); if (view.still) draw(T) },
    lap: t => lapAt(t, TL),
    frameAt(r, g) { view.roof = r; view.ground = g; if (view.still) draw(T) },
    celebrate() { view.party = true },
    // Glide from the door over the grounds. to() settles true on arrival, false if a finger took over.
    tour: {
      open(lift = 0) { tour.lift = lift; Object.assign(tour, { ...STOPS.house, d: reach(STOPS.house.d), vx: 0, vz: 0, held: false, bTo: 1 }); if (T < TL.end) T = TL.end; view.tour = tour; minGap = 0; sharp.enter('tour'); tune(); if (still) { tour.b = tour.glow = 1; draw(T) } else api.start() },
      close(now) { endTrip(false); tour.bTo = 0; tour.vx = tour.vz = 0; tour.held = false; if (still || now) { if (!still) minGap = 24; tour.b = 0; view.tour = null; draw(T); return Promise.resolve() } return new Promise(r => { tour.closed = r }) },
      to(name, secs) {
        endTrip(false); const g = STOPS[name], b = { x: g.x, z: g.z, a: g.a, d: reach(g.d) }, a = { x: tour.x, z: tour.z, a: tour.a, d: tour.d }, far = Math.hypot(a.x - b.x, a.z - b.z)
        tour.vx = tour.vz = 0; if (still || secs === 0) { Object.assign(tour, b); if (secs === 0) tour.b = tour.glow = 1; draw(T); if (tour.onMove) tour.onMove(); return Promise.resolve(true) }
        return new Promise(done => { tour.trip = { a, b, t: 0, len: secs || clamp(1.3 + far / 48, 1.4, 4), up: clamp(far / 260, 0, .5), done } })
      },
      grab(x, y) { endTrip(false); tour.held = street.ground(x, y); tour.vx = tour.vz = 0; tour.when = performance.now() },
      drag(x, y) {
        if (!tour.held) return; const [gx, gz] = street.ground(x, y), dx = clamp(tour.held[0] - gx, -30, 30), dz = clamp(tour.held[1] - gz, -30, 30), now = performance.now(), dt = Math.max(8, now - tour.when) / 1000; tour.when = now
        tour.x += dx; tour.z += dz; keep(); const k = Math.min(1, dt * 14); tour.vx += (dx / dt - tour.vx) * k; tour.vz += (dz / dt - tour.vz) * k; if (still) { draw(T); if (tour.onMove) tour.onMove() } else street.update(T, TL, W / H, dpr, size(), view)
      },
      push(x, z) { endTrip(false); if (still) { tour.x += x * tour.d * .15; tour.z += z * tour.d * .15; keep(); draw(T); if (tour.onMove) tour.onMove() } else { tour.vx += x * tour.d * .7; tour.vz += z * tour.d * .7 } },
      release() { if (performance.now() - tour.when > 90) tour.vx = tour.vz = 0; const v = Math.hypot(tour.vx, tour.vz), top = tour.d * 1.6; if (v > top) { tour.vx *= top / v; tour.vz *= top / v } tour.held = false },
      zoom(k) { endTrip(false); tour.d = clamp(tour.d * k, ...EDGE.d); if (still) { draw(T); if (tour.onMove) tour.onMove() } },
      spots() { const o = {}; for (const n in SPOTS) { const [x, y, ok] = street.spot(SPOTS[n]); o[n] = [(x + 1) / 2 * W, (1 - y) / 2 * H, ok] } return o },
      ear() { const c = street.cam.position, [x] = street.spot(SPOTS.house); return [Math.hypot(c.x, c.y - 3, c.z), clamp(x, -1, 1) * .7] },
      onMove(f) { tour.onMove = f }, get on() { return !!view.tour }, get at() { return tour }
    },
    get flying() { return flying }, get time() { return T }
  }
  if (!still) { minGap = 24; resize(); await breathe(); await warm([12, TL.end + 1]) }
  return api
}
window.Journey = { create, TL }
