import numpy as np, ctypes as C, subprocess
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100; L=C.CDLL(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'dsp.so')); P=np.ctypeslib.ndpointer(dtype=np.float32,flags='C')
L.svf.argtypes=[P,P,P,C.c_float,C.c_int,C.c_int,C.c_float]; L.saw.argtypes=[P,P,C.c_double,C.c_int,C.c_float]; L.sqr.argtypes=[P,P,C.c_double,C.c_float,C.c_int,C.c_float]; L.limit.argtypes=[P,P,C.c_int,C.c_float,C.c_int,C.c_float]
rs=np.random.RandomState(2027); f32=lambda x: np.ascontiguousarray(x,dtype=np.float32)
n_=lambda s: int(round(s*SR)); T=lambda n: np.arange(n)/SR; hz=lambda m: 440*2**((m-69)/12)
def arr(v,n): return f32(np.full(n,v)) if np.isscalar(v) else f32(v)
def filt(x,fc,q=.7,mode=0):
    x=f32(x); y=np.zeros_like(x); L.svf(x,y,arr(fc,len(x)),q,mode,len(x),SR); return y
lp=lambda x,f,q=.7: filt(x,f,q,0); bp=lambda x,f,q=1: filt(x,f,q,1); hp=lambda x,f,q=.7: filt(x,f,q,2)
def saw(f,n,ph=None): y=np.zeros(n,np.float32); L.saw(y,arr(f,n),rs.rand() if ph is None else ph,n,SR); return y
def sqr(f,n,w=.5,ph=0): y=np.zeros(n,np.float32); L.sqr(y,arr(f,n),ph,w,n,SR); return y
def sin(f,n,ph=0): return np.sin(2*np.pi*np.cumsum(arr(f,n).astype(np.float64))/SR+ph).astype(np.float32) if not np.isscalar(f) else np.sin(2*np.pi*f*T(n)+ph).astype(np.float32)
noise=lambda n: rs.randn(n).astype(np.float32)*.33
def adsr(n,a=.01,d=.2,s=.6,r=.2):
    t=T(n); e=np.where(t<a,t/max(a,1e-5),s+(1-s)*np.exp(-(t-a)/max(d,1e-4)*3)); k=np.clip((n/SR-t)/max(r,1e-4),0,1); return (e*k*k*(3-2*k)).astype(np.float32)
perc=lambda n,d,a=.001: (np.minimum(1,T(n)/a)*np.exp(-T(n)/d)).astype(np.float32)
def pan(x,p=0): a=(p+1)*np.pi/4; return np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414]).astype(np.float32)
def curve(n,pts): t=[n_(a) for a,_ in pts]; return np.interp(np.arange(n),t,[b for _,b in pts]).astype(np.float32)
def glide(n,pts): return np.exp(curve(n,[(a,np.log(b)) for a,b in pts]))
def verb_ir(sec,bright=6000,pre=.02,seed=5):
    r=np.random.RandomState(seed); n=n_(sec*1.3); o=[]
    for ch in range(2):
        y=np.zeros(n)
        for lo,hi,k in [(120,500,1.0),(500,1500,.92),(1500,4000,.68),(4000,bright,.42)]:
            if hi<=lo: continue
            y+=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),r.randn(n))*np.exp(-T(n)*6.9/(sec*k))
        y*=np.minimum(1,T(n)/.012); o.append(np.concatenate([np.zeros(n_(pre)+ch*37),y])[:n])
    o=np.stack(o); return (o/np.sqrt((o**2).sum(1).mean())).astype(np.float32)
def verb(x,ir,wet=1): return np.stack([fftconvolve(x[c],ir[c])[:x.shape[1]] for c in (0,1)]).astype(np.float32)*wet
def ping(x,t,fb=.45,wet=.4,cut=3500,n=7):
    d=n_(t); o=np.zeros_like(x); m=x.mean(0); g=1
    for i in range(1,n+1):
        m=lp(m,cut*(.86**i)); k=d*i
        if k>=x.shape[1]: break
        o[(i+1)%2,k:]+=m[:x.shape[1]-k]*g; o[i%2,k:]+=m[:x.shape[1]-k]*g*.25; g*=fb
    return o*wet
class Mix:
    def __init__(s,sec): s.n=n_(sec); s.b={}
    def bus(s,k): return s.b.setdefault(k,np.zeros((2,s.n),np.float32))
    def add(s,k,at,x,g=1,p=None):
        if x.ndim==1: x=pan(x,p or 0)
        b=s.bus(k); i=n_(at); j=0
        if i<0: j=-i; i=0
        e=min(s.n,i+x.shape[1]-j)
        if e>i: b[:,i:e]+=x[:,j:j+e-i]*g
    def wrap(s,k,at,x,g=1,p=None):   # for loops: what runs past the end comes back at the start
        if x.ndim==1: x=pan(x,p or 0)
        b=s.bus(k); i=n_(at)%s.n; m=x.shape[1]; idx=(i+np.arange(m))%s.n; np.add.at(b[0],idx,x[0]*g); np.add.at(b[1],idx,x[1]*g)
def master(x,peak=-1.2,drive=1.0,lufs=None):
    x=np.tanh(x*drive)/np.tanh(drive) if drive>1 else x
    l,r=f32(x[0].copy()),f32(x[1].copy()); L.limit(l,r,len(l),10**(peak/20),n_(.004),1-np.exp(-1/(SR*.12))); return np.stack([l,r])
def wav(name,x):
    from scipy.io import wavfile; wavfile.write(name,SR,(np.clip(x.T,-1,1)*32767).astype(np.int16))
def loud(name):
    e=subprocess.run(['ffmpeg','-hide_banner','-i',name,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; s=e[e.rindex('Summary'):]; g=lambda k: float(s.split(k)[1].split()[0]); return g('I:'),g('LRA:'),g('Peak:')
# instruments
def superpad(m,dur,cut,det=.11,a=.8,r=1.2,q=.8,v=7):
    n=n_(dur); o=np.zeros((2,n),np.float32); f=hz(m)
    for i in range(v): k=(i-(v-1)/2)/((v-1)/2); d=f*2**(k*det/12)*(1+.0012*np.sin(2*np.pi*(.13+.05*i)*T(n)+i)); o+=pan(saw(d.astype(np.float32),n),k*.85*(1 if i%2 else -1))
    o/=v**.5; e=adsr(n,a,1,.92,r); return np.stack([lp(o[c],cut,q)*e for c in (0,1)])
def rhodes(m,dur,vel=.8):
    n=n_(dur); f=hz(m); t=T(n); i=vel*2.1*np.exp(-t/.28)+.35; b=np.sin(2*np.pi*f*t+i*np.sin(2*np.pi*f*t)); ti=vel*.55*np.exp(-t/.045)*np.sin(2*np.pi*f*13.98*t); y=(b*.8+ti*.35)*np.exp(-t/(.5+60/f))*adsr(n,.002,1,1,.08)
    tr=.22*np.sin(2*np.pi*4.6*t); return np.stack([y*(1+tr),y*(1-tr)]).astype(np.float32)
def pluck(m,dur=.5,bright=1,det=.06):
    n=n_(dur); f=hz(m); x=saw(f*2**(det/12),n)+saw(f*2**(-det/12),n)+.6*sqr(f/1,n,.3); return lp(x*.4,160+f*1.2+bright*5200*np.exp(-T(n)/.055),1.1)*perc(n,.16,.002)
def bell(m,dur=2.2,b=1):
    n=n_(dur); f=hz(m); t=T(n); y=0
    for r,a,d in [(1,1,.9),(2.0,.45,.6),(3.01,.28*b,.34),(4.2,.18*b,.20),(5.43,.12*b,.13),(8.1,.06*b,.06)]: 
        if f*r<16000: y=y+a*np.sin(2*np.pi*f*r*t+r)*np.exp(-t/(d*dur/2.2))
    return (y*np.minimum(1,t/.0015)*adsr(n,.0015,1,1,.1)*.4).astype(np.float32)
def kick(d=.34,top=175,low=47,click=.5):
    n=n_(d); t=T(n); f=low+(top-low)*np.exp(-t/.028)+260*np.exp(-t/.004); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/(d*.42))*np.clip((d-t)/.05,0,1); return (np.tanh(y*1.7)*.8+click*hp(noise(n),2500)*np.exp(-t/.0035)).astype(np.float32)
def hat(d=.045,f=8200): n=n_(max(.06,d*4)); x=sum(sqr(q,n,.5,rs.rand()) for q in (2.05e3*1.41,3.17e3*1.33,4.3e3,5.44e3,6.29e3))*.1+noise(n); return hp(hp(x,f),f*.8)*perc(n,d,.0008)
def clap():
    n=n_(.4); t=T(n); e=sum(np.where(t>=q,np.exp(-(t-q)/.007),0) for q in (0,.011,.021))*.5+np.where(t>=.03,np.exp(-(t-.03)/.085),0); return (bp(noise(n),1500,.9)*1.3+hp(noise(n),3500)*.35)*e.astype(np.float32)
def boom(d=2.6,f0=95,f1=30): n=n_(d); t=T(n); f=f1+(f0-f1)*np.exp(-t/.09); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/(d*.30)); return (np.tanh(1.6*y)*.9+lp(noise(n),glide(n,[(0,2400),(.3,300),(d,90)]))*np.exp(-t/(d*.16))*1.1).astype(np.float32)*np.clip((d-t)/.3,0,1).astype(np.float32)
def whoosh(d,peak,lo,hi,q=1.2,p0=0,p1=0,tail=1):   # noise that swells to `peak` seconds, then falls away
    n=n_(d); t=T(n); e=np.where(t<peak,(t/peak)**2.4,np.exp(-(t-peak)/((d-peak)*.30*tail))); f=glide(n,[(0,lo),(peak,hi),(d,lo*.7)]); x=bp(noise(n),f,q)*1.5+lp(noise(n),f*.5)*.8; x=(x*e*np.clip((d-t)/.05,0,1)).astype(np.float32); pp=curve(n,[(0,p0),(peak*.8,p0*.6),(peak*1.15,p1*.7),(d,p1)]); a=(pp+1)*np.pi/4; return np.stack([x*np.cos(a),x*np.sin(a)]).astype(np.float32)*1.3
def crackle(d,rate,seed=1,lo=2200,tone=1):
    r=np.random.RandomState(seed); n=n_(d); o=np.zeros((2,n+4000),np.float32); k=int(rate*d)
    for i in range(k):
        m=n_(.001+r.rand()**3*.016); x=r.randn(m)*np.exp(-np.arange(m)/(m*.22)); g=r.rand()**3*.9+.05; j=r.randint(0,n); a=(r.rand()*1.4-.7+1)*np.pi/4; o[0,j:j+m]+=x*g*np.cos(a); o[1,j:j+m]+=x*g*np.sin(a)
    return np.stack([hp(o[c],lo) for c in (0,1)])[:,:n]
