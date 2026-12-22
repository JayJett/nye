import { Group, Mesh, BufferGeometry, BufferAttribute, SphereGeometry, CylinderGeometry, BoxGeometry, TorusGeometry, CircleGeometry, CapsuleGeometry, PlaneGeometry, MeshPhongMaterial, MeshLambertMaterial, MeshBasicMaterial, ShaderMaterial, DoubleSide, Color } from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { clamp, lerp } from './util.js'

// A small cream convertible with its roof down. Nose along +x, wheels on y = 0, driver on the right.
const PAINT = '#fbf5e8', TAN = '#a8693f', DARK = '#1b1728', FABRIC = '#2b2440', ALLOY = '#cfcbdd', TYRE = '#15121f'
//        x     half width  sill   shoulder  crown
const ST = [[1.915, .30, .42, .54, .58], [1.89, .52, .30, .62, .665], [1.80, .70, .23, .69, .745], [1.62, .795, .185, .755, .82], [1.36, .84, .17, .81, .885], [1.00, .858, .165, .86, .935], [.66, .865, .165, .895, .965], [.60, .865, .165, .90, .965],
  [.595, .865, .165, .90, 0], [.2, .867, .165, .905, 0], [-.3, .867, .165, .91, 0], [-.8, .866, .165, .92, 0], [-1.03, .864, .165, .925, 0],
  [-1.035, .864, .165, .925, .965], [-1.35, .85, .175, .92, .955], [-1.62, .81, .20, .885, .915], [-1.79, .72, .26, .815, .84], [-1.88, .56, .35, .72, .745], [-1.91, .34, .45, .62, .64]]

export function makeCar() {
  const L = [], lit = [], c = new Color()
  const tint = (g, col) => { c.set(col); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); g.deleteAttribute('uv'); if (!g.index) { const ix = []; for (let i = 0; i < n; i++) ix.push(i); g.setIndex(ix) } return g }
  const put = (g, col, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1], to) => { g.scale(...s); g.rotateX(r[0]); g.rotateY(r[1]); g.rotateZ(r[2]); g.translate(x, y, z); (to || L).push(tint(g, col)) }
  const both = f => { f(1); f(-1) }

  // body: cross-sections joined nose to tail, with the cabin scooped out of the middle
  const section = ([, w, lo, sh, top]) => top
    ? [[.72 * w, lo], [.95 * w, lo + .035], [w, lo + .16], [1.004 * w, (lo + sh) / 2 + .06], [.988 * w, sh - .07], [.945 * w, sh - .012], [.86 * w, lerp(sh, top, .42)], [.62 * w, lerp(sh, top, .78)], [.32 * w, lerp(sh, top, .96)], [0, top]].map(p => [...p, 0])
    : [[.72 * w, lo], [.95 * w, lo + .035], [w, lo + .16], [1.004 * w, (lo + sh) / 2 + .06], [.988 * w, sh - .07], [.95 * w, sh], [.90 * w, sh + .006], [.865 * w, sh - .03], [.84 * w, .46], [0, .42]].map((p, i) => [...p, i > 6 ? 1 : 0])
  const P = [], C = [], I = [], K = [], In = [], full = ST.map(s => { const h = section(s); return [...h.map(([z, y, k]) => [z, y, k]), ...h.slice(0, -1).reverse().map(([z, y, k]) => [-z, y, k])] }), M = full[0].length, paint = new Color(PAINT), tan = new Color(TAN)
  full.forEach((sec, i) => sec.forEach(([z, y, k]) => { P.push(ST[i][0], y, z); K.push(k); const q = k ? tan : paint; C.push(q.r, q.g, q.b) }))
  for (let i = 0; i < ST.length - 1; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; (K[a] && K[a + 1] && K[b] && K[b + 1] ? In : I).push(a, a + 1, b, a + 1, b + 1, b) }
  for (const [i, f] of [[0, 1], [ST.length - 1, -1]]) { const o = P.length / 3; P.push(ST[i][0] + .012 * f, .56, 0); C.push(paint.r, paint.g, paint.b); for (let j = 0; j < M - 1; j++) f > 0 ? I.push(o, i * M + j + 1, i * M + j) : I.push(o, i * M + j, i * M + j + 1) }
  const body = new BufferGeometry(); body.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); body.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); body.setIndex(I.concat(In)); body.computeVertexNormals(); const cabin = body.clone(); cabin.setIndex(In); L.push(cabin); body.setIndex(I)

  // wheels
  for (const x of [1.22, -1.24]) both(s => {
    const well = new CircleGeometry(.375, 20); put(well, DARK, x, .325, s * .8705, [0, s > 0 ? 0 : Math.PI, 0])
    put(new CylinderGeometry(.312, .312, .20, 20), TYRE, x, .312, s * .80, [Math.PI / 2, 0, 0]); put(new TorusGeometry(.225, .016, 4, 20), ALLOY, x, .312, s * .905)
    for (let i = 0; i < 5; i++) { const g = new BoxGeometry(.055, .20, .02); g.translate(0, .115, 0); g.rotateZ(i * Math.PI * .4 + .3); put(g, ALLOY, x, .312, s * .905) } put(new CylinderGeometry(.045, .045, .03, 7), ALLOY, x, .312, s * .908, [Math.PI / 2, 0, 0])
  })
  // lamps, grille slot, bumper lines
  both(s => { put(new SphereGeometry(1, 10, 7), '#fbf6ff', 1.80, .625, s * .565, [0, -s * .55, 0], [.085, .066, .135], lit); put(new SphereGeometry(1, 8, 6), '#c22b36', -1.80, .70, s * .56, [0, s * .5, 0], [.05, .06, .15]) })
  put(new CapsuleGeometry(.045, .62, 2, 7), DARK, 1.875, .43, 0, [Math.PI / 2, 0, 0], [1, 1, 1]); put(new BoxGeometry(3.2, .05, 1.60), DARK, 0, .165, 0)
  // doors, handles, mirrors
  both(s => { put(new BoxGeometry(.010, .60, .006), '#8c7c6c', .56, .57, s * .868); put(new BoxGeometry(.010, .60, .006), '#8c7c6c', -.60, .58, s * .869); put(new BoxGeometry(1.16, .010, .006), '#8c7c6c', -.02, .27, s * .864); put(new CapsuleGeometry(.014, .10, 1, 5), ALLOY, -.44, .755, s * .875, [0, 0, Math.PI / 2]); put(new SphereGeometry(1, 10, 7), '#fff6e2', .47, 1.0, s * .955, [0, 0, 0], [.065, .062, .095], lit); put(new BoxGeometry(.03, .03, .10), DARK, .48, .955, s * .88) })
  put(new BoxGeometry(1.60, .014, .020), ALLOY, -.21, .922, .80); put(new BoxGeometry(1.60, .014, .020), ALLOY, -.21, .922, -.80)
  // cabin
  const seat = (x, z, w, h) => { const b = new CapsuleGeometry(.075, h, 3, 8); put(b, TAN, x - .05, .60 + h / 2, z, [0, 0, .20], [1.1, 1, w / .15]); put(new CapsuleGeometry(.05, .09, 2, 7), TAN, x - .17, .80 + h, z, [Math.PI / 2, 0, .1], [.9, 1.35, 1.35]); put(new BoxGeometry(.46, .13, w), TAN, x + .20, .52, z) }
  seat(-.18, .36, .46, .34); seat(-.18, -.36, .46, .34); put(new CapsuleGeometry(.07, 1.02, 3, 8), TAN, -.90, .76, 0, [Math.PI / 2, 0, -.15], [1.1, 1, 2.5]); put(new BoxGeometry(.34, .12, 1.16), TAN, -.70, .56, 0)
  put(new BoxGeometry(.26, .20, 1.44), DARK, .50, .82, 0); put(new TorusGeometry(.155, .014, 4, 16), DARK, .27, .93, .36, [0, Math.PI / 2, -.38])
  // folded roof
  put(new CapsuleGeometry(.085, 1.16, 3, 9), FABRIC, -1.17, 1.0, 0, [Math.PI / 2, 0, 0], [2.1, 1, 1]); put(new CapsuleGeometry(.06, 1.08, 3, 8), FABRIC, -1.10, 1.075, 0, [Math.PI / 2, 0, 0], [2.2, 1, 1])
  // windscreen frame
  const rod = (a, b, r, col) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...d), g = new CylinderGeometry(r, r, len, 5), yaw = Math.atan2(-d[2], d[0]), pit = Math.acos(clamp(d[1] / len, -1, 1)); g.rotateZ(-pit); g.rotateY(yaw); put(g, col, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2) }
  const A = [.66, .935, .70], B = [.17, 1.335, .60]
  both(s => rod([A[0], A[1], A[2] * s], [B[0], B[1], B[2] * s], .021, DARK)); rod([B[0], B[1], -B[2]], [B[0], B[1], B[2]], .021, DARK); rod([A[0], A[1], -A[2]], [A[0], A[1], A[2]], .014, DARK)
  put(new BoxGeometry(.015, .045, .17), DARK, .24, 1.265, 0)

  const g = new Group(); g.add(new Mesh(mergeGeometries([body, ...lit]), new MeshPhongMaterial({ vertexColors: true, shininess: 80, specular: '#6a5f70', emissive: '#4b473f' }))); g.add(new Mesh(mergeGeometries(L), new MeshLambertMaterial({ vertexColors: true, emissive: '#0d0a14' })))
  const gl = new BufferGeometry(); gl.setAttribute('position', new BufferAttribute(new Float32Array([A[0], A[1], -A[2], A[0], A[1], A[2], B[0], B[1], B[2], B[0], B[1], -B[2]]), 3)); gl.setIndex([0, 1, 2, 0, 2, 3])
  g.add(new Mesh(gl, new MeshBasicMaterial({ color: '#c9d2ff', transparent: true, opacity: .13, side: DoubleSide, depthWrite: false })))
  const sh = new Mesh(new PlaneGeometry(4.9, 2.7), new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8, vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 u;void main(){vec2 q=max(abs(u)-vec2(.62,.42),0.)/vec2(.38,.58);gl_FragColor=vec4(.03,.02,.06,.78*smoothstep(1.,.0,length(q)));}` })); sh.rotation.x = -Math.PI / 2; sh.position.y = .012; g.add(sh)
  return g
}
