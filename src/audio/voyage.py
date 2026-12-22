from kit import *
T0=8.4; END=19.6; M=Mix(T0+END); at=lambda t: t+T0
AM=[45,52,59,60,64]; FM=[41,48,57,64,67]; G6=[43,50,59,62,69]; CA=[48,55,62,64,67]; ES=[40,47,52,57,62]
def chord(c,a,b,cut,g=1,att=.7,rel=1.1,v=7,oct=0,q=.8):
    n=n_(b-a); cf=glide(n,cut)
    for i,m in enumerate(c): M.add('pad',at(a),superpad(m+oct,b-a,cf,a=att,r=rel,q=q,v=v),g*(.9 if i else 1.1)/len(c)**.5)
def sub(m,a,b,g=.5,att=.4,rel=.6): n=n_(b-a); M.add('sub',at(a),(sin(hz(m),n)+.25*sin(hz(m)*2,n))*adsr(n,att,1,1,rel),g)
# outside the galaxy: a wide, slow chord with glints of light in it
chord(AM,-8.4,-3.75,[(0,240),(2.6,620),(3.4,900),(4.65,4200)],.62,1.9,.25); chord([57,64,71],-7.6,-3.75,[(0,500),(2.4,1300),(3.85,5200)],.26,2.2,.2)
sub(33,-8.4,-3.7,.42,2.2,.3)
r=np.random.RandomState(4)
for i in range(30): t=-8.1+r.rand()*4.3; M.add('bell',at(t),bell(r.choice([76,79,81,84,86,88,91,93]),2.4,.5),.10+.09*r.rand(),r.rand()*1.6-.8)
M.add('bell',at(-5.45),bell(81,2.6),.30,.1); M.add('bell',at(-5.32),bell(88,2.6),.26,.2)     # the ring finds us
# falling in
n=n_(2.0); f=glide(n,[(0,220),(1.2,520),(2,1760)]); tr=.5+.5*np.sin(2*np.pi*np.cumsum(glide(n,[(0,4),(2,22)]))/SR); x=(saw(f,n)+saw(f*1.006,n)+saw(f*.5,n))*.3*tr*curve(n,[(0,0),(1.4,.35),(1.95,.8),(2,0)]); M.add('fx',at(-5.42),lp(x,glide(n,[(0,500),(2,6000)])),.30)
M.add('fx',at(-5.6),whoosh(2.9,2.15,240,6500,.9,-.3,.3,.7),.95); M.add('fx',at(-3.42),boom(3.2,82,27),.95)
M.add('fx',at(-3.4),crackle(1.6,70,3,3500)*perc(n_(1.6),.5),.30)
# past the planets, each on the side it goes by on
chord(FM,-3.45,-1.85,[(0,900),(1.6,1300)],.60,.25,.5); chord(G6,-2.0,.12,[(0,1100),(1.7,2600),(2.1,3600)],.66,.35,.25); sub(29+12,-3.4,-1.9,.40); sub(31,-1.95,.05,.42,.2,.15)
for t,p,lo,hi,g,tone in [(-2.60,-.8,220,2600,.62,300),(-2.39,.8,260,3200,.52,360),(-2.09,-.95,150,1900,.95,210),(-1.70,.95,80,1000,1.25,120),(-.95,-.8,300,3600,.55,420),(-.37,.75,260,2800,.5,330)]:
    M.add('fx',at(t-.42),whoosh(1.15,.42,lo,hi,1.0,p*.25,p,.8),g*1.15); n=n_(.9); d=glide(n,[(0,tone*1.10),(.36,tone*1.08),(.50,tone*.88),(.9,tone*.84)]); M.add('fx',at(t-.42),pan(sin(d,n)*np.interp(T(n),[0,.42,.9],[0,1,0])**2,p*.6),.20*g)
M.add('fx',at(-2.15),crackle(.7,150,9,5000)*perc(n_(.7),.25,.08),.30)
for i in range(14): M.add('pluck',at(-3.5+i*.25),pan(pluck([57,64,69,64,60,67,72,67][i%8]+(0 if i<6 else 2),.4,.25+.04*i),(-1)**i*.4),.10+.012*i)
n=n_(3.6); x=lp(noise(n),110+40*np.sin(2*np.pi*3.1*T(n)))*4.5*np.interp(T(n),[0,2.3,2.7,3.6],[0,1,.9,0])**1.6; M.add('fx',at(-2.35),x,.55)    # the sun's roar
M.add('fx',at(-1.7),whoosh(2.6,1.68,400,5200,.7,0,0,.8),.42)
# the year: one note as each month begins, climbing
M.add('fx',at(0),boom(2.8,70,32),.62); chord(CA,-.02,2.15,[(0,3000),(.5,1900),(2.1,1500)],.66,.06,.5); chord([72,79],0,2.3,[(0,4200),(2.2,1200)],.20,.05,1); sub(36,0,2.05,.44,.03,.3)
chord(AM,1.95,4.1,[(0,1500),(2.1,1700)],.62,.3,.5); sub(33,2,4.05,.42,.1,.3); chord(FM,3.95,6.1,[(0,1700),(1.2,1900),(2.1,1100)],.62,.3,.5); sub(29+12,4,6.02,.40,.1,.2)
lap=lambda t: (lambda q: .45*(2*q*q if q<.5 else 1-(2-2*q)**2/2)+.55*q)(min(1,max(0,(t-.3)/4.9)))
ts=np.linspace(.3,5.2,20000); ps=np.array([lap(t) for t in ts]); months=[ts[np.searchsorted(ps,k/12)] for k in range(12)]
for k,t in enumerate(months):
    m=[69,72,74,76,79,81,84,86,88,91,93,96][k]; M.add('bell',at(t),bell(m,2.4,.8),.34,-.5+k/11); M.add('pluck',at(t),pan(pluck(m-12,.6,.7),-.5+k/11),.26)
for m in (84,88,91,96): M.add('bell',at(5.2),bell(m,3),.20,(m-90)/8)
b=[36]*8+[33]*8+[41]*8
for i in range(24): M.add('bass',at(i*.25),pluck(b[i]+(12 if i%4==3 else 0),.24,.10+.012*i),.30+.008*i)
for i in range(3,12): M.add('drum',at(i*.5),lp(kick(.3,130,46,.1),500),.30+.03*i)
# the dive: air roaring, drums gathering, then a gap of nothing before the clouds
chord(ES,5.95,8.02,[(0,1000),(1.2,1500),(2.0,4600)],.62,.3,.03); sub(28,6,8.0,.46,.1,.02)
n=n_(3.35); x=noise(n); w=np.stack([bp(noise(n),glide(n,[(0,180),(2.4,900),(3.35,2600)]),.8) for _ in (0,1)])*curve(n,[(0,0),(1.2,.35),(2.6,.9),(3.3,1.5),(3.35,0)]); M.add('air',at(4.68),w,.85)
for i,t in enumerate([5,5.5,6,6.5,6.75,7,7.25,7.5,7.625,7.75,7.875,7.95]): M.add('drum',at(t),boom(.9,150-3*i,52),.34+.042*i,(-1)**i*.35)
n=n_(2.2); M.add('fx',at(5.8),lp(saw(glide(n,[(0,440),(2.2,55)]),n)*.5,1200)*curve(n,[(0,0),(.4,.5),(2.1,1),(2.2,0)]),.20)
M.add('fx',at(8.12),boom(3.4,90,28),1.05); M.add('fx',at(8.06),whoosh(2.4,.10,900,1500,.6,0,0,1.3),.9)
# over the city: open and bright, with the beat of a party a long way off
chord(CA,8.1,10.1,[(0,4200),(2,2400)],.60,.03,.4); chord([72,76,79],8.12,10.3,[(0,5200),(2.1,2200)],.22,.04,.6); sub(36,8.12,10.02,.42,.02,.2); chord(G6,9.95,12.2,[(0,2400),(2.2,1500)],.58,.3,.8); sub(31,10,12.0,.40,.1,.3)
seq=[76,79,84,88,86,84,79,81]
for i in range(30): t=8.25+i*.125; M.add('pluck',at(t),pan(pluck(seq[(i*3)%8]+(0 if t<10 else -2 if seq[(i*3)%8] in(84,76) else 0),.35,.5),np.sin(i*2.1)*.8),.10)
for i in range(7): M.add('far',at(8.5+i*.5),lp(kick(.34,150,48,0),170),.30+.05*i)
for i in range(16,52): t=i*.125; M.add('hat',at(t),pan(hat(.018+.012*(i%4==2)),(.5 if i%2 else -.4)),(.05+.05*(i%4==2))*min(1,(t-1.8)/2))
for i in range(4,30): t=8.0+i*.125; M.add('hat',at(t),pan(hat(.02+.05*(i%4==2)),(.4 if i%2 else -.5)),.05+.07*(i%4==2))
for i in range(7): M.add('far',at(8.5+i*.5),bp(kick(.2,520,300,0),420,1.4),.12+.03*i)
n=n_(4); M.add('air',at(8.1),np.stack([bp(noise(n),420+160*np.sin(2*np.pi*.4*T(n)+c),.7) for c in (0,1.3)])*curve(n,[(0,.9),(1,.32),(3.4,.36),(4,0)]),.42)
# down to the door, where the real party track takes over
M.add('fx',at(10.35),whoosh(2.6,1.15,220,2600,.9,.4,-.4),.95); M.add('fx',at(12),boom(2.2,70,34),.5)
chord(AM,11.9,16.3,[(0,1300),(4.3,420)],.44,.3,2.2); chord(FM,15.9,19.4,[(0,700),(3.4,260)],.26,.6,2.6)
for i,m in enumerate((84,88,91,95)): M.add('bell',at(16.0+i*.07),bell(m,3),.15,(i-1.5)*.4)
ir=verb_ir(3.8,6500,.03,5); ir2=verb_ir(1.7,8000,.012,8); B=M.b; duck=lambda: 1
gap=curve(M.n,[(0,1),(at(7.985),1),(at(8.01),.0),(at(8.055),.0),(at(8.06),1),(T0+END,1)])
wet=verb(B['bell']*.9+B['pluck']*.5+B['pad']*.22+B['fx']*.16+B['drum']*.20,ir)*.46; pl=ping(B['bell']+B['pluck'],.375,.5,.42)
lift=curve(M.n,[(0,.62),(at(-5.6),.70),(at(-3.5),.95),(at(-3.3),.80),(at(-.1),1.0),(at(.6),.80),(at(5.9),.86),(at(8),1.05),(at(8.3),1),(at(11),.74),(T0+END,.72)])
mix=(B['pad']*.29+B['sub']*.36+B['air']*1.15+B['fx']*.56+B['bell']*.78+B['pluck']*1.35+B['bass']*.95+B['drum']*.66+B['far']*1.0+B['hat']*1.5+pl*.85)*gap*lift+wet*(.35+.65*gap)*lift
mix=np.stack([hp(c,26) for c in mix]); mix*=curve(M.n,[(0,0),(.5,1),(T0+17.4,1),(T0+END,0)])
if __name__=='__main__':
    print('peak before limiter',abs(mix).max().round(2),'months',[round(float(t),2) for t in months]); out=master(mix*1.0,-1.5); wav('voyage.wav',out); print('loudness, range, peak',loud('voyage.wav'))
