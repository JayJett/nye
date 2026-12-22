from kit import *
# 32 bars at 120, a bar is two seconds, and it loops without a seam
BARS=32; S=.125; M=Mix(BARS*2); W=lambda k,bar,step,x,g=1,p=None: M.wrap(k,bar*2+step*S+(.012 if step%2 else 0),x,g,p)
CH=[[57,60,64,67,71],[53,57,60,64,67],[55,60,64,67,74],[55,59,62,67,69]]; RT=[33,29,36,31]
K=kick(); CL=clap(); r=np.random.RandomState(12)
sec=lambda b: 'ABCD'[b//8]
stab=lambda c,br,v: sum(np.pad(rhodes(m,.62,v),((0,0),(0,0)))*.5+pan(lp((saw(hz(m)*1.004,n_(.62))+saw(hz(m)*.996,n_(.62)))*.3,250+br*np.exp(-T(n_(.62))/.09),1.1)*perc(n_(.62),.17,.003),.0)*.55 for m in c)/len(c)**.5
HOOK=[[(0,76,3),(3,79,3),(6,81,7),(14,79,2)],[(0,76,5),(6,72,3),(10,74,5)],[(0,76,3),(3,79,3),(6,84,7),(14,83,2)],[(0,79,6),(8,74,4),(12,76,4)],[(0,76,3),(3,79,3),(6,81,7),(14,84,2)],[(0,81,5),(6,79,3),(10,76,5)],[(0,79,3),(3,76,3),(6,74,7),(14,72,2)],[(0,74,8),(10,71,5)]]
def lead(m,d,bright=1):
    n=n_(d*S+.12); t=T(n); f=hz(m)*(1+.0045*np.sin(2*np.pi*5.3*t)*np.clip((t-.14)/.2,0,1))*(1-.03*np.exp(-t/.018)); x=sin(f.astype(np.float32),n)*.62+lp(sqr(f.astype(np.float32),n,.5),hz(m)*2.6*bright)*.30+lp(noise(n),4000)*.05*np.exp(-t/.05); return x*adsr(n,.012,.4,.75,.12)
for b in range(BARS):
    c,rt,s=CH[b%4],RT[b%4],sec(b); full=not(s=='C' and b<22)
    if full:
        for q in (0,4,8,12): W('kick',b,q,K,1)
        if b in(7,15): W('kick',b,14,K,.55)
    if s in 'BD' or b in(6,7): 
        for q in (4,12): W('clap',b,q,CL,.62)
    for q in range(16):
        if s=='C' and b<20: break
        v=[.35,.16,.30,.20][q%4]*(.8+.3*r.rand()); W('hat',b,q,hat(.022),v*.55,.25 if q%2 else -.2)
        if q%4==2: W('hat',b,q,hat(.12,7200),.42,.1)
    if s!='A' or b>3:
        for q,f,g,p in [(3,310,.5,-.5),(6,390,.4,.55),(11,310,.45,-.45),(14,460,.35,.5)]:
            if s!='C': m=n_(.13); W('perc',b,q,pan(np.sin(2*np.pi*np.cumsum(f*(1+.5*np.exp(-T(m)/.008)))/SR).astype(np.float32)*perc(m,.035),p),g)
    if s!='C' or b>=20:
        for q,o,l in [(2,0,1.7),(5,0,.9),(6,12,1.2),(10,0,1.7),(13,7,.9),(14,0,1.6)]:
            n=n_(l*S+.05); f=hz(rt+o); x=(saw(f,n)*.6+sqr(f*.5 if f>60 else f,n,.5)*.12); W('bass',b,q,lp(x,170+1150*np.exp(-T(n)/.075),1.5)*adsr(n,.004,.2,.7,.05)+sin(f,n)*adsr(n,.004,.3,.8,.05)*.75,.66)
    br={'A':700+260*(b%8),'B':2300,'C':900,'D':3200}[s]
    for q,g in ([(0,.9),(3,.7),(6,.85),(10,.75),(13,.6)] if s!='C' else [(0,.8),(6,.5)]): W('stab',b,q,stab(c,br,.75),g*.46)
    if s in 'BD':
        a=[c[0]+12,c[2]+12,c[3]+12,c[4]+12,c[2]+12,c[4]+12,c[1]+24,c[3]+12]
        for q in range(16): W('arp',b,q,pan(pluck(a[(q*3)%8],.28,.35+.2*np.sin(b*.8)),np.sin(q*1.7)*.75),.20*(1 if q%4 else 1.25))
    if s in 'BCD': cut=glide(n_(2.5),[(0,1500 if s=='C' else 1100),(2.5,2300 if s=='C' else 1200)]); [W('pad',b,0,superpad(m,2.5,cut,a=.18,r=.45),.16*(1.5 if s=='C' else 1)) for m in c]
    if s in 'CD':
        for q,m,d in HOOK[b%8]: W('lead',b,q,lead(m,d),.44,.05); (W('lead',b,q,lead(m+12,d,.7),.13,-.3) if s=='D' else None)
    if s=='C' and b>=22:
        for q in range(0,16,4 if b==22 else 2): W('clap',b,q,CL,.18+.02*q+(.15 if b==23 else 0))
n=n_(4); W('rise',22,0,np.stack([bp(noise(n),glide(n,[(0,400),(4,7500)]),1.1) for _ in (0,1)])*curve(n,[(0,0),(3.8,.9),(4,0)]),.42)
for b,g in ((0,.5),(8,.35),(24,.7)): n=n_(3); W('crash',b,0,np.stack([hp(noise(n),4200)+bp(noise(n),7000,2)*.6 for _ in (0,1)])*perc(n,.75),g*.5)
B=M.b; N=M.n; two=lambda x: np.concatenate([x,x],1)
sc=np.ones(N,np.float32); e=1-.72*np.exp(-T(n_(.5))/.10)*np.clip(1.08-T(n_(.5))/.46,0,1)
for b in range(BARS):
    if not(sec(b)=='C' and b<22):
        for q in range(4): i=n_(b*2+q*.5); sc[i:i+len(e)]=e[:len(sc[i:i+len(e)])]
side=lambda x,k=1: x*(1-k*(1-sc))
dry={k:two(v) for k,v in dict(kick=B['kick'],clap=B['clap'],hat=B['hat'],perc=B['perc'],bass=side(B['bass'],.95),stab=side(B['stab'],.6),arp=side(B['arp'],.55),pad=side(B['pad'],.9),lead=side(B['lead'],.25),rise=B['rise'],crash=side(B['crash'],.5)).items()}
ir=verb_ir(2.2,7500,.02,3); pl=ping(dry['lead']+dry['arp']*.7,.375,.42,.36)
wet=verb(dry['clap']*.35+dry['stab']*.35+dry['arp']*.4+dry['lead']*.55+dry['pad']*.3+dry['perc']*.4+pl*.4,ir)*.30
mix=dry['kick']*.40+dry['clap']*1.35+dry['hat']*1.05+dry['perc']*.62+dry['bass']*.21+dry['stab']*1.75+dry['arp']*1.9+dry['pad']*.40+dry['lead']*.50+pl*1.0+dry['rise']*1.0+dry['crash']*.95+wet*1.15
mix=np.stack([hp(c,28) for c in mix]); out=master(mix*.80,-1.5,1.0)[:,N//1:]   # second pass, so tails from the end are already ringing at the start
if __name__=='__main__':
    out=np.concatenate([out,out[:,:n_(1.2)]],1); wav('party.wav',out); print('loudness, range, peak',loud('party.wav'))
    print('kick to bass balance',{k:round(float(20*np.log10(np.sqrt((v**2).mean())+1e-9)),1) for k,v in dry.items()}); a,b=out[:,N-400:N],out[:,:400]; print('seam step',abs(out[:,N]-out[:,N-1]).max().round(4),'typical',abs(np.diff(out[:,:SR],axis=1)).mean().round(4), 'loop match',abs(out[:,N:N+2000]-out[:,:2000]).max())
