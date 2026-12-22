import { Scene, PerspectiveCamera, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, AdditiveBlending, Points, BufferGeometry, BufferAttribute, Vector3, WebGLRenderTarget, LinearFilter, LinearMipmapLinearFilter, DoubleSide } from 'three'
import { rng, NOISE, clamp, lerp, span, ease } from './util.js'
import { stars, bakedSky } from './sky.js'

// The Milky Way from outside, then in to our own star. One unit is the radius of the disc.
const PITCH = .235, HOME_R = .52, HOME_A = 1.02
export const HOME = new Vector3(Math.cos(HOME_A) * HOME_R, 0, Math.sin(HOME_A) * HOME_R)
const SHAPE = `float armAt(float r,float a){float L=log(max(r,.03)/.12)/${Math.tan(PITCH).toFixed(4)};float A=.5+.5*cos(2.*(a-L));float B=.5+.5*cos(4.*(a-L)+1.9);return pow(A,3.2)+.42*pow(B,6.);}`

export function makeGalaxy() {
  const scene = new Scene(), cam = new PerspectiveCamera(42, 1, .0005, 60), R = rng(77)
  const sky = bakedSky(50, `float c=fbm3(n*2.2+7.);col=vec3(.020,.012,.046)+vec3(.050,.022,.085)*c*c*1.5+vec3(.05,.02,.03)*smoothstep(.55,.85,fbm3(n*3.4+2.));`, {}, 768); scene.add(sky)
  const st = stars(1500, 50, 21); scene.add(st)

  // the disc, painted once
  const tex = { value: null }, uA = { value: 1 }, uT = { value: 0 }, uPx = { value: 1 }, uD = { value: 1 }
  const paint = `${NOISE}${SHAPE}varying vec2 u;float rid(float x){return 1.-abs(2.*x-1.);}
    void main(){vec2 p=u*2.-1.;vec2 q=p+(vec2(fbm2(p*3.1+1.7),fbm2(p*3.1+9.2))-.5)*.13;q+=(vec2(fbm2(p*11.+4.),fbm2(p*11.+6.6))-.5)*.034;
      float r=length(q),a=atan(q.y,q.x),r0=length(p);float edge=1.-smoothstep(.66,.99,r0+(fbm2(p*5.)-.5)*.3);
      float arm=armAt(r,a),f1=fbm2(q*13.),f2=fbm2(q*31.+3.),f3=fbm2(q*70.+8.);
      float disc=exp(-r*3.1)*edge,in0=smoothstep(.07,.26,r);
      float light=disc*(.34+arm*in0*(1.0+1.5*(f1-.4)+1.1*(f2-.45)));
      vec3 c=mix(vec3(1.,.80,.56),vec3(.60,.66,1.),smoothstep(.06,.44,r))*light*1.85;
      c+=vec3(.42,.58,1.)*pow(max(arm,0.),1.6)*in0*disc*smoothstep(.42,.75,f2)*2.0;
      c+=vec3(1.,.30,.52)*pow(arm,2.)*in0*edge*exp(-r*2.)*smoothstep(.64,.80,fbm2(q*22.+5.))*1.9;
      // dust sits on the inner edge of each arm, and as threads all through the disc
      float L2=armAt(r*1.10,a);float dust=smoothstep(.30,1.15,L2)*(1.-smoothstep(.75,1.4,arm)*.45)*in0;
      float th=pow(rid(fbm2(q*9.+2.)),5.)*.75+pow(rid(fbm2(q*21.+11.)),6.)*.55;
      float k=clamp(dust*(.42+.75*f1)+th*smoothstep(.05,.2,r)*(1.-smoothstep(.5,.95,r))*.85,0.,.93);c*=mix(vec3(1.),vec3(.16,.09,.10),k);
      // bar and bulge
      float ba=.75;vec2 b=vec2(p.x*cos(ba)+p.y*sin(ba),-p.x*sin(ba)+p.y*cos(ba));float bar=exp(-pow(abs(b.x)/.17,2.4)-pow(abs(b.y)/.052,1.7));
      c+=vec3(1.,.77,.50)*bar*.55*(.72+.5*f1);c+=vec3(1.,.86,.66)*exp(-r0*r0*230.)*.95+vec3(1.,.66,.40)*exp(-r0*10.)*.34;
      float sp=h2(floor(u*1536.));c+=mix(vec3(.7,.8,1.),vec3(1.,.9,.75),h2(floor(u*1536.)+3.))*step(.9945-.010*arm*in0,sp)*edge*(.18+.9*disc*2.)*(1.-k);
      gl_FragColor=vec4(c,1.);}`
  const disc = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { tex, uA },
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 u;uniform sampler2D tex;uniform float uA;void main(){vec3 c=texture2D(tex,u).rgb;gl_FragColor=vec4(c*uA,1.);}` }))
  disc.rotation.x = Math.PI / 2; scene.add(disc)
  const billboard = (size, frag, uniforms) => { const m = new Mesh(new PlaneGeometry(size, size), new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms, vertexShader: `varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: frag })); scene.add(m); return m }
  const bulge = billboard(1.1, `varying vec2 u;uniform float uA;void main(){float r=length(u*vec2(.86,1.25));float g=exp(-r*r*70.)*.55+exp(-r*8.5)*.26;gl_FragColor=vec4(mix(vec3(1.,.62,.36),vec3(1.,.90,.72),exp(-r*9.))*g*smoothstep(1.,.5,length(u))*uA,1.);}`, { uA })

  // stars with real depth, thicker near the middle
  const cloud = (n, put, vs, uniforms) => {
    const p = new Float32Array(n * 3), k = new Float32Array(n * 4); for (let i = 0; i < n; i++) put(p, k, i)
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('k', new BufferAttribute(k, 4))
    const m = new Points(g, new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms, vertexShader: vs, fragmentShader: `varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float s=smoothstep(1.,0.,d);gl_FragColor=vec4(c.rgb*(s*s*.8+smoothstep(.42,0.,d)*.6)*c.a,1.);}` }))
    m.frustumCulled = false; scene.add(m); return m
  }
  const armJS = (r, a) => { const L = Math.log(Math.max(r, .03) / .12) / Math.tan(PITCH), A = .5 + .5 * Math.cos(2 * (a - L)); return Math.pow(A, 3.2) }
  cloud(15000, (p, k, i) => {
    let r, a; for (let q = 0; q < 9; q++) { r = Math.min(.98, -Math.log(1 - R() * .97) * .30); a = R() * 6.2832; if (R() < .16 + armJS(r, a)) break }
    const th = .010 + .075 * Math.exp(-r * r * 60), y = (R() + R() + R() - 1.5) * th; p.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3); k.set([Math.pow(R(), 5), R(), clamp(r * 2.4), 0], i * 4)
  }, `attribute vec4 k;uniform float uA,uPx,uD;varying vec4 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=-m.z;float s=(.0026+.0085*k.x)*620./z;gl_PointSize=clamp(s,1.15,9.)*uPx;
    vec3 w=mix(vec3(1.,.78,.52),mix(vec3(.62,.74,1.),vec3(1.,.95,.88),k.y),k.z);if(k.y>.965)w=vec3(1.,.42,.55);c=vec4(w,(.20+.8*k.x)*uA*smoothstep(.002,.02,z));}`, { uA, uPx, uD })

  // Close to home: stars spread evenly in log distance, so there are always some streaming past however far in we are
  const local = cloud(3400, (p, k, i) => {
    const y = (R() * 2 - 1) * .8, a = R() * 6.2832, q = Math.sqrt(1 - y * y), e = Math.exp(lerp(Math.log(.0016), Math.log(.62), R())), th = .5 + .5 * Math.exp(-e * 9); p.set([Math.cos(a) * q * e, y * e * th * .75, Math.sin(a) * q * e], i * 3); k.set([Math.pow(R(), 4), R(), e, 0], i * 4)
  }, `attribute vec4 k;uniform float uA,uPx,uD;varying vec4 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float z=-m.z;gl_PointSize=clamp((.006+.030*k.x)*k.z*900./z,1.,13.)*uPx;
    c=vec4(mix(vec3(1.,.80,.58),vec3(.72,.82,1.),k.y),(.35+.65*k.x)*uA*smoothstep(0.,.35,z/k.z)*smoothstep(3.2,.9,uD/k.z*.45)*smoothstep(.012,.12,k.z/uD));}`, { uA: { value: 0 }, uPx, uD })
  local.position.copy(HOME)
  // soft clouds of gas to fall through
  const puffs = [], PC = [[1, .34, .52], [.36, .48, 1], [.62, .34, .95], [1, .62, .40]]
  for (let i = 0; i < 15; i++) {
    const e = Math.exp(lerp(Math.log(.006), Math.log(.34), (i + R() * .6) / 15)), a = i * 2.4 + R(), y = (R() - .5) * .7, m = billboard(1, `${NOISE}varying vec2 u;uniform float uA,uS;uniform vec3 uC;void main(){float r=length(u);float f=fbm2(u*1.7+uS)*.65+fbm2(u*4.3+uS*2.)*.35;float g=smoothstep(1.,.1,r+(f-.5)*.9)*smoothstep(.32,.78,f);gl_FragColor=vec4(uC*g*uA,1.);}`, { uA: { value: 0 }, uS: { value: R() * 60 }, uC: { value: new Vector3(...PC[i % 4]) } })
    m.position.set(HOME.x + Math.cos(a) * e * .55, y * e, HOME.z + Math.sin(a) * e * .55); m.scale.setScalar(e * 1.5); puffs.push({ m, e, r: R() * 6 })
  }
  // us
  const sun = billboard(1, `varying vec2 u;uniform float uA;void main(){float r=length(u);float s=max(0.,1.-abs(u.x)*18.)*exp(-abs(u.y)*5.)+max(0.,1.-abs(u.y)*18.)*exp(-abs(u.x)*5.);float g=exp(-r*r*260.)*1.6+exp(-r*13.)*.9+exp(-r*4.5)*.20+s*.30;gl_FragColor=vec4(mix(vec3(1.,.55,.24),vec3(1.,.95,.84),exp(-r*9.))*g*smoothstep(1.,.35,r)*uA,1.);}`, { uA: { value: 0 } }); sun.position.copy(HOME)
  const ring = billboard(1, `varying vec2 u;uniform float uA,uT;void main(){float r=length(u);float a=smoothstep(.024,.008,abs(r-.62))+smoothstep(.05,.0,abs(r-.62-fract(uT*.8)*.36))*(1.-fract(uT*.8))*.7;gl_FragColor=vec4(vec3(1.,.83,.48)*a*uA,1.);}`, { uA: { value: 0 }, uT }); ring.position.copy(HOME)

  const tgt = new Vector3(), dir = new Vector3(), from = new Vector3(), O = new Vector3()
  function update(t, tl, aspect, px) {
    const g = tl.galaxy, q = span(t, g[0], g[1]), z = span(t, tl.zoom, g[1] + .12), zi = z * z * (1.9 - .9 * z)
    cam.aspect = aspect; cam.updateProjectionMatrix()
    const wide = aspect < .8 ? 2.95 : 2.2, far = wide * lerp(1.14, 1, ease(span(t, g[0], tl.zoom + .8))), d = Math.exp(lerp(Math.log(far), Math.log(.0052), zi))
    // drift round it, tip over the disc, then fall in
    const az = lerp(.35, 1.62, ease(q * .92)) + z * .25, el = lerp(.62, .92, ease(span(t, g[0], tl.zoom + .5))) - ease(z) * .34
    dir.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el))
    tgt.copy(O).lerp(HOME, ease(span(z, 0, .46))); cam.position.copy(tgt).addScaledVector(dir, d)
    const roll = lerp(-.30, .0, ease(q)); from.set(Math.sin(roll), Math.cos(roll), 0).applyQuaternion(cam.quaternion.identity()); cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.rotateZ(roll); cam.near = d * .02; cam.far = 80; cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    const up = ease(span(t, g[0] - .1, g[0] + 1.1))
    uT.value = t; uPx.value = px; uD.value = d; uA.value = up * lerp(1, .0, span(Math.log(d), Math.log(.5), Math.log(.035)))
    local.material.uniforms.uA.value = span(Math.log(d), Math.log(1.0), Math.log(.22)); st.material.uniforms.uT.value = t; st.material.uniforms.uPx.value = px; st.material.uniforms.uA.value = up
    for (const p of puffs) { const k = d / p.e; p.m.material.uniforms.uA.value = .42 * smooth(k, .25, .9) * (1 - smooth(k, 2.6, 7)); p.m.visible = p.m.material.uniforms.uA.value > .004; p.m.quaternion.copy(cam.quaternion); p.m.rotateZ(p.r) }
    bulge.quaternion.copy(cam.quaternion); sun.quaternion.copy(cam.quaternion); ring.quaternion.copy(cam.quaternion)
    const near = span(t, tl.zoom - .9, tl.zoom - .2); sun.material.uniforms.uA.value = near; sun.scale.setScalar(d * lerp(.16, .62, ease(z)))
    ring.scale.setScalar(d * lerp(.22, .15, ease(near))); ring.material.uniforms.uA.value = near * (1 - span(z, .22, .42))
  }
  const smooth = (x, a, b) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k) }
  // painted a strip at a time, so the sparkler on screen never stops for it
  async function bake(renderer) {
    const N = 1536, STRIPS = 16, rt = new WebGLRenderTarget(N, N, { minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: false, depthBuffer: false }); rt.texture.anisotropy = 8
    const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: paint })), s = new Scene(); m.frustumCulled = false; s.add(m)
    const oc = new OrthographicCamera(-1, 1, 1, -1, 0, 1); rt.scissorTest = true
    for (let i = 0; i < STRIPS; i++) { rt.scissor.set(0, i * N / STRIPS, N, N / STRIPS); rt.texture.generateMipmaps = i === STRIPS - 1; const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(s, oc); renderer.setRenderTarget(was); await new Promise(r => setTimeout(r)) }
    m.geometry.dispose(); m.material.dispose(); tex.value = rt.texture; sky.userData.bake(renderer)
  }
  return { scene, cam, update, bake }
}
