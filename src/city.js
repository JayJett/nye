import { Scene, PerspectiveCamera, Mesh, PlaneGeometry, CylinderGeometry, ShaderMaterial, AdditiveBlending, Points, BufferGeometry, BufferAttribute, Vector3, Group, MeshBasicMaterial, DoubleSide, Color } from 'three'
import { rng, NOISE, FINE, clamp, lerp, span, ease, breathe } from './util.js'
import { stars, skyDome, fireworks } from './sky.js'

// The map covers 174.60–174.95°E, 41.40–41.18°S. The scene is centred on the suburb, not on any house.
const B = [174.60, -41.40, 174.95, -41.18], C = [-41.3045, 174.7625], KX = 83.64, KY = 111.2, EX = 1.55
const X = lon => (lon - C[1]) * KX, Z = lat => -(lat - C[0]) * KY
const HAZE = '#231643'

export async function makeCity(tex) {
  const scene = new Scene(), cam = new PerspectiveCamera(45, 1, 0.02, 90)
  const dome = skyDome(80, '#0a0716', '#150e30', '#2d1b55'); scene.add(dome)
  const st = stars(900, 78, 9, true); scene.add(st)

  const img = tex.wlg.image, w = img.width, h = img.height
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(img, 0, 0); const px = cx.getImageData(0, 0, w, h).data
  const samp = (x, z, c) => {
    const u = clamp((x / KX + C[1] - B[0]) / (B[2] - B[0]), 0, 0.9999) * (w - 1), v = clamp((B[3] - (C[0] - z / KY)) / (B[3] - B[1]), 0, 0.9999) * (h - 1)
    const i = u | 0, j = v | 0, f = u - i, g = v - j, k = (a, b) => px[(b * w + a) * 4 + c]
    return (k(i, j) * (1 - f) + k(i + 1, j) * f) * (1 - g) + (k(i, j + 1) * (1 - f) + k(i + 1, j + 1) * f) * g
  }
  const height = (x, z) => samp(x, z, 0) / 255 * 0.6 * EX, coast = (x, z) => (samp(x, z, 1) - 128) / 12 * 0.0572, urban = (x, z) => samp(x, z, 2) / 255

  const x0 = X(B[0]), x1 = X(B[2]), z0 = Z(B[3]), z1 = Z(B[1])
  const NX = 256, NZ = 214, pos = new Float32Array((NX + 1) * (NZ + 1) * 3), uv = new Float32Array((NX + 1) * (NZ + 1) * 2), idx = []
  for (let j = 0, i = 0; j <= NZ; j++, await breathe()) for (let k = 0; k <= NX; k++, i++) {
    const x = lerp(x0, x1, k / NX), z = lerp(z0, z1, j / NZ); pos.set([x, height(x, z), z], i * 3); uv.set([k / NX, 1 - j / NZ], i * 2)
    if (k < NX && j < NZ) idx.push(i, i + NX + 1, i + 1, i + 1, i + NX + 1, i + NX + 2)
  }
  const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(pos, 3)); tg.setAttribute('uv', new BufferAttribute(uv, 2)); tg.setIndex(idx); tg.computeVertexNormals(); await breathe()
  const U = { uMap: { value: tex.wlg }, uT: { value: 0 }, uHaze: { value: new Color(HAZE) }, uCam: { value: new Vector3() } }
  const vs = `varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
  scene.add(new Mesh(tg, new ShaderMaterial({
    uniforms: U, vertexShader: vs,
    fragmentShader: `${NOISE}${FINE}varying vec2 u;varying vec3 n,w;uniform sampler2D uMap;uniform vec3 uHaze,uCam;void main(){vec3 m=texture2D(uMap,u).rgb;if(m.g<.502)discard;
      vec3 N=normalize(n);float l=max(dot(N,normalize(vec3(-.55,.62,-.45))),0.);float g=fbm2s(w.xz*6.);
      vec3 c=mix(vec3(.030,.024,.070),vec3(.150,.140,.270),pow(l,1.5))*(.72+.5*g);
      float U=m.b;c+=vec3(1.,.50,.22)*U*(.10+.34*g*g+.30*U*U*g);
      float D=length(uCam-w);c=mix(c,uHaze,1.-exp(-D*.030));gl_FragColor=vec4(c,1.);}`
  })))
  const wg = new PlaneGeometry(80, 80, 1, 1); wg.rotateX(-Math.PI / 2)
  const water = new Mesh(wg, new ShaderMaterial({
    uniforms: U, vertexShader: vs,
    fragmentShader: `${NOISE}${FINE}varying vec3 w;uniform sampler2D uMap;uniform vec3 uHaze,uCam;uniform float uT;void main(){
      vec2 q=vec2((w.x/${KX.toFixed(2)}+${(C[1] - B[0]).toFixed(4)})/${(B[2] - B[0]).toFixed(4)},1.-(${(B[3] - C[0]).toFixed(4)}+w.z/${KY.toFixed(1)})/${(B[3] - B[1]).toFixed(4)});
      vec3 V=normalize(uCam-w);float D=length(uCam-w);
      float rip=n2s(w.xz*26.+vec2(uT*.7,0.))*.6+n2s(w.xz*61.-uT)*.4;vec2 k=normalize(-V.xz+1e-4);
      float gl=0.;for(int i=1;i<7;i++){float s=float(i);gl+=texture2D(uMap,q+k*vec2(1.,-1.2)*.0042*s+vec2(rip-.5)*.004*s).b*(1.-s*.13);}
      float inb=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
      vec3 c=vec3(.026,.046,.150)+vec3(.05,.08,.20)*rip*.42;c+=vec3(1.,.55,.26)*gl*inb*(.08+.34*rip);
      vec3 H=normalize(V+normalize(vec3(-.25,.55,-.8)));c+=vec3(.55,.6,.95)*pow(max(H.y,0.),90.)*(.12+.8*pow(rip,4.));
      c=mix(c,uHaze*.92,1.-exp(-D*.030));gl_FragColor=vec4(c,1.);}`
  })); water.position.y = 0.0; scene.add(water)

  // Street and house lights, laid out in crooked rows where people actually live
  const R = rng(21), P = [], S = [], K = [], ref = []
  const cols = [[1, .72, .38], [1, .80, .52], [1, .62, .26], [.95, .93, 1], [.75, .86, 1], [1, .45, .55]]
  const put = (x, y, z, s, c) => { P.push(x, y, z); S.push(s, R()); K.push(...c) }
  for (let row = -190; row < 190; row++, await breathe()) for (let c = -330; c < 330; c++) {
    const a = 0.62, gx = c * 0.036 + (R() - .5) * .034, gz = row * 0.062 + Math.sin(c * .09 + row * 1.7) * .020 + (R() - .5) * (row % 3 ? .030 : .006)
    const wx = Math.sin(gz * .9 + 1) * .30 + Math.sin(gx * .55) * .25, wz = Math.sin(gx * 1.1) * .22 + Math.sin(gz * .7 + 2) * .3
    const x = (gx + wx) * Math.cos(a) - (gz + wz) * Math.sin(a) + 2.2, z = (gx + wx) * Math.sin(a) + (gz + wz) * Math.cos(a) - 1.2
    if (x < x0 || x > x1 || z < z0 || z > z1) continue
    const u = urban(x, z), k = coast(x, z); if (k < 0.02 || R() > Math.pow(u, 1.15) * 1.05) continue
    const pick = R(), col = cols[pick < .42 ? 0 : pick < .66 ? 1 : pick < .8 ? 2 : pick < .91 ? 3 : pick < .975 ? 4 : 5]
    put(x, height(x, z) + 0.008, z, (row % 9 === 0 ? 1.15 : .55) + R() * R() * R() * 2.0 + u * .35, col)
  }
  // Waterfront and motorway
  const step = 0.055
  for (let z = z0; z < z1; z += step, await breathe()) for (let x = x0; x < x1; x += step) {
    const k = coast(x, z); if (k < 0.015 || k > 0.085) continue
    if (urban(x, z) > .06 && R() < .85) put(x, height(x, z) + 0.01, z, 1.5, cols[R() < .75 ? 0 : 3])
  }
  const hw = [[-41.277, 174.782], [-41.262, 174.789], [-41.247, 174.812], [-41.236, 174.835], [-41.2275, 174.858], [-41.224, 174.872]]
  for (let i = 0; i < hw.length - 1; i++) for (let q = 0; q < 1; q += .035) { const x = X(lerp(hw[i][1], hw[i + 1][1], q)), z = Z(lerp(hw[i][0], hw[i + 1][0], q)); put(x - .06, height(x, z) + .02, z - .05, 1.35, cols[2]) }
  const lg = new BufferGeometry()
  lg.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); lg.setAttribute('s', new BufferAttribute(new Float32Array(S), 2)); lg.setAttribute('c', new BufferAttribute(new Float32Array(K), 3))
  const lU = { uT: { value: 0 }, uPx: { value: 1 }, uGrow: { value: 0 } }
  const lights = new Points(lg, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: lU,
    vertexShader: `attribute vec2 s;attribute vec3 c;uniform float uT,uPx,uGrow;varying vec3 k;varying float b;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float d=-m.z;
      float sz=uPx*s.x*(38./(d+1.6))*(1.+uGrow*2.);b=clamp(sz/(2.2*uPx),.55,1.)*1.25;gl_PointSize=clamp(sz,2.9*uPx,30.*uPx);k=c*(.82+.18*sin(uT*2.5+s.y*50.))*exp(-d*.018)*(1.-uGrow*.35);}`,
    fragmentShader: `varying vec3 k;varying float b;void main(){float d=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,0.,d);gl_FragColor=vec4((k*g*g*.85+vec3(1.,.96,.9)*k*smoothstep(.42,.05,d)*1.1)*b,1.);}`
  })); lights.frustumCulled = false; scene.add(lights)

  // The Brooklyn wind turbine, on its ridge
  const tx = X(174.7452), tz = Z(-41.3107), ty = height(tx, tz)
  const turb = new Group(), white = new MeshBasicMaterial({ color: '#a9a6cc' }); turb.position.set(tx, ty, tz)
  const mast = new Mesh(new CylinderGeometry(.006, .011, .22, 8), white); mast.position.y = .11; turb.add(mast)
  const rotor = new Group(); rotor.position.set(0, .22, 0)
  for (let i = 0; i < 3; i++) { const b = new Mesh(new CylinderGeometry(.0016, .0062, .13, 5), white); b.position.y = .065; const g = new Group(); g.add(b); g.rotation.z = i * 2.0944; rotor.add(g) }
  const face = new Group(); face.position.copy(rotor.position); rotor.position.set(0, 0, .012); face.add(rotor); face.rotation.y = 1.15; turb.add(face); scene.add(turb)

  // Where the party is
  const by = height(0, 0)
  const beam = new Mesh(new PlaneGeometry(.5, 3.2), new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { uT: U.uT, uA: { value: 1 } },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 u;uniform float uT,uA;void main(){float x=abs(u.x-.5)*2.;float k=exp(-x*x*30.)*.22+exp(-x*x*900.)*.85;k*=pow(1.-u.y,2.2)*smoothstep(0.,.02,u.y)*(.85+.15*sin(uT*3.-u.y*18.));gl_FragColor=vec4(mix(vec3(1.,.62,.26),vec3(1.,.95,.82),exp(-x*x*300.))*k*uA,1.);}`
  })); beam.position.set(0, by + 1.6, 0); scene.add(beam)
  const pg = new PlaneGeometry(3.2, 3.2); pg.rotateX(-Math.PI / 2)
  const pulse = new Mesh(pg, new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms: beam.material.uniforms, vertexShader: beam.material.vertexShader,
    fragmentShader: `varying vec2 u;uniform float uT,uA;void main(){float r=length(u-.5)*2.;float k=0.;for(int i=0;i<2;i++){float q=fract(uT*.55+float(i)*.5);k+=smoothstep(.022,.0,abs(r-q))*(1.-q)*.7;}k+=exp(-r*r*60.)*.55;gl_FragColor=vec4(vec3(1.,.78,.42)*k*uA,1.);}`
  })); pulse.position.set(0, by + .06, 0); scene.add(pulse)

  const fw = fireworks([
    { at: [X(174.787), .75, Z(-41.284)], t: 7.0, every: 3.1, col: [1, .78, .36] }, { at: [X(174.792), .95, Z(-41.279)], t: 7.7, every: 3.4, col: [.55, .86, 1] },
    { at: [X(174.783), .62, Z(-41.288)], t: 8.3, every: 2.9, col: [1, .42, .36] }, { at: [X(174.797), .8, Z(-41.284)], t: 8.8, every: 3.3, col: [.78, .5, 1] }, { at: [X(174.789), 1.0, Z(-41.281)], t: 9.5, every: 3.0, col: [1, .86, .55] }
  ], .42, 5, 120); scene.add(fw)

  const tgt = new Vector3()
  function update(t, tl, aspect, pxr, size) {
    cam.aspect = aspect
    const q = span(t, tl.city[0], tl.city[1] + .35), e = lerp(Math.pow(q, 1.25), ease(q), .6)
    const hz = Math.exp(lerp(Math.log(3.4), Math.log(.95), Math.pow(e, 1.3))), alt = Math.exp(lerp(Math.log(33), Math.log(.21), e))
    const az = lerp(-0.12, 1.86, ease(span(q, .16, 1)))   // starts north-up like a map, banks round to face the ridge
    cam.position.set(Math.sin(az) * hz, by + alt, Math.cos(az) * hz)
    const south = 1 - ease(span(q, 0, .5))
    tgt.set(lerp(0, 2.2, south), by + .07 + .10 * ease(span(q, .5, 1)), lerp(0, -2.2, south))
    cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    U.uCam.value.copy(cam.position); U.uT.value = t; lU.uT.value = t; lU.uPx.value = pxr * size / 844
    lU.uGrow.value = ease(span(t, tl.city[1] - .35, tl.city[1] + .4))
    st.material.uniforms.uT.value = t; st.material.uniforms.uPx.value = pxr
    fw.material.uniforms.uT.value = t; fw.material.uniforms.uPx.value = pxr
    beam.rotation.y = Math.atan2(cam.position.x, cam.position.z); beam.material.uniforms.uA.value = span(q, .12, .35) * (1 - span(q, .84, .97)); beam.scale.x = lerp(3.4, .16, e)
    pulse.scale.setScalar(Math.exp(lerp(Math.log(1.5), Math.log(.085), e)))
    rotor.rotation.z = -t * 1.9
  }
  return { scene, cam, update, bake: r => dome.userData.bake(r) }
}
