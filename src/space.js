import { Scene, PerspectiveCamera, Mesh, SphereGeometry, PlaneGeometry, ShaderMaterial, AdditiveBlending, BackSide, Points, BufferGeometry, BufferAttribute, Vector3, Quaternion, Matrix4, Group, DoubleSide, RingGeometry, LineLoop, Color } from 'three'
import { rng, NOISE, clamp, lerp, span, ease, easeOut, easeIO } from './util.js'
import { stars, bakedSky } from './sky.js'

const ORBIT = 10, ER = 0.95, SR = 1.75, WLG = [-41.29, 174.78]
const local = (lat, lon) => { const p = (lon + 180) * Math.PI / 180, l = lat * Math.PI / 180; return new Vector3(-Math.cos(p) * Math.cos(l), Math.sin(l), Math.sin(p) * Math.cos(l)) }

export const lapAt = (t, tl) => { const lap = span(t, tl.lap[0], tl.lap[1]); return lerp(easeIO(lap), lap, 0.55) }

export function makeSpace(tex) {
  const scene = new Scene(), cam = new PerspectiveCamera(45, 1, 0.02, 1600)
  const st = stars(3600, 200, 3); scene.add(st)

  const milky = bakedSky(200, `float b=dot(n,normalize(vec3(.35,.8,-.25)));float band=exp(-b*b*9.);float c=fbm3(n*4.+3.);col=vec3(.028,.018,.062)+vec3(.15,.085,.24)*band*c*c*1.7+vec3(.16,.07,.08)*band*smoothstep(.5,.8,fbm3(n*7.))*.45;`); scene.add(milky)

  const sunU = { uT: { value: 0 }, uA: { value: 1 } }
  scene.add(new Mesh(new SphereGeometry(SR, 48, 32), new ShaderMaterial({
    uniforms: sunU,
    vertexShader: `varying vec3 p,n,v;void main(){p=position;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `${NOISE}varying vec3 p,n,v;uniform float uT;void main(){float f=max(dot(n,v),0.);float a=fbm3(p*2.6+vec3(0.,uT*.18,0.));float b=fbm3(p*3.4+a*2.8-uT*.22);
      vec3 c=mix(vec3(1.,.55,.18),vec3(1.,.90,.66),pow(f,.62));c+=vec3(.10,.13,.14)*(b-.45)*1.3;c=mix(c,vec3(1.,.985,.93),smoothstep(.50,.80,b)*.6*f);c+=vec3(1.,.72,.38)*pow(1.-f,3.)*.45;gl_FragColor=vec4(c,1.);}`
  })))
  const glow = new Mesh(new PlaneGeometry(34, 34), new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: sunU,
    vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `${NOISE}varying vec2 u;uniform float uT,uA;void main(){float r=length(u)*17./${SR.toFixed(2)};float a=atan(u.y,u.x);
      vec2 cs=vec2(cos(a),sin(a));float ray=n3(vec3(cs*3.4,uT*.30))*n3(vec3(cs*9.,4.-uT*.22));ray=pow(ray,1.25)*1.7;
      float edge=smoothstep(1.,.2,length(u));float g=.85*exp(-(r-1.)*1.5)+.30/(1.+r*r*.32)+ray*.8*exp(-max(r-1.,0.)*.5);g*=smoothstep(.5,1.02,r)*.72+.28;
      vec3 c=mix(vec3(1.,.35,.12),vec3(1.,.82,.5),exp(-(r-1.)*.55));gl_FragColor=vec4(c*g*edge*uA,1.);}`
  })); scene.add(glow)

  // Orbit: a line of light the Earth burns behind it, like a sparkler
  const ringU = { uP: { value: 0 }, uT: { value: 0 }, uPx: { value: 1 }, uA: { value: 1 } }
  const N = 720, rp = [], ra = [], ri = []
  for (let i = 0; i <= N; i++) { const a = i / N; for (const w of [-0.05, 0.05]) { const th = a * Math.PI * 2; rp.push(Math.sin(th) * (ORBIT + w), 0, Math.cos(th) * (ORBIT + w)); ra.push(a) } if (i < N) { const b = i * 2; ri.push(b, b + 1, b + 2, b + 1, b + 3, b + 2) } }
  const rg = new BufferGeometry(); rg.setAttribute('position', new BufferAttribute(new Float32Array(rp), 3)); rg.setAttribute('a', new BufferAttribute(new Float32Array(ra), 1)); rg.setIndex(ri)
  scene.add(new Mesh(rg, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide, uniforms: ringU,
    vertexShader: `attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying float v;uniform float uP,uA;void main(){float d=uP-v;float on=step(0.,d);float b=on*(.42+1.6*exp(-d*9.))+.10*(1.-on);gl_FragColor=vec4(mix(vec3(1.,.55,.25),vec3(1.,.92,.7),exp(-d*7.)*on)*b*uA,1.);}`
  })))
  const R = rng(11), M = 2400, tp = new Float32Array(M * 3), tr = new Float32Array(M * 4)
  for (let i = 0; i < M; i++) { const u = R(), v = R() * 6.2832, c = R() * 2 - 1, s = Math.sqrt(1 - c * c); tp.set([Math.cos(v) * s, c, Math.sin(v) * s], i * 3); tr.set([u, R(), R(), R()], i * 4) }
  const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(tp, 3)); tg.setAttribute('r', new BufferAttribute(tr, 4))
  const trail = new Points(tg, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: ringU,
    vertexShader: `attribute vec4 r;uniform float uP,uT,uPx;varying float b;varying float q;void main(){float d=uP-r.x;float th=r.x*6.28318;vec3 c=vec3(sin(th),0.,cos(th))*${ORBIT.toFixed(1)};
      float sp=1.-exp(-max(d,0.)*16.);vec3 p=c+position*(.06+sp*.85*r.y);b=step(0.,d)*(exp(-d*13.)*1.3+exp(-d*2.4)*.34*r.z+.05);b*=.35+.65*step(.4,fract(sin(floor(uT*14.)+r.w*91.)*437.5));q=r.w;
      vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(uPx*(70.+150.*r.z)*(.45+exp(-d*10.)*1.3)/-m.z,1.2*uPx,18.*uPx);if(b<.01)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader: `varying float b,q;uniform float uA;void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);float k=smoothstep(1.,0.,d);k=k*k+.7*smoothstep(.16,0.,min(abs(u.x),abs(u.y)))*smoothstep(1.,.0,d)*step(.7,q);
      gl_FragColor=vec4(mix(vec3(1.,.62,.28),vec3(1.,.94,.8),q)*k*b*uA,1.);}`
  })); trail.frustumCulled = false; scene.add(trail)

  // Earth
  const eU = { uDay: { value: tex.day }, uNight: { value: tex.night }, uCl: { value: tex.clouds }, uNZ: { value: tex.nz }, uNL: { value: tex.nzl }, uSun: { value: new Vector3(0, 0, -1) }, uT: { value: 0 }, uNear: { value: 0 }, uCam: { value: new Vector3() } }
  const earth = new Group(); scene.add(earth)
  const vs = `varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`
  const globe = new Mesh(new SphereGeometry(ER, 160, 112), new ShaderMaterial({
    uniforms: eU, vertexShader: vs,
    fragmentShader: `${NOISE}varying vec2 u;varying vec3 n,w;uniform sampler2D uDay,uNight,uCl,uNZ,uNL;uniform vec3 uSun,uCam;uniform float uT,uNear;void main(){
      vec3 N=normalize(n),V=normalize(uCam-w);float s=dot(N,uSun);float day=smoothstep(-.10,.22,s);
      vec3 dc=texture2D(uDay,u).rgb;float li=texture2D(uNight,u).r;
      vec2 q=vec2(u.x*24.-23.,u.y*12.-2.8);
      float ins=smoothstep(0.,.12,q.x)*smoothstep(0.,.08,q.y)*smoothstep(1.,.92,q.y)*smoothstep(1.,.985,q.x);
      if(ins>0.){dc=mix(dc,texture2D(uNZ,q).rgb,ins);li=mix(li,texture2D(uNL,q).r*1.25,ins);}
      float cl=smoothstep(.12,.95,texture2D(uCl,u+vec2(uT*.0012,0.)).r);cl*=1.-ins*.90*uNear;
      float f=max(dot(N,V),0.);
      vec3 moon=vec3(.30,.335,.49);vec3 nd=mix(vec3(dot(dc,vec3(.3,.5,.2))),dc,.72);vec3 nb=nd*moon*(.55+1.25*uNear*pow(f,1.5))*1.35+vec3(.012,.012,.035);
      nb=mix(nb,vec3(.20,.21,.36)*(.35+.4*f),cl*.62);
      nb+=vec3(1.,.70,.34)*li*(1.25+uNear*.9)*(1.-cl*.55);
      vec3 db=mix(dc*1.18,vec3(.97),cl*.86)*(.12+1.05*max(s,0.));
      vec3 c=mix(nb,db,day);c+=vec3(1.,.42,.16)*exp(-pow((s-.02)/.11,2.))*.34*(.4+.6*cl);
      float rim=pow(1.-f,3.2);c+=mix(vec3(.16,.22,.62),vec3(.45,.72,1.),day)*rim*(.35+.75*smoothstep(-.5,.5,s));
      gl_FragColor=vec4(c,1.);}`
  })); earth.add(globe)
  const air = new Mesh(new SphereGeometry(ER * 1.055, 96, 64), new ShaderMaterial({
    side: BackSide, transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: eU, vertexShader: vs,
    fragmentShader: `varying vec3 n,w;uniform vec3 uSun,uCam;void main(){vec3 N=normalize(n),V=normalize(uCam-w);float e=clamp(-dot(N,V)/.33,0.,1.);float s=dot(N,uSun);
      float fw=pow(max(dot(-V,uSun),0.),6.);float k=e*e*(smoothstep(-.55,.5,s)*.9+.10);
      vec3 c=mix(vec3(.25,.42,1.),vec3(1.,.55,.28),smoothstep(.35,-.25,s)*.6+fw*.35);gl_FragColor=vec4(c*k*(.85+fw*.7),1.);}`
  })); earth.add(air)

  // The other planets. Distances are squeezed so the trip past them takes seconds; the angles put each one just beside the camera's path.
  const A0 = -.5, fam = []
  for (const [r, off, size, a, b, kind, laps] of [[96, -.055, 1.5, '#3f6be0', '#8fb4ff', 0, 0], [72, .075, 1.35, '#7fd0d8', '#c9f2f0', 0, 0], [48, -.115, 2.0, '#c9a56a', '#f3dcae', 1, 0], [30, .150, 2.35, '#b9784e', '#f2ddc0', 2, 0], [14.5, -.27, .55, '#a8472c', '#e58a58', 3, .53], [6.8, .30, .62, '#d9b27a', '#fff0cf', 0, 1.63], [4.1, -.5, .34, '#8d8494', '#d2cad6', 3, 4.15]]) {
    const u = { uA: { value: 0 }, a: { value: new Color(a) }, b: { value: new Color(b) }, uSun: { value: new Vector3() }, uCam: { value: new Vector3() } }
    const m = new Mesh(new SphereGeometry(size, 40, 26), new ShaderMaterial({ transparent: true, uniforms: u, vertexShader: `varying vec3 n,w,o;void main(){o=normalize(position);n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `${NOISE}varying vec3 n,w,o;uniform vec3 a,b,uSun,uCam;uniform float uA;void main(){vec3 N=normalize(n),V=normalize(uCam-w);float s=dot(N,uSun),f=max(dot(N,V),0.);${kind === 2 || kind === 1 ? `float wv=n3(o*4.)*.10;float k=.5+.5*sin((o.y+wv)*${kind === 2 ? '23.' : '15.'})*.8+(n2(vec2(atan(o.z,o.x)*5.,o.y*26.))-.5)*.5;` : kind === 3 ? 'float k=fbm3(o*4.5+3.);' : 'float k=.35+.5*n3(o*vec3(2.,7.,2.));'}
        vec3 c=mix(a,b,clamp(k,0.,1.));${kind === 2 ? 'vec2 sp=vec2((atan(o.z,o.x)-.9)*1.1,(o.y+.34)*3.2);c=mix(c,vec3(.78,.30,.18),smoothstep(.36,.18,length(sp)));' : ''}c*=smoothstep(-.12,.75,s)*1.15+.46;c+=mix(a,b,.6)*pow(1.-f,3.)*(.30+.9*smoothstep(-.3,.6,s));gl_FragColor=vec4(c,uA);}` }))
    const g = new Group(); g.add(m); scene.add(g); m.rotation.z = kind === 1 ? .46 : .12
    if (kind === 1) { const rg = new RingGeometry(size * 1.28, size * 2.25, 96, 1), ring = new Mesh(rg, new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: u, vertexShader: `varying float r;void main(){r=length(position.xy)/${size.toFixed(2)};gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `${NOISE}varying float r;uniform float uA;void main(){float k=(.45+.55*n2(vec2(r*34.,1.)))*(.7+.3*n2(vec2(r*90.,4.)));k*=smoothstep(1.28,1.36,r)*smoothstep(2.25,2.17,r);k*=1.-.85*smoothstep(.035,.0,abs(r-1.95));gl_FragColor=vec4(mix(vec3(.80,.62,.44),vec3(1.,.93,.80),k)*1.1,k*.95*uA);}` })); ring.rotation.x = Math.PI / 2 - .30; ring.rotation.y = .40; g.add(ring) }
    const pts = []; for (let i = 0; i < 200; i++) { const q = i / 200 * Math.PI * 2; pts.push(Math.sin(q) * r, 0, Math.cos(q) * r) }
    const lg = new BufferGeometry(); lg.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3)); const lu = { uA: { value: 0 } }
    scene.add(new LineLoop(lg, new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: lu, vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `uniform float uA;void main(){gl_FragColor=vec4(vec3(.62,.52,.86)*uA,1.);}` })))
    fam.push({ g, u, lu, r, a: A0 + off, laps, size, out: r > 20 })
  }

  // Orientation that puts Wellington under the camera with north up
  const nDir = new Vector3(0, 0.30, 1).normalize()
  const qEnd = new Quaternion(); {
    const l = local(...WLG), ln = new Vector3(0, 1, 0).addScaledVector(l, -l.y).normalize(), lx = new Vector3().crossVectors(ln, l)
    const wn = new Vector3(0, 1, 0).addScaledVector(nDir, -nDir.y).normalize(), wx = new Vector3().crossVectors(wn, nDir)
    const A = new Matrix4().makeBasis(lx, ln, l), B = new Matrix4().makeBasis(wx, wn, nDir)
    qEnd.setFromRotationMatrix(B.multiply(A.transpose()))
  }
  const Y = new Vector3(0, 1, 0), spin = new Quaternion(), epos = new Vector3(), tgt = new Vector3(), d1 = new Vector3(), d2 = new Vector3(), eEnd = new Vector3(0, 0, ORBIT)

  function update(t, tl, aspect, px, size) {
    cam.aspect = aspect
    const p = lapAt(t, tl)
    const dive = span(t, tl.dive[0], tl.dive[1]), dv = ease(dive)
    const th = p * Math.PI * 2; epos.set(Math.sin(th) * ORBIT, 0, Math.cos(th) * ORBIT); earth.position.copy(epos)
    eU.uSun.value.copy(epos).negate().normalize(); eU.uT.value = t
    const sp = 1 - easeOut(span(t, tl.lap[0], tl.dive[0] + (tl.dive[1] - tl.dive[0]) * 0.72))
    spin.setFromAxisAngle(Y, -sp * Math.PI * 2 * 4); earth.quaternion.copy(qEnd).multiply(spin)
    eU.uNear.value = ease(span(dive, 0.35, 0.85))

    const hf = Math.atan(Math.tan(cam.fov * Math.PI / 360) * aspect)
    const fit = Math.max((ORBIT + 2.5) / Math.tan(hf), 27)
    const open = easeOut(span(t, 0, tl.lap[0] + 1.5))
    // before the year begins the camera falls in from beyond Neptune to right beside the sun
    const f = t < 0 ? Math.pow(clamp(t / tl.solar), 1.6) : 0
    const dist = Math.exp(lerp(Math.log(9), Math.log(fit), open) + f * 4.35)
    const el = lerp(0.10, 0.80, ease(span(t, 0, tl.lap[0] + 2.2))) + f * .10, az = lerp(-0.5, 0.0, ease(span(t, 0, tl.dive[0] + 0.4)))
    d1.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
    if (dive <= 0) { cam.position.copy(d1).multiplyScalar(dist); tgt.set(0, 0, 0) } else {
      const near = ER * 1.075
      const swing = ease(span(dive, 0, 0.8)); d2.copy(d1).lerp(nDir, swing).normalize()
      // travel in log distance so the zoom keeps the same pace the whole way down
      const fromE = Math.exp(lerp(Math.log(fit - ORBIT * 0.55), Math.log(near), dv < 1 ? Math.pow(dive, 1.15) * 0.35 + dv * 0.65 : 1))
      tgt.set(0, 0, 0).lerp(eEnd, ease(span(dive, 0, 0.42)))
      const alt = Math.max(fromE - ER, 0.06)
      cam.position.copy(tgt).addScaledVector(d2, ER * swing + alt)
      if (dive > 0.42) tgt.copy(eEnd)
    }
    cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.near = dive > 0.5 ? 0.004 : 0.05; cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    eU.uCam.value.copy(cam.position)
    const gone = 1 - ease(span(dive, .05, .35))
    for (const q of fam) {
      const a = q.out ? 1 - ease(span(t, -.25, .7)) : gone, th2 = q.a + p * Math.PI * 2 * q.laps; q.g.visible = a > .003; if (!q.g.visible) { q.lu.uA.value = 0; continue }
      q.g.position.set(Math.sin(th2) * q.r, 0, Math.cos(th2) * q.r); q.g.rotation.y = t * .25; q.u.uA.value = a * span(cam.position.distanceTo(q.g.position), q.size * 1.2, q.size * 2.2); q.u.uSun.value.copy(q.g.position).negate().normalize(); q.u.uCam.value.copy(cam.position); q.lu.uA.value = a * (q.out ? .5 : .5 - .28 * span(t, 0, 1))
    }
    glow.quaternion.copy(cam.quaternion); sunU.uT.value = t
    ringU.uP.value = p; ringU.uT.value = t; ringU.uPx.value = size / 844 * px; ringU.uA.value = (t < 0 ? .8 : 1) * span(t, tl.solar, tl.solar + 1) * (1 - ease(span(dive, 0.15, 0.6)))
    st.material.uniforms.uT.value = t; st.material.uniforms.uPx.value = px
  }
  return { scene, cam, update, bake: r => milky.userData.bake(r) }
}
