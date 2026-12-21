import { WebGLRenderer, ColorManagement, LinearSRGBColorSpace, TextureLoader, WebGLRenderTarget, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, LinearFilter, LinearMipmapLinearFilter, Vector2 } from 'three'
import { NOISE, span, ease } from './util.js'
import { makeSpace, lapAt } from './space.js'
import { makeCity } from './city.js'
import { makeStreet } from './street.js'

// Seconds. One lap of the sun, dive to New Zealand, over Wellington, down to the house.
export const TL = { lap: [0.3, 5.2], dive: [4.9, 8.3], city: [7.9, 11.7], street: [11.2, 16.6], cutA: [7.75, 8.6], cutB: [11.05, 11.85], end: 16.6 }

async function create(canvas, base = '', { still = false } = {}) {
  ColorManagement.enabled = false
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' })
  renderer.outputColorSpace = LinearSRGBColorSpace; renderer.setClearColor('#0a0614')
  renderer.info.autoReset = true
  let dpr = Math.min(window.devicePixelRatio || 1, 2), W = 1, H = 1, street = makeStreet(), space = null, city = null
  const buf = new Vector2()
  function resize() {
    const r = canvas.getBoundingClientRect(); const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height))
    if (w === W && h === H && renderer.getPixelRatio() === dpr) return
    W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false)
    if (rtA) { renderer.getDrawingBufferSize(buf); rtA.setSize(buf.x, buf.y); rtB.setSize(buf.x, buf.y) }
  }
  let rtA = null, rtB = null
  const post = new Scene(), pc = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const pm = new ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { A: { value: null }, B: { value: null }, q: { value: 0 }, uT: { value: 0 }, uCloud: { value: 1 }, uAsp: { value: 1 } },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `${NOISE}varying vec2 u;uniform sampler2D A,B;uniform float q,uT,uCloud,uAsp;void main(){vec2 c=u-.5;float j=h2(gl_FragCoord.xy+uT);
      float bl=sin(3.14159*q)*.30;float zA=1.+q*q*2.2,zB=1.-.0*q;zB=mix(.55,1.,smoothstep(0.,1.,q));vec3 a=vec3(0.),b=vec3(0.);
      for(int i=0;i<9;i++){float s=(float(i)+j)/9.;a+=texture2D(A,.5+c/(zA*(1.+bl*s))).rgb;b+=texture2D(B,.5+c/(1./zB)*(1.-bl*s*.6)).rgb;}
      a/=9.;b/=9.;float m=smoothstep(.30,.72,q+(length(c)-.35)*-.25);vec3 col=mix(a,b,m);
      if(uCloud>0.){vec2 p=c*vec2(uAsp,1.);float z=exp(-fract(q)*1.5);float d=fbm2(p*5.*z+3.+q*2.)*.62+fbm2(p*13.*z-q*3.)*.38;float k=smoothstep(.25,.75,d+sin(3.14159*q)*.62-.36)*smoothstep(0.,.22,q)*smoothstep(1.,.74,q);
        col=mix(col,mix(vec3(.17,.13,.32),vec3(.52,.47,.74),d*1.25-.1),k*.94*uCloud);}
      gl_FragColor=vec4(col,1.);}`
  }); const quad = new Mesh(new PlaneGeometry(2, 2), pm); quad.frustumCulled = false; post.add(quad)

  const view = { still, scroll: 0, roof: 0.40, ground: 0.84, party: false }
  let T = still ? TL.end + 1.2 : TL.end, rate = 1, flying = false, run = false, last = 0, done = null, onFrame = null, minGap = 0, slow = 0, seen = 0, raf = 0
  const size = () => Math.max(H, 480)
  function draw(t) {
    resize(); const asp = W / H, S = size()
    const inA = t > TL.cutA[0] && t < TL.cutA[1], inB = t > TL.cutB[0] && t < TL.cutB[1]
    if (space && (t < TL.cutA[1])) space.update(t, TL, asp, dpr, S)
    if (city && t > TL.cutA[0] && t < TL.cutB[1]) city.update(t, TL, asp, dpr, S)
    if (t > TL.cutB[0]) street.update(t, TL, asp, dpr, S, view)
    if (inA || inB) {
      if (!rtA) { renderer.getDrawingBufferSize(buf); const o = { minFilter: LinearFilter, magFilter: LinearFilter, samples: 2 }; rtA = new WebGLRenderTarget(buf.x, buf.y, o); rtB = new WebGLRenderTarget(buf.x, buf.y, o); pm.uniforms.A.value = rtA.texture; pm.uniforms.B.value = rtB.texture }
      const a = inA ? space : city, b = inA ? city : street, c = inA ? TL.cutA : TL.cutB
      renderer.setRenderTarget(rtA); renderer.render(a.scene, a.cam); renderer.setRenderTarget(rtB); renderer.render(b.scene, b.cam); renderer.setRenderTarget(null)
      pm.uniforms.q.value = span(t, c[0], c[1]); pm.uniforms.uT.value = t; pm.uniforms.uCloud.value = inA ? 1 : 0; pm.uniforms.uAsp.value = asp
      renderer.render(post, pc); return
    }
    const s = t <= TL.cutA[0] ? space : t <= TL.cutB[0] ? city : street
    if (s) renderer.render(s.scene, s.cam)
  }
  function loop(now) {
    if (!run) return
    raf = requestAnimationFrame(loop)
    const gap = now - last; if (gap < minGap) return
    last = now; const dt = Math.min(gap, 66) / 1000
    // drop resolution on phones that can't keep up
    if (seen++ > 5 && gap < 400) { slow = slow * .92 + gap * .08; if (slow > 30 + minGap && dpr > 1.05 && seen > 30) { dpr = Math.max(1, dpr * .78); seen = 0; slow = 16 } }
    T += dt * (flying ? rate : 1); if (flying) rate += (1 - rate) * Math.min(1, dt * 1.1)
    draw(T); if (onFrame) onFrame(T)
    if (flying && T >= TL.end) { flying = false; if (done) { const d = done; done = null; d() } drop() }
  }
  function drop() { minGap = 24; if (rtA) { rtA.dispose(); rtB.dispose(); rtA = rtB = null } }
  const api = {
    TL, view, canvas,
    async loadFlight() {
      if (space) return
      const L = new TextureLoader(), get = f => L.loadAsync((window.JOURNEY_FILES && window.JOURNEY_FILES[f]) || base + f)
      const [day, night, clouds, nz, nzl, wlg] = await Promise.all(['earth-day.webp', 'earth-night.webp', 'earth-clouds.webp', 'nz-day.webp', 'nz-lights.webp', 'wellington.webp'].map(get))
      for (const t of [day, night, clouds, nz, nzl]) { t.anisotropy = 8; t.minFilter = LinearMipmapLinearFilter } wlg.minFilter = LinearFilter; wlg.generateMipmaps = false
      day.wrapS = night.wrapS = clouds.wrapS = 1000
      const c = makeCity({ wlg }), s = makeSpace({ day, night, clouds, nz, nzl })
      resize(); for (const x of [s, c, street]) { if (renderer.compileAsync) await renderer.compileAsync(x.scene, x.cam); else renderer.compile(x.scene, x.cam) }
      city = c; space = s
    },
    // short: just the terraces from above and the drop to our door, which needs none of the Earth files
    fly(cb, short) { onFrame = cb; T = short ? TL.cutB[1] + .05 : 0; rate = 1; flying = true; minGap = 0; api.start(); return new Promise(r => { done = r }) },
    hurry() { if (flying) rate = 4.5 },
    land() { if (T < TL.end) T = TL.end; flying = false; onFrame = null; if (done) { const d = done; done = null; d() } drop() },
    start() { if (view.still) { draw(T); return } if (run) return; run = true; last = performance.now(); seen = 0; slow = 16; raf = requestAnimationFrame(loop) },
    stop() { run = false; cancelAnimationFrame(raf) },
    draw, setParty(p) { street.setParty(p); if (view.still) draw(T) },
    lap: t => lapAt(t, TL),
    frameAt(r, g) { view.roof = r; view.ground = g; if (view.still) draw(T) },
    celebrate() { view.party = true },
    get flying() { return flying }, get time() { return T }
  }
  if (!still) minGap = 24
  return api
}
window.Journey = { create, TL }
