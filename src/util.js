export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const lerp = (a, b, q) => a + (b - a) * q
export const span = (t, a, b) => clamp((t - a) / (b - a))
export const ease = q => q * q * q * (q * (q * 6 - 15) + 10)
export const easeOut = q => 1 - Math.pow(1 - q, 3)
export const easeIO = q => (q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2)
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
export const NOISE = `
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+11.7;a*=.5;}return s;}
`
// The same noise, fading to its average before the pattern gets finer than the pixels. Without this it turns to speckle. Fragment shaders only.
export const FINE = `
float n2s(vec2 x){vec2 d=fwidth(x);return mix(.5,n2(x),1.-smoothstep(.22,.75,max(d.x,d.y)));}
float fbm2s(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2s(p);p=p*2.03+17.1;a*=.5;}return s;}
`

// Heavy set-up runs in slices of a few milliseconds, so whatever is moving on the page keeps moving
let sliceStart = 0
export const breathe = async () => { const n = performance.now(); if (n - sliceStart > 6) { await new Promise(r => setTimeout(r)); sliceStart = performance.now() } }
