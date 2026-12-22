from kit import *
import json,sys
ir=verb_ir(2.4,7500,.02,3); far=verb_ir(3.4,3800,.05,9); two=lambda x: np.concatenate([x,x],1)
def drift():   # sits under the name while it is written, loops
    M=Mix(16); r=np.random.RandomState(8)
    for a,c in ((0,[45,52,59,60,64]),(8,[41,48,57,64,67])):
        n=n_(10); cut=glide(n,[(0,420),(4,1100),(8,520),(10,420)])
        for m in c: M.wrap('p',a-1,superpad(m,10,cut,a=2,r=2),.17)
        M.wrap('p',a-.5,pan(sin(hz(c[0]-12 if c[0]>42 else c[0]),n_(9))*adsr(n_(9),1.5,1,1,1.5)),.10)
    for i in range(22): M.wrap('b',r.rand()*16,bell(r.choice([76,79,81,84,88,91,93]),2.2,.4),.05+.05*r.rand(),r.rand()*1.6-.8)
    d=two(M.b['p']*.8+M.b['b']); w=verb(d,ir)*.35; o=master((d+w),-3)[:,M.n:]; return np.concatenate([o,o[:,:n_(1.2)]],1)
def night():   # wind in the bush, crickets, and a ruru calling across the gully
    M=Mix(20); n=n_(20); t=T(n); g=.55+.45*np.sin(2*np.pi*t/10+1)*np.sin(2*np.pi*t/20)
    def loopnoise(f,q): x=noise(n+n_(2)); y=bp(x,f,q); k=np.linspace(0,1,n_(2)); y[:n_(2)]=y[:n_(2)]*np.sqrt(k)+y[n:]*np.sqrt(1-k); return y[:n]
    M.add('w',0,np.stack([loopnoise(380,.6)*g,loopnoise(430,.6)*np.roll(g,n_(1.5))]),.42); M.add('w',0,np.stack([loopnoise(1800,.5)*g**2,loopnoise(2100,.5)*np.roll(g,n_(2))**2]),.13)
    r=np.random.RandomState(3)
    for f,p,per,ph,v in ((4350,-.7,.62,0,.05),(4720,.65,.71428,.2,.035),(3980,.15,.952,.5,.022)):
        for k in range(int(round(20/per))):
            for j in range(3): m=n_(.022); M.wrap('c',k*20/round(20/per)+ph+j*.031,sin(f*(1+.004*r.randn()),m)*np.hanning(m).astype(np.float32),v,p)
    def ruru(at,p,g):
        for dt,d,f0,f1 in ((0,.20,900,960),(.27,.36,905,790)): m=n_(d); f=glide(m,[(0,f0),(d*.35,f1 if dt==0 else f0*1.02),(d,f1)]); x=(sin(f,m)+.18*sin(f*2,m)+.05*sin(f*3,m))*np.hanning(m).astype(np.float32)**.6; M.wrap('r',at+dt,x,g,p)
    ruru(3.1,-.5,.20); ruru(8.0,-.5,.17); ruru(13.6,.7,.08); ruru(17.4,-.5,.13)
    d=two(M.b['w']+M.b['c']+M.b['r']*.5); w=verb(two(M.b['r']+M.b['c']*.5),far)*.5; o=master(d+w,-6)[:,n:]; return np.concatenate([o,o[:,:n_(1.2)]],1)
def midnight():   # Auld Lang Syne (traditional), with a party behind it
    L0=2; M=Mix(39); S=.125; bar=lambda b,q=0: L0+b*2+q*S
    V=[[(0,60,6),(6,60,2),(8,60,4),(12,64,4)],[(0,62,6),(6,60,2),(8,62,4),(12,64,4)],[(0,60,6),(6,60,2),(8,64,4),(12,67,4)],[(0,69,12),(12,69,4)],[(0,67,6),(6,64,2),(8,64,4),(12,60,4)],[(0,62,6),(6,60,2),(8,62,4),(12,64,4)],[(0,60,6),(6,57,2),(8,57,4),(12,55,4)],[(0,60,12),(12,69,4)],
       [(0,67,6),(6,64,2),(8,64,4),(12,60,4)],[(0,62,6),(6,60,2),(8,62,4),(12,69,4)],[(0,67,6),(6,64,2),(8,64,4),(12,67,4)],[(0,69,12),(12,72,4)],[(0,67,6),(6,64,2),(8,64,4),(12,60,4)],[(0,62,6),(6,60,2),(8,62,4),(12,64,4)],[(0,60,6),(6,57,2),(8,57,4),(12,55,4)],[(0,60,16)]]
    C=[48,55,60,64,67]; G=[43,55,59,62,67]; F=[41,53,57,60,65]; A=[45,52,57,60,64]; H=[(C,),(G,),(C,),(F,),(C,),(G,),(F,G),(C,)]*2
    M.add('bell',L0-.5,bell(55+24,2),.40); M.add('lead',L0-.5,pan(superpad(67,.5,3000,a=.02,r=.1)[0]),.10)
    for b,ph in enumerate(V):
        for q,m,d in ph:
            t=bar(b,q); M.add('bell',t,bell(m+24,2.6,.9),.42 if b<8 else .24,.12); M.add('bell',t,bell(m+12,2.2,.5),.22,-.15)
            n=n_(d*S*.98); x=superpad(m+12,d*S*.98,glide(n,[(0,5200),(max(.05,d*S*.98),2600)]),det=.16,a=.012,r=.05); M.add('lead',t,x,.0 if b<4 else .34 if b<8 else .62)
            if b>=8: M.add('lead',t,superpad(m+24,d*S*.98,4200,det=.14,a=.012,r=.05),.20)
        for i,c in enumerate(H[b]):
            L=2/len(H[b]); 
            for m in c[1:]: M.add('pad',bar(b)+i*L,superpad(m,L+.35,2200 if b<8 else 3400,a=.03,r=.35),.17)
            for q in ([2,6,10,14] if len(H[b])==1 else [2,6]):
                n=n_(.23); f=hz(c[0]-0 if c[0]<46 else c[0]-12); M.add('bass',bar(b,q)+i*L,lp(saw(f,n)*.6,180+1000*np.exp(-T(n)/.07),1.3)*adsr(n,.004,.2,.7,.05)+sin(f,n)*adsr(n,.004,.3,.8,.05)*.7,.0 if b<4 else .55)
            for m in c[1:]: [M.add('stab',bar(b,q)+i*L,rhodes(m+12,.5,.8),.13) for q in ([0,3,6,10,13] if len(H[b])==1 else [0,3,6]) if b>=8]
        for q in (0,4,8,12): M.add('kick',bar(b,q),kick(),1 if b>=4 else 0)
        for q in (4,12): M.add('clap',bar(b,q),clap(),.6 if b>=8 else .3 if b>=4 else 0)
        for q in range(16): M.add('hat',bar(b,q),pan(hat(.11 if q%4==2 else .02),.3*(-1)**q),(.34 if q%4==2 else .13) if b>=6 else 0)
    n=n_(2); M.add('rise',bar(7),np.stack([bp(noise(n),glide(n,[(0,500),(2,8000)]),1) for _ in (0,1)])*curve(n,[(0,0),(1.9,.9),(2,0)]),.5)
    for b in (0,4,8,16): n=n_(3.5); M.add('crash',bar(b),np.stack([hp(noise(n),3800) for _ in (0,1)])*perc(n,.9),.25+.1*(b>=8))
    M.add('kick',bar(16),boom(3,80,33),.8); [M.add('bell',bar(16)+i*.06,bell(m,3.4),.22,(i-2)*.35) for i,m in enumerate((72,76,79,84,88))]; [M.add('pad',bar(16),superpad(m,3.6,2600,a=.02,r=3),.16) for m in C]
    B=M.b; sc=np.ones(M.n,np.float32); e=1-.6*np.exp(-T(n_(.5))/.09)*np.clip(1.08-T(n_(.5))/.46,0,1)
    for b in range(4,16):
        for q in range(4): i=n_(bar(b)+q*.5); sc[i:i+len(e)]=e
    pl=ping(B['lead']*.6+B['bell'],.375,.4,.36); wet=verb(B['bell']*.6+B['lead']*.5+B['pad']*.4+B['clap']*.4+pl*.4,ir)*.34
    mix=B['kick']*.40+B['clap']*1.2+B['hat']*1.0+(B['bass']*.22+B['pad']*.42)*sc+B['stab']*1.5*sc+B['lead']*.62*(.6+.4*sc)+B['bell']*.9+pl*.8+B['rise']*.8+B['crash']*.8+wet
    return master(np.stack([hp(c,28) for c in mix])*.8,-1.5)[:,n_(L0-.62):]
def fx():
    E={}; seq=lambda ms,g,gap=.07,d=.5: (lambda o: ([o.add('x',i*gap,bell(m,d+.5,.6),g) or o.add('x',i*gap,pan(pluck(m-12,.3,.5)),g*.5) for i,m in enumerate(ms)],o.b['x'])[1])(Mix(len(ms)*gap+d+.6))
    n=n_(.16); E['tap']=pan(sin(glide(n,[(0,900),(.03,560),(.16,520)]),n)*perc(n,.022,.0008)*.5+bp(noise(n),2600,1.5)*perc(n,.006)*.6)
    E['pick']=seq([81,88],.36,.045,.25); E['unpick']=seq([84,76],.24,.05,.2); E['next']=seq([76,81],.40,.075,.3); E['back']=seq([81,76],.30,.075,.3)
    E['good']=seq([72,76,79,84,88],.40,.065,.9)+0; n=n_(.5); x=(lp(sqr(glide(n,[(0,165),(.5,147)]),n),700)*.5+sin(110,n)*.4)*(perc(n,.09)+np.concatenate([np.zeros(n_(.14)),perc(n-n_(.14),.10)])*.9); E['bad']=pan(x*.75)
    o=Mix(2.9); o.add('x',0,boom(2.4,88,34),.62); [o.add('x',.05+i*.055,bell(m,2.4,.7),.20,(i-3)*.25) for i,m in enumerate((57+12,76,81,83,88,91,95))]; o.add('x',0,crackle(1.8,90,5,3000)*perc(n_(1.8),.55,.02),.45); o.add('x',.0,whoosh(1.8,.25,400,5000),.35); E['open']=o.b['x']
    E['spark']=crackle(2.4,330,11,2600)*.85+np.stack([bp(noise(n_(2.4)),6200,.8)*(.5+.5*abs(lp(noise(n_(2.4)),18)*6).clip(0,1)) for _ in (0,1)])*.16
    for i,(d,f0) in enumerate(((1.5,120),(1.7,100))): o=Mix(d); o.add('x',0,boom(1.0,f0*1.5,55),.55); o.add('x',.05,crackle(d-.1,170,20+i,2400)*perc(n_(d-.1),.42,.03),.8); E[f'pop{i+1}']=o.b['x']
    for i,(f0,dl) in enumerate(((78,.55),(66,.7),(92,.45))):   # far-off fireworks: thud, then the crackle rolling round the hills
        o=Mix(2.9); o.add('x',0,lp(pan(boom(1.8,f0*1.6,40)),900) if False else pan(lp(boom(1.8,f0*1.6,40),1100)),.75); o.add('x',.22,np.stack([lp(c,4200) for c in crackle(2.0,150,40+i,1500)*perc(n_(2.0),dl,.08)]),.5); E[f'boom{i+1}']=o.b['x']*.7+verb(o.b['x'],far)*.42
    n=n_(1.1); E['whistle']=pan(sin(glide(n,[(0,700),(1.1,2100)])*(1+.012*np.sin(2*np.pi*27*T(n))),n)*np.interp(T(n),[0,.1,.9,1.1],[0,.25,.5,0]).astype(np.float32)*.3+bp(noise(n),glide(n,[(0,1200),(1.1,4200)]),2)*np.interp(T(n),[0,.1,1.0,1.1],[0,.3,.5,0]).astype(np.float32)*.5)
    E['whoosh']=whoosh(1.1,.34,260,2600,.9,-.4,.4)*.8; E['glide']=whoosh(2.5,1.0,170,1300,.8,.35,-.35,1.2)*.8
    n=n_(.12); E['tick']=pan((sin(1760,n)*.6+bp(noise(n),4200,3)*.5)*perc(n,.016)); o=Mix(1.4); o.add('x',0,bell(81,1.3,.4),.7); o.add('x',0,pan(lp(kick(.4,150,60,.2),1500)),.6); E['count']=o.b['x']
    o=Mix(.4); [o.add('x',t,pan(bp(noise(n_(.1)),f,2)*perc(n_(.1),d)),g) for t,f,d,g in ((0,3200,.008,1.3),(.055,2100,.016,1.5),(.075,5200,.010,.7))]; E['shutter']=o.b['x']; E['ping']=seq([88],.5,.1,1.4); E['on']=seq([69,76,81],.34,.06,.7)
    out=[np.zeros((2,n_(.6)),np.float32)]; out[0][:,n_(.05)]=.95; out[0][:,n_(.05)+1]=-.95; at=.6; J={}
    for k,x in E.items():
        x=x.copy(); pk=abs(x).max(); x*=min(1,.89/pk) if k not in() else 1; q=n_(.012); x[:,-q:]*=np.linspace(1,0,q); J[k]=[round(at,4),round(x.shape[1]/SR,4)]; pad=np.zeros((2,n_(.12)),np.float32); out+= [x,pad]; at+=(x.shape[1]+pad.shape[1])/SR
    return np.concatenate(out,1),J
if __name__=='__main__':
    for k in sys.argv[1:] or ['drift','night','midnight','fx']:
        x=globals()[k]()
        if k=='fx': x,J=x; json.dump(J,open('fx.json','w'),separators=(',',':')); print(J)
        wav(k+'.wav',x); print(k,round(x.shape[1]/SR,1),'s',loud(k+'.wav'))
