import { Mesh, SphereGeometry, PlaneGeometry, Scene, Camera, WebGLRenderTarget, LinearFilter, RepeatWrapping, ShaderMaterial, BackSide, Points, BufferGeometry, BufferAttribute, AdditiveBlending, Vector3, Color } from 'three'
import { rng, NOISE } from './util.js'

// A sky painted once into a texture. `paint` is GLSL that turns a direction n into a colour, col.
export function bakedSky(r, paint, uniforms = {}, w = 1280) {
  const tex = { value: null }
  const m = new Mesh(new SphereGeometry(r, 24, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { tex },
    vertexShader: `varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader: `varying vec3 d;uniform sampler2D tex;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}void main(){vec3 n=normalize(d);vec3 c=texture2D(tex,vec2(atan(n.z,n.x)*.15915494+.5,asin(clamp(n.y,-1.,1.))*.31830989+.5)).rgb;gl_FragColor=vec4(c+(h2(gl_FragCoord.xy)-.5)*.014,1.);}`
  })); m.frustumCulled = false; m.renderOrder = -10
  m.userData.bake = renderer => {
    const rt = new WebGLRenderTarget(w, w / 2, { minFilter: LinearFilter, magFilter: LinearFilter, wrapS: RepeatWrapping, depthBuffer: false })
    const q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `${NOISE}varying vec2 u;${Object.keys(uniforms).map(k => `uniform vec3 ${k};`).join('')}void main(){vec2 q=(u-.5)*vec2(6.2831853,3.14159265);vec3 n=vec3(cos(q.x)*cos(q.y),sin(q.y),sin(q.x)*cos(q.y));vec3 col;${paint}gl_FragColor=vec4(col,1.);}` })), s = new Scene()
    q.frustumCulled = false; s.add(q); const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(s, new Camera()); renderer.setRenderTarget(was); q.geometry.dispose(); q.material.dispose(); tex.value = rt.texture
  }
  return m
}
export const skyDome = (r, zenith, mid, horizon) => bakedSky(r, `float h=max(n.y,0.);col=mix(c,b0,smoothstep(0.,.22,h));col=mix(col,a0,smoothstep(.16,.75,h));float cl=fbm2(n.xz/(n.y+.22)*1.6);if(n.y>0.)col+=vec3(.10,.06,.13)*smoothstep(.48,.8,cl)*smoothstep(.03,.3,h)*(1.-h);`,
  { a0: { value: new Color(zenith) }, b0: { value: new Color(mid) }, c: { value: new Color(horizon) } })

export function stars(n, r, seed, upper = false) {
  const R = rng(seed), pos = new Float32Array(n * 3), s = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    let y = R() * 2 - 1; if (upper) y = Math.abs(y) * 0.96 + 0.04
    const a = R() * 6.2832, k = Math.sqrt(1 - y * y)
    pos.set([Math.cos(a) * k * r, y * r, Math.sin(a) * k * r], i * 3)
    s[i * 2] = Math.pow(R(), 8) * 2.6 + 1.15; s[i * 2 + 1] = R()
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('s', new BufferAttribute(s, 2))
  const m = new Points(g, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uT: { value: 0 }, uPx: { value: 1 }, uA: { value: 1 } },
    vertexShader: `attribute vec2 s;uniform float uT,uPx;varying float a;varying float w;void main(){vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;
      a=(.45+.55*sin(uT*(.6+s.y*2.)+s.y*40.))*.5+.5;w=s.y;gl_PointSize=s.x*uPx*1.45;}`,
    fragmentShader: `varying float a,w;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;float k=pow(smoothstep(1.,.0,d),1.5)*1.25;gl_FragColor=vec4(mix(vec3(1.,.9,.74),vec3(.78,.86,1.),w)*k*a*uA,1.);}`
  }))
  m.frustumCulled = false; m.renderOrder = -9
  return m
}

// Fireworks worked out entirely on the GPU from the clock, so any moment can be drawn directly.
// Every spark is drawn a few times along its own path, which gives it a tail.
export function fireworks(list, scale, seed, per = 110) {
  const R = rng(seed), TAIL = 6, n = list.length * per * TAIL
  const o = new Float32Array(n * 3), dir = new Float32Array(n * 3), col = new Float32Array(n * 3), k = new Float32Array(n * 4)
  let i = 0
  for (const f of list) for (let j = 0; j < per; j++) {
    const y = R() * 2 - 1, a = R() * 6.2832, q = Math.sqrt(1 - y * y), sp = R() < .3 ? 0.35 + R() * 0.3 : 0.82 + R() * 0.24, r = R()
    const c = R() < 0.2 ? [1, 0.95, 0.85] : f.col
    for (let g = 0; g < TAIL; g++, i++) { o.set(f.at, i * 3); dir.set([Math.cos(a) * q * sp, y * sp, Math.sin(a) * q * sp], i * 3); col.set(c, i * 3); k.set([f.t, f.every, r, g / TAIL], i * 4) }
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(o, 3)); g.setAttribute('dir', new BufferAttribute(dir, 3)); g.setAttribute('col', new BufferAttribute(col, 3)); g.setAttribute('k', new BufferAttribute(k, 4))
  const m = new Points(g, new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uT: { value: 0 }, uPx: { value: 1 }, uS: { value: scale }, uA: { value: 1 } },
    vertexShader: `attribute vec3 dir,col;attribute vec4 k;uniform float uT,uPx,uS;varying vec3 c;varying float a;void main(){
      float age=mod(uT-k.x,k.y);if(uT<k.x)age=99.;float L=1.8+k.z*.8;float f=clamp(1.-age/L,0.,1.);
      float g=max(age-k.w*(.10+age*.16),0.);
      vec3 p=position+dir*uS*(1.-exp(-g*2.3));p.y-=uS*.13*g*g;
      a=f*sqrt(f)*(1.-k.w*.85)*(.7+.3*sin(uT*17.+k.z*60.)*step(.9,age));c=mix(vec3(1.,.97,.9),col,smoothstep(0.,.30,age));
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uPx*uS*46./-mv.z,2.*uPx,9.*uPx)*(.6+.6*f)*(1.-k.w*.45);if(a<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader: `varying vec3 c;varying float a;uniform float uA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(smoothstep(1.,.0,d)*.7+smoothstep(.45,.0,d))*a*uA,1.);}`
  }))
  m.frustumCulled = false
  return m
}
export const V = (x, y, z) => new Vector3(x, y, z)
