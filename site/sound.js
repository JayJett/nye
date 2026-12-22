// All the sound on the site. Nothing plays until someone taps "Open it" or the speaker button.
// The flight's music follows the camera's clock; the party track is heard through the walls and fades as you move away.
const Sound = (() => {
  const V = '?v=1', DIR = 'audio/', LOOPS = { party: 64, drift: 16, night: 20 }
  const FX = {tap:[0.6,0.16],pick:[0.88,0.94],unpick:[1.94,0.9],next:[2.96,1.05],back:[4.13,1.05],good:[5.3,1.825],bad:[7.245,0.5],open:[7.865,2.9],spark:[10.885,2.4],pop1:[13.405,1.5],pop2:[15.025,1.7],boom1:[16.845,2.9],boom2:[19.865,2.9],boom3:[22.885,2.9],whistle:[25.905,1.1],whoosh:[27.125,1.1],glide:[28.345,2.5],tick:[30.965,0.12],count:[31.205,1.4],shutter:[32.725,0.4],ping:[33.245,2.1],on:[35.465,1.48]}
  const store = { get() { try { return localStorage.getItem('nyeSound') } catch (e) { return null } }, set(v) { try { localStorage.setItem('nyeSound', v) } catch (e) {} } }
  const AC = window.AudioContext || window.webkitAudioContext
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
  let ctx = null, out, music, amb, fxs, wall, side, on = store.get() === 'on', place = 'none', shift = 0, onChange = () => {}
  const raw = {}, buf = {}, live = {}, lastFx = {}; let voices = 0

  // ——— files ———
  function fetchFile(n) { return raw[n] || (raw[n] = fetch(DIR + n + '.mp3' + V, n === 'fx' ? {} : { priority: 'low' }).then(r => { if (!r.ok) throw 0; return r.arrayBuffer() }).catch(() => { raw[n] = null; return null })) }
  const decoding = {}
  function need(n) {
    if (buf[n] || !ctx) return Promise.resolve(buf[n])
    return decoding[n] || (decoding[n] = fetchFile(n).then(a => a && new Promise((ok, no) => { const p = ctx.decodeAudioData(a.slice(0), ok, no); if (p && p.catch) p.catch(no) })).then(b => {
      if (b) { buf[n] = b; if (n === 'fx') { const d = b.getChannelData(0), e = Math.min(d.length, b.sampleRate * .4 | 0); let i = 0; while (i < e && Math.abs(d[i]) < .3) i++; shift = i < e ? i / b.sampleRate - .05 : 0 } raw[n] = null }   // a click at the front shows how much padding this browser left on
      decoding[n] = null; return b
    }).catch(() => { decoding[n] = null }))
  }
  // The pictures for the flight come first; the music waits its turn, and joins in partway if it has to
  let calm = Promise.resolve()
  function preload(after, names = ['fx', 'voyage', 'drift']) { calm = after.catch(() => {}); calm.then(() => { if (AC && store.get() !== 'off' && !(navigator.connection && navigator.connection.saveData)) names.forEach(n => { if (!buf[n]) fetchFile(n) }) }) }

  // ——— the desk ———
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g }
  function build() {
    ctx = new AC({ latencyHint: 'interactive' })
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .18; lim.connect(ctx.destination)
    out = gain(0, lim); music = gain(.9, out); amb = gain(.8, out); fxs = gain(.9, out)
    side = ctx.createStereoPanner ? ctx.createStereoPanner() : gain(1, music); if (side.pan) side.connect(music)
    wall = ctx.createBiquadFilter(); wall.type = 'lowpass'; wall.frequency.value = 900; wall.Q.value = .9; wall.connect(side)
    ctx.onstatechange = () => onChange()
  }
  const ready = () => on && ctx && ctx.state === 'running'
  const to = (param, v, s = .4) => param.setTargetAtTime(v, ctx.currentTime, s / 3)
  function loop(n, dest, at = 0) {
    if (live[n] || !buf[n]) return live[n]
    const s = ctx.createBufferSource(), g = gain(0, dest), pre = .1; s.buffer = buf[n]; s.loop = true; s.loopStart = pre; s.loopEnd = pre + LOOPS[n]; s.connect(g); s.start(0, pre + ((at % LOOPS[n]) + LOOPS[n]) % LOOPS[n]); return live[n] = { s, g }
  }
  function drop(n, secs = .6) { const q = live[n]; if (!q) return; delete live[n]; to(q.g.gain, 0, secs); try { q.s.stop(ctx.currentTime + secs * 1.6 + .1) } catch (e) {} }

  // ——— on and off ———
  // Must be called from a tap. Counts as asking for sound, so it plays with the phone's silent switch on too.
  function turnOn() {
    if (!AC) return false
    on = true; store.set('on'); if (!ctx) build()
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch (e) {}
    wake(); need('fx'); settle(); onChange(); return true
  }
  function wake() {
    if (!ctx || !on) return
    const p = ctx.state !== 'running' && ctx.resume ? ctx.resume() : null
    if (!wake.done) { wake.done = true; const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0) }
    to(out.gain, 1, .3); const go = () => { settle(); onChange() }; if (p && p.then) p.then(go).catch(() => {}); else go()
  }
  function turnOff() { on = false; store.set('off'); if (ctx) { to(out.gain, 0, .25); setTimeout(() => { if (!on && ctx) { for (const n in live) drop(n, .05); voy = null; ctx.suspend() } }, 420) } onChange() }
  // Someone who chose sound last time hears it again from their first touch
  const touch = () => { if (!on || !AC) return; const fresh = !ctx; if (fresh) { build(); need('fx') } if (fresh || ctx.state !== 'running') wake() }
  for (const e of ['pointerup', 'touchend', 'keydown', 'click']) addEventListener(e, touch, { capture: true, passive: true })
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (on) wake() })

  // ——— where you are ———
  // party: how loud, how muffled (Hz), where it sits; night: crickets and wind
  const MIX = {
    none: {}, name: { drift: .55 }, flight: {}, home: { party: .48, cut: 1700, night: .45 }, read: { party: .20, cut: 2600, night: .12 }, steps: { party: .20, cut: 1700, night: .15 }, tour: { night: .85 }, quiet: { night: .12 }, host: {}
  }
  let far = { g: .4, cut: 900, pan: 0 }
  function settle() {
    if (!ready()) return
    const m = MIX[place] || {}; if (place === 'name') calm.then(() => { if (on) need('voyage') })
    if (place !== 'flight') {
      if (m.drift) calm.then(() => need('drift')).then(() => { if (ready() && place === 'name') { const q = loop('drift', music); if (q) to(q.g.gain, m.drift, 1.2) } }); else drop('drift', 1.4)
      const party = place === 'tour' ? far.g : m.party
      if (party && !live.tune) need('party').then(() => { if (!ready() || place === 'flight' || live.tune || !(MIX[place].party || place === 'tour')) return; const fresh = !live.party, q = loop('party', wall, 48); if (q) { const t = place === 'tour' ? far : { g: MIX[place].party, cut: MIX[place].cut, pan: 0 }; to(q.g.gain, t.g, fresh ? 2.5 : .9); to(wall.frequency, t.cut, .9); if (side.pan) to(side.pan, t.pan, .5) } }); else drop('party', 1)
    }
    if (m.night) need('night').then(() => { if (ready() && MIX[place].night) { const q = loop('night', amb); if (q) to(q.g.gain, MIX[place].night, 1.5) } }); else if (place !== 'flight') drop('night', 1)
  }
  function at(p) { if (p === place) return; place = p; settle() }
  // From the parking tour: how far the camera is from our door, and which side the door is on
  function hear(dist, pan) { far = { g: clamp(.46 / (1 + Math.pow(dist / 46, 1.35)), .05, .46), cut: clamp(1900 / (1 + dist / 55), 480, 1500), pan: clamp(pan, -.8, .8) }; if (place === 'tour' && ready() && live.party) { to(live.party.g.gain, far.g, .25); to(wall.frequency, far.cut, .25); if (side.pan) to(side.pan, far.pan, .25) } }

  // ——— the flight ———
  // t is the camera's clock in seconds. The music is nudged to stay with it, and speeds up with it if someone taps to hurry.
  let voy = null; const PARTY = 12
  function flight(t, rate, start, end) {
    if (!ready()) return
    if (place !== 'flight') { place = 'flight'; drop('drift', 2.2); drop('party', .4); if (t < 11) need('voyage'); need('party'); need('night') }
    const now = ctx.currentTime, lag = Math.min(.25, ctx.outputLatency || ctx.baseLatency || 0), want = t - start + lag
    if (buf.voyage && want >= 0 && want < buf.voyage.duration - .5 && t < end) {
      if (voy) { voy.pos += (now - voy.now) * voy.rate; voy.now = now; const err = want - voy.pos; if (Math.abs(err) > .35) { const o = voy; voy = null; to(o.g.gain, 0, .12); o.s.stop(now + .3) } else { voy.rate = rate * (1 + clamp(err * .9, -.07, .07)); voy.s.playbackRate.setValueAtTime(voy.rate, now); to(voy.g.gain, rate > 1.3 ? .5 : .95, .3) } }
      if (!voy) { const s = ctx.createBufferSource(), g = gain(0, music); s.buffer = buf.voyage; s.connect(g); s.start(now, want + shift); voy = { s, g, pos: want, now, rate: 1 }; to(g.gain, .95, want < .3 ? .05 : .5) }
    }
    if (t >= PARTY - .02 && buf.party) {
      const fresh = !live.party, q = loop('party', wall, 48 + t - PARTY + lag), k = clamp((t - PARTY) / (end - PARTY), 0, 1)
      if (fresh) { wall.frequency.value = 260; if (side.pan) side.pan.value = 0 } to(q.g.gain, .24 + .34 * k, .3); to(wall.frequency, 300 * Math.pow(1700 / 300, k), .2)
      if (buf.night) { const c = loop('night', amb); to(c.g.gain, .5 * k, .5) }
    }
  }
  function landed(skipped) { if (voy && ctx) { const o = voy; voy = null; if (skipped) { to(o.g.gain, 0, .5); try { o.s.stop(ctx.currentTime + 1) } catch (e) {} } else { o.s.playbackRate.setValueAtTime(1, ctx.currentTime); to(o.g.gain, .8, .5) } } }

  // ——— midnight ———
  function countdown(secs) { if (!ready()) return; for (let i = 1; i <= Math.min(10, Math.floor(secs)); i++) fx('count', { g: .5 + .04 * (10 - i), r: i <= 3 ? 1.189 : 1, when: secs - i }) }
  function midnight() {
    if (!ready()) return
    need('midnight').then(b => { if (!b || !ready() || live.tune) return; drop('party', .3); const s = ctx.createBufferSource(), g = gain(.85, music); s.buffer = b; s.connect(g); s.start(); live.tune = { s, g }; s.onended = () => { delete live.tune; settle() } })
  }

  // ——— effects ———
  function fx(n, { g = 1, r = 1, p = 0, when = 0, loop: lp = false } = {}) {
    if (!ready() || !buf.fx || !FX[n]) return null
    const now = ctx.currentTime; if (!when && lastFx[n] && now - lastFx[n] < .05) return null
    if (voices > 22 && !lp) return null
    lastFx[n] = now; const [off, len] = FX[n], s = ctx.createBufferSource(), v = gain(g, fxs); s.buffer = buf.fx; s.playbackRate.value = r
    if (p && ctx.createStereoPanner) { const q = ctx.createStereoPanner(); q.pan.value = clamp(p, -1, 1); s.connect(q); q.connect(v) } else s.connect(v)
    voices++; s.onended = () => { voices--; v.disconnect() }
    if (lp) { s.loop = true; s.loopStart = off + shift + .05; s.loopEnd = off + shift + len - .05; s.start(now, s.loopStart) } else s.start(now + when, off + shift, len / 1)
    return { gain: (x, t = .1) => to(v.gain, x, t), stop: (t = .25) => { to(v.gain, 0, t); try { s.stop(ctx.currentTime + t * 1.5) } catch (e) {} } }
  }

  return { preload, turnOn, turnOff, at, hear, flight, landed, fx, countdown, midnight, need, onChange(f) { onChange = f }, get on() { return on }, get playing() { return !!ready() }, get can() { return !!AC }, get chosen() { return store.get() }, get place() { return place }, debug: () => ({ ctx, out, live, buf, voy, shift, wall, voices }) }
})()
