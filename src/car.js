import { Group, Mesh, BufferGeometry, BufferAttribute, SphereGeometry, CylinderGeometry, BoxGeometry, TorusGeometry, CircleGeometry, CapsuleGeometry, PlaneGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, Vector2, Vector3, MeshPhongMaterial, MeshLambertMaterial, MeshBasicMaterial, ShaderMaterial, DoubleSide, Color } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { clamp, lerp } from './util.js'

// A small cream convertible with its roof down. Nose along +x, wheels on y = 0, driver on the right.
const PAINT = '#fbf5e8', SEAT = '#35323c', DARK = '#1b1728', FABRIC = '#2b2440', ALLOY = '#d8d5e2', TYRE = '#17141f'
//        x     half width  sill   shoulder  crown
const ST = [[1.915, .30, .42, .54, .58], [1.89, .52, .30, .62, .665], [1.80, .70, .23, .69, .745], [1.62, .795, .185, .755, .82], [1.36, .84, .17, .81, .885], [1.00, .858, .165, .86, .935], [.66, .865, .165, .895, .965], [.60, .865, .165, .90, .965],
  [.595, .865, .165, .90, 0], [.2, .867, .165, .905, 0], [-.3, .867, .165, .91, 0], [-.8, .866, .165, .92, 0], [-1.03, .864, .165, .925, 0],
  [-1.035, .864, .165, .925, .965], [-1.35, .85, .175, .92, .955], [-1.62, .81, .20, .885, .915], [-1.79, .72, .26, .815, .84], [-1.88, .56, .35, .72, .745], [-1.91, .34, .45, .62, .64]]

// extra cross-sections in between, so the curves stay smooth close up; the cabin edges stay crisp
const FINE = (() => { const o = [], at = i => ST[clamp(i, 0, ST.length - 1)]
  for (let i = 0; i < ST.length - 1; i++) { o.push(ST[i]); const a = ST[i], b = ST[i + 1]; if (Math.abs(a[0] - b[0]) < .02 || !a[4] !== !b[4]) continue
    if (i < 2 || i > ST.length - 4) { o.push(a.map((v, j) => lerp(v, b[j], .5) + (j === 1 ? .012 : j === 3 || j === 4 ? .006 : 0))); continue }
    const p = !at(i - 1)[4] === !a[4] ? at(i - 1) : a, q = !at(i + 2)[4] === !b[4] ? at(i + 2) : b, n = Math.abs(a[0] - b[0]) > .2 ? 3 : 2
    for (let k = 1; k < n; k++) { const f = k / n; o.push(a.map((v, j) => j === 4 && !v ? 0 : j === 0 ? lerp(v, b[j], f) : .5 * (2 * v + (b[j] - p[j]) * f + (2 * p[j] - 5 * v + 4 * b[j] - q[j]) * f * f + (3 * v - p[j] - 3 * b[j] + q[j]) * f * f * f))) } }
  o.push(ST[ST.length - 1]); return o })()

export function makeCar() {
  const L = [], lit = [], c = new Color()
  const tint = (g, col) => { c.set(col); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); g.deleteAttribute('uv'); if (!g.index) { const ix = []; for (let i = 0; i < n; i++) ix.push(i); g.setIndex(ix) } return g }
  const put = (g, col, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1], to) => { g.scale(...s); g.rotateX(r[0]); g.rotateY(r[1]); g.rotateZ(r[2]); g.translate(x, y, z); (to || L).push(tint(g, col)) }
  const both = f => { f(1); f(-1) }

  // body: cross-sections joined nose to tail, with the cabin scooped out of the middle
  const section = ([, w, lo, sh, top], h = Math.min(1, (sh - lo) / .42)) => top
    ? [[.72 * w, lo], [.95 * w, lo + .035 * h], [w, lo + .16 * h], [1.004 * w, (lo + sh) / 2 + .06 * h], [.988 * w, sh - .07 * h], [.945 * w, sh - .012], [.86 * w, lerp(sh, top, .42)], [.62 * w, lerp(sh, top, .78)], [.32 * w, lerp(sh, top, .96)], [0, top]].map(p => [...p, 0])
    : [[.72 * w, lo], [.95 * w, lo + .035 * h], [w, lo + .16 * h], [1.004 * w, (lo + sh) / 2 + .06 * h], [.988 * w, sh - .07 * h], [.95 * w, sh], [.90 * w, sh + .006], [.865 * w, sh - .03], [.84 * w, .46], [0, .42]].map((p, i) => [...p, i > 6 ? 1 : 0])
  const P = [], C = [], I = [], K = [], In = [], full = FINE.map(s => { const h = [[0, s[2], 0], ...section(s)]; return [...h.map(([z, y, k]) => [z, y, k]), ...h.slice(0, -1).reverse().map(([z, y, k]) => [-z, y, k])] }), M = full[0].length, paint = new Color(PAINT), tan = new Color(SEAT)
  full.forEach((sec, i) => sec.forEach(([z, y, k]) => { P.push(FINE[i][0], y, z); K.push(k); const q = k ? tan : paint, d = k ? lerp(.45, 1, clamp((y - .42) / .5)) : lerp(.50, 1, clamp((y - .16) / .42)); C.push(q.r * d, q.g * d, q.b * d) }))
  for (let i = 0; i < FINE.length - 1; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; (K[a] && K[a + 1] && K[b] && K[b + 1] ? In : I).push(a, a + 1, b, a + 1, b + 1, b) }
  for (const [i, f] of [[0, 1], [FINE.length - 1, -1]]) { const o = P.length / 3; P.push(FINE[i][0] + .012 * f, (FINE[i][2] + FINE[i][4]) / 2, 0); C.push(paint.r, paint.g, paint.b); for (let j = 0; j < M - 1; j++) f > 0 ? I.push(o, i * M + j + 1, i * M + j) : I.push(o, i * M + j, i * M + j + 1) }
  const body = new BufferGeometry(); body.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); body.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); body.setIndex(I.concat(In)); body.computeVertexNormals(); const cabin = body.clone(); cabin.setIndex(In); L.push(cabin); body.setIndex(I)

  // wheels: a rounded tyre, a bright rim and seven slim spokes over a dark dish
  const tyre = [[.205, -.09], [.285, -.10], [.306, -.085], [.316, -.05], [.316, .05], [.306, .085], [.285, .10], [.205, .09]].map(p => new Vector2(...p))
  for (const x of [1.22, -1.24]) both(s => {
    const near = s < 0, y = .316, well = new CircleGeometry(.372, 28); put(well, '#0e0b16', x, .335, s * .8705, [0, s > 0 ? 0 : Math.PI, 0]); put(new TorusGeometry(.376, .011, 3, near ? 30 : 12, Math.PI * 1.06), '#d9d2c4', x, .335, s * .869, [0, 0, -.09], [1, 1, .7], lit)
    put(new LatheGeometry(tyre, near ? 36 : 16), TYRE, x, y, s * .80, [Math.PI / 2, 0, 0]); put(new CircleGeometry(.212, near ? 28 : 12), '#242031', x, y, s * .868, [0, s > 0 ? 0 : Math.PI, 0]); put(new TorusGeometry(.216, .013, near ? 5 : 3, near ? 34 : 14), ALLOY, x, y, s * .898, [0, 0, 0], [1, 1, 1], lit)
    for (let i = 0; i < 7; i++) { const g = new CylinderGeometry(.016, .027, .185, near ? 5 : 3, 1, true); g.scale(1, 1, .55); g.translate(0, .118, 0); g.rotateZ(i * Math.PI * 2 / 7 + (x > 0 ? .2 : .55)); put(g, ALLOY, x, y, s * .892, [0, 0, 0], [1, 1, 1], lit) }
    put(new SphereGeometry(.042, near ? 12 : 6, near ? 6 : 4), ALLOY, x, y, s * .892, [0, 0, 0], [1, 1, .5], lit)
  })
  // lamps, grille slot, bumper lines
  both(s => {
    put(new CapsuleGeometry(.036, .19, 3, 10), '#fffaf0', 1.832, .592, s * .622, [Math.PI / 2, -s * .47, 0], [1.15, 1, .8], lit)
    put(new CapsuleGeometry(.030, .20, 3, 10), '#d2303c', -1.822, .703, s * .634, [Math.PI / 2, s * .51, 0], [1.1, 1, .8], lit)
  })
  put(new CapsuleGeometry(.032, .44, 4, 12), DARK, 1.893, .455, 0, [Math.PI / 2, 0, 0], [.9, 1, 1])
  // doors, handles, mirrors, and a bright strip along the waist
  const skin = y => { const lo = .165, sh = .907; const Y = [lo, lo + .035, lo + .16, (lo + sh) / 2 + .06, sh - .07, sh], Z = [.624, .823, .867, .8705, .857, .824]; let i = 0; while (i < 4 && y > Y[i + 1]) i++; return lerp(Z[i], Z[i + 1], clamp((y - Y[i]) / (Y[i + 1] - Y[i]))) + .0035 }
  both(s => {
    const line = [[.55, .885], [.565, .70], [.565, .50], [.55, .34], [.49, .285], [.30, .275], [-.10, .275], [-.44, .275], [-.55, .30], [-.60, .38], [-.615, .55], [-.615, .72], [-.60, .885]].map(([x, y]) => new Vector3(x, y, skin(y) * s))
    put(new TubeGeometry(new CatmullRomCurve3(line), 30, .0048, 3), '#8a7f74')
    put(new CapsuleGeometry(.013, .12, 2, 6), ALLOY, -.45, .765, s * .872, [0, 0, Math.PI / 2], [1, 1, .9], lit)
    put(new SphereGeometry(1, 12, 8), '#fff6e2', .50, .995, s * .945, [0, -s * .15, 0], [.052, .050, .082], lit); put(new CylinderGeometry(.013, .018, .09, 6), DARK, .51, .945, s * .885, [s * .7, 0, 0])
  })
  both(s => put(new CapsuleGeometry(.009, 1.60, 2, 6), ALLOY, -.21, .925, .80 * s, [0, 0, Math.PI / 2], [1, 1, 1], lit))
  // cabin
  const seat = (x, z, w, h) => { const b = new CapsuleGeometry(.075, h, 4, 14); put(b, SEAT, x - .05, .64 + h / 2, z, [0, 0, .20], [1.1, 1, w / .15]); put(new CapsuleGeometry(.05, .09, 4, 12), SEAT, x - .165, .825 + h, z, [Math.PI / 2, 0, .1], [.9, 1.35, 1.35]); put(new BoxGeometry(.46, .13, w), SEAT, x + .20, .52, z); for (const d of [-.05, .05]) put(new CylinderGeometry(.008, .008, .16, 5), ALLOY, x - .15, .755 + h, z + d) }
  seat(-.18, .36, .46, .34); seat(-.18, -.36, .46, .34); put(new CapsuleGeometry(.07, 1.02, 3, 8), SEAT, -.90, .76, 0, [Math.PI / 2, 0, -.15], [1.1, 1, 2.5]); put(new BoxGeometry(.34, .12, 1.16), SEAT, -.70, .56, 0)
  put(new BoxGeometry(.26, .20, 1.44), DARK, .50, .82, 0); put(new TorusGeometry(.155, .014, 4, 20), DARK, .27, .94, .36, [0, Math.PI / 2, -.38])
  // folded roof
  put(new CapsuleGeometry(.085, 1.16, 4, 12), FABRIC, -1.17, 1.0, 0, [Math.PI / 2, 0, 0], [2.1, 1, 1]); put(new CapsuleGeometry(.06, 1.08, 4, 10), FABRIC, -1.10, 1.075, 0, [Math.PI / 2, 0, 0], [2.2, 1, 1])
  // windscreen frame
  const rod = (a, b, r, col) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d), g = new CylinderGeometry(r, r, len, 10), yaw = Math.atan2(-d[2], d[0]), pit = Math.acos(clamp(d[1] / len, -1, 1)); g.rotateZ(-pit); g.rotateY(yaw); put(g, col, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2) }
  const A = [.66, .935, .70], B = [.17, 1.335, .60]
  both(s => rod([A[0], A[1], A[2] * s], [B[0], B[1], B[2] * s], .021, DARK)); rod([B[0], B[1], -B[2]], [B[0], B[1], B[2]], .021, DARK); rod([A[0], A[1], -A[2]], [A[0], A[1], A[2]], .014, DARK)
  put(new BoxGeometry(.015, .045, .17), DARK, .24, 1.265, 0)

  const g = new Group(); g.add(new Mesh(mergeGeometries([body, ...lit]), glossy())); g.add(new Mesh(mergeGeometries(L), new MeshLambertMaterial({ vertexColors: true, emissive: '#0d0a14' })))
  const gl = new BufferGeometry(); gl.setAttribute('position', new BufferAttribute(new Float32Array([A[0], A[1], -A[2], A[0], A[1], A[2], B[0], B[1], B[2], B[0], B[1], -B[2]]), 3)); gl.setIndex([0, 1, 2, 0, 2, 3])
  g.add(new Mesh(gl, new MeshBasicMaterial({ color: '#c9d2ff', transparent: true, opacity: .13, side: DoubleSide, depthWrite: false })))
  const sh = new Mesh(new PlaneGeometry(4.9, 2.7), new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -4, vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 u;void main(){vec2 q=max(abs(u)-vec2(.62,.42),0.)/vec2(.38,.58);gl_FragColor=vec4(.03,.02,.06,.78*smoothstep(1.,.0,length(q)));}` })); sh.rotation.x = -Math.PI / 2; sh.position.y = .012; g.add(sh)
  return g
}

// Paint keeps its own shading in the dark: brighter where it faces the sky, darker under the sills
function glossy() {
  const m = new MeshPhongMaterial({ vertexColors: true, shininess: 90, specular: '#7a6f80', emissive: '#565149' })
  m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance*=vColor.rgb*mix(.55,1.3,smoothstep(-.6,.9,normal.y));') }
  return m
}
