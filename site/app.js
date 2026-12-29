(() => {
  const API = 'https://ivnovvdpkxrqsmsiqhid.supabase.co/rest/v1/rpc/'
  const KEY = 'sb_publishable_M0qbqmzzz18bLLU9LcV4uw_X_XNRPlz'
  const ZONE = 'Pacific/Auckland'
  const NAME_MAX = 112
  const $ = id => document.getElementById(id)
  const store = {
    get(k) { try { return localStorage.getItem(k) } catch (e) { return null } },
    set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} }
  }

  let code = (new URLSearchParams(location.search).get('i') || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  // The link for everyone carries a party code instead. Whoever opens it types their name and gets their own invite.
  const tidy = t => String(t || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  const asked = tidy(new URLSearchParams(location.search).get('p'))
  let party = asked || store.get('nyeParty') || ''
  if (asked) store.set('nyeParty', asked)
  // Keep the shared link in the address bar where there is one, so passing it on never hands over your own invite
  const stay = () => history.replaceState(null, '', location.pathname + (party && store.get('nyeCode') === code ? '?p=' + party : '?i=' + code) + location.hash)
  if (code) store.set('nyeCode', code)
  else {
    code = store.get('nyeCode') || ''
    if (code) stay()
  }

  const mark = k => k + '_' + code + (state && state.me.round ? '_' + state.me.round : '')
  let state = null, offset = 0, wrote = '', view = 'invite', partyMode = '', saving = 0
  let editing = null, removeArmed = null, detailsDirty = false, heroInstant = false
  let scene = null, sceneReady = null, flightReady = null, landed = true

  // ——— helpers ———
  const first = n => String(n || '').trim().split(/\s+/)[0]
  // Names typed on the shared link are shown whole. Names the hosts added go by the first word, unless two people share it.
  const myName = () => state.me.joined ? state.me.name : first(state.me.name)
  function nick(x) {
    const f = first(x.name); if (x.joined) return x.name
    return (state.guests || state.everyone || state.crowd).filter(o => first(o.name).toLowerCase() === f.toLowerCase()).length > 1 ? x.name : f
  }
  const partyLink = () => location.origin + location.pathname + '?p=' + state.party_code
  const link = c => location.origin + location.pathname + '?i=' + c
  const listNames = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]
  const suburb = a => { const p = String(a).split(',').map(s => s.trim()).filter(Boolean); return p.length > 1 ? p[1] : p[0] }
  const typing = root => { const a = document.activeElement; return a && root.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName) }
  const wait = ms => new Promise(r => setTimeout(r, ms))
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
  function parts(iso, opts) {
    const o = {}
    for (const p of new Intl.DateTimeFormat('en-NZ', { timeZone: ZONE, ...opts }).formatToParts(new Date(iso))) o[p.type] = p.value
    return o
  }
  const fmtDay = iso => { const p = parts(iso, { weekday: 'long', day: 'numeric', month: 'long' }); return `${p.weekday} ${p.day} ${p.month}` }
  const fmtTime = iso => {
    const p = parts(iso, { hour: 'numeric', minute: '2-digit', hour12: true })
    const ap = String(p.dayPeriod || '').replace(/\W/g, '').toLowerCase()
    return (p.minute === '00' ? p.hour : p.hour + ':' + p.minute) + ap
  }
  const hhmm = iso => { const p = parts(iso, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); return `${p.hour}:${p.minute}` }
  function ago(iso) {
    const s = Math.max(0, (Date.now() + offset - Date.parse(iso)) / 1000)
    if (s < 60) return 'just now'
    if (s < 3600) return Math.floor(s / 60) + ' min ago'
    if (s < 86400) return Math.floor(s / 3600) + ' h ago'
    const d = Math.floor(s / 86400); return d === 1 ? 'yesterday' : d + ' days ago'
  }
  function dur(ms) {
    const t = Math.floor(ms / 1000), d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24, m = Math.floor(t / 60) % 60, s = t % 60
    const two = n => String(n).padStart(2, '0')
    return (d ? d + 'd ' : '') + two(h) + 'h ' + two(m) + 'm ' + two(s) + 's'
  }
  // before the start, on the night, or after midnight. Hosts can look ahead from Host tools.
  let peek = ''
  const nowMs = () => Date.now() + offset
  const phase = () => peek || (nowMs() < Date.parse(state.event.starts_at) ? 'before' : nowMs() < Date.parse(state.event.midnight) ? 'night' : 'after')
  const nextYear = () => parts(state.event.midnight, { year: 'numeric' }).year
  const picks = t => String(t || '').split('•').map(x => x.trim()).filter(Boolean)
  const infoText = r => typeof r === 'string' ? r : (r && r.v) || ''
  let tt
  function toast(msg, bad) {
    Sound.fx(bad ? 'bad' : 'good', { g: .7 }); const t = $('toast'); t.textContent = msg; t.className = bad ? 'bad' : ''; t.hidden = false
    clearTimeout(tt); tt = setTimeout(() => { t.hidden = true }, 3400)
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true } catch (e) {
      const t = el('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'
      document.body.appendChild(t); t.select(); let ok = false
      try { ok = document.execCommand('copy') } catch (e2) {}
      t.remove(); return ok
    }
  }

  // ——— server ———
  const call = (act = 'read', p = {}) => post('nye_party', { c: code, act, p })
  async function post(fn, body) {
    const opts = { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    if (window.AbortSignal && AbortSignal.timeout) opts.signal = AbortSignal.timeout(15000)
    let res
    try { res = await fetch(API + fn, opts) } catch (e) { throw new Error('Couldn’t reach the server. Check your connection and try again.') }
    let data = null
    try { data = await res.json() } catch (e) {}
    if (!res.ok) throw new Error((data && data.message) || 'That didn’t save. Try again.')
    return data
  }
  let lastData = ''
  function apply(data, quiet) {
    // sent back to the start while this page is open: begin again, from the open screen
    if (state && !data.me.is_host === !state.me.is_host && (data.me.round || 0) !== (state.me.round || 0)) { state = data; if (data.me.is_host) history.replaceState(null, '', location.pathname + location.search); location.reload(); return }
    const same = lastData === (lastData = JSON.stringify({ ...data, now: 0 })); state = data; offset = data.now - Date.now()
    if (!(quiet && same && view !== 'host')) render()
  }
  async function save(act, p, btn, say) {
    if (btn) btn.disabled = true
    saving++
    try {
      const data = await call(act, p)
      if (data.problem) { lost(); return false }
      apply(data); return true
    } catch (e) { if (say) say(e.message); else toast(e.message, true); return false }
    finally { saving--; if (btn) btn.disabled = false }
  }
  async function refresh() {
    if (!state || saving || document.hidden) return
    try { const data = await call('read'); if (!saving && data && !data.problem) apply(data, true) } catch (e) {}
    loadPhotos()
  }

  function showMissing(kind) {
    $('loading').hidden = true; $('join').hidden = true; $('invite').hidden = true; $('hostView').hidden = true; $('intro').hidden = true; $('scene').hidden = true; $('missing').hidden = false
    if (scene) scene.stop()
    $('signIn').hidden = kind === 'offline'; $('retry').hidden = kind !== 'offline'; $('toJoin').hidden = !party || kind === 'offline'
    if (kind === 'notfound') {
      if (store.get('nyeCode') === code) store.set('nyeCode', '')
      $('missingTitle').textContent = 'This invite link doesn’t work'
      $('missingText').textContent = 'Check you opened the whole link, or sign in with your name and PIN.'
    } else if (kind === 'offline') {
      $('missingTitle').textContent = 'Your invite didn’t load'
      $('missingText').textContent = 'Check your connection and try again.'
    } else if (kind === 'closed') {
      $('missingTitle').textContent = 'This link has been turned off'
      $('missingText').textContent = 'Ask the person who sent it for a new one. If you’ve been in before, sign in with your name and PIN.'
    } else {
      $('missingTitle').textContent = 'Open your invite'
      $('missingText').textContent = 'Sign in with your name and PIN, or open the link you were sent.'
    }
  }
  // Their invite is gone (taken off the list, or the link was replaced). With the shared link they can start again.
  function lost() {
    if (!party) return showMissing('notfound')
    if (store.get('nyeCode') === code) store.set('nyeCode', '')
    code = ''; state = null; lastData = ''; view = 'invite'; introRun++; document.body.classList.remove('asking', 'intro-open', 'flying'); $('steps').hidden = true
    askName()
  }

  // ——— the link for everyone: type a name, then open the invite ———
  const NAME_LIMIT = 24
  let joinDraw = 0
  function drawJoinName() {
    const t = $('joinInput').value.replace(/\s+/g, ' ').trim(), n = ++joinDraw, left = NAME_LIMIT - $('joinInput').value.length
    $('joinName').classList.toggle('on', !!t); $('joinLeft').textContent = left > 6 ? '' : left === 1 ? '1 letter left' : left ? `${left} letters left` : `That’s the most that fits, ${NAME_LIMIT} letters`
    if (t) requestAnimationFrame(() => { if (n === joinDraw) Sparks.writeName($('joinCanvas'), t, true, 92) })
  }
  function askName() {
    $('loading').hidden = true; $('missing').hidden = true; $('invite').hidden = true; $('hostView').hidden = true; $('intro').hidden = true; $('scene').hidden = true
    if (scene) scene.stop(); Sparks.setQuiet(false)
    $('join').hidden = false; $('joinError').textContent = ''; drawJoinName(); loadScene()
    if (matchMedia('(pointer: fine)').matches) $('joinInput').focus({ preventScroll: true })
    post('nye_join', { party }).then(r => { if (!$('join').hidden && r && r.problem) deadParty(r.problem) }).catch(() => {})
  }
  function deadParty(problem) { party = ''; store.set('nyeParty', ''); showMissing(problem === 'closed' ? 'closed' : 'notfound') }
  $('joinInput').addEventListener('input', () => { $('joinError').textContent = ''; drawJoinName() })
  $('joinForm').addEventListener('submit', async e => {
    e.preventDefault(); const btn = $('joinForm').querySelector('button'), err = $('joinError'), who = $('joinInput').value.replace(/\s+/g, ' ').trim()
    err.textContent = ''; if (btn.disabled) return
    const say = t => { err.textContent = t; $('joinInput').focus() }
    if (!who) return say('Type your name.')
    btn.disabled = true
    try {
      const r = await post('nye_join', { party, who })
      if (r.code) { code = r.code; store.set('nyeCode', code); stay(); $('joinInput').blur(); $('join').hidden = true; $('loading').hidden = false; scrollTo(0, 0); await start() }
      else if (r.problem === 'taken') say(`Someone called ${who} is already on the list. Add your last name or an initial. If that’s you, use the link you were sent, or sign in with your PIN.`)
      else if (r.problem === 'name') say('Type your name using letters.')
      else if (r.problem === 'long') say(`Keep it to ${NAME_LIMIT} letters.`)
      else if (r.problem === 'busy') say('Lots of people are joining right now. Try again in a few minutes.')
      else deadParty(r.problem)
    } catch (x) { err.textContent = x.message }
    btn.disabled = false
  })
  $('joinSignIn').onclick = () => { showMissing('signin'); $('siName').value = $('joinInput').value; $('siName').focus() }
  $('toJoin').onclick = askName

  // ——— intro ———
  function alreadyLine(names) {
    if (names.length === 1) return `${names[0]} has already said yes.`
    if (names.length <= 3) return `${listNames(names)} have already said yes.`
    return `${names[0]}, ${names[1]} and ${names.length - 2} others have already said yes.`
  }
  function introSteps() {
    const s = state, me = s.me, name = myName(), start = s.event.starts_at
    const hosts = (s.hosts || []).map(first)
    const steps = [{ kind: 'name' }]
    if (me.is_host) {
      const others = hosts.filter(h => h !== name)
      steps.push({ text: others.length ? `You’re hosting New Year’s Eve with ${listNames(others)}.` : 'You’re hosting New Year’s Eve.' })
      if (me.note) steps.push({ text: me.note, note: true })
      steps.push({ text: `${fmtDay(start)}, from ${fmtTime(start)}.` })
      const yes = s.crowd.filter(c => !c.host && c.status === 'yes').length
      steps.push({ text: !s.counts.invited ? 'Nobody’s on the guest list yet.' : `${s.counts.invited} guests invited. ${yes ? yes + ' said yes so far.' : 'No replies yet.'}` })
      steps.push({ text: 'Send the invites from Host tools at the bottom of the page.' })
    } else {
      steps.push({ text: `${listNames(hosts)} ${hosts.length > 1 ? 'are' : 'is'} hosting New Year’s Eve in ${suburb(s.event.address)}, and you’re invited.` })
      if (me.note) steps.push({ text: me.note, note: true })
      steps.push({ text: `${fmtDay(start)}, from ${fmtTime(start)}.` })
      if (me.status === 'yes') steps.push({ text: 'You’ve already said yes.' })
      else if (me.status === 'maybe') steps.push({ text: 'You’re down as a maybe.' })
      else if (me.status === 'no') steps.push({ text: 'You said you can’t make it. You can still change that.' })
      const yes = s.crowd.filter(c => !c.host && !c.me && c.status === 'yes').map(c => nick(c))
      if (yes.length) steps.push({ text: alreadyLine(yes) })
    }
    return steps
  }

  let introRun = 0, advanceNow = null
  const readMs = t => Math.min(2800, Math.max(1400, 700 + t.length * 30))
  function hold(ms) {
    return new Promise(r => {
      const done = () => { clearTimeout(timer); if (advanceNow === done) advanceNow = null; r() }
      const timer = setTimeout(done, ms); advanceNow = done
    })
  }
  async function fade(node, from, to, ms, lift = 10) {
    node.getAnimations().forEach(a => a.cancel())
    if (Sparks.reduce) { node.style.opacity = to; return }
    const a = node.animate([
      { opacity: from, transform: from < to ? `translateY(${lift}px)` : 'none' },
      { opacity: to, transform: to < from ? `translateY(${-lift * 0.8}px)` : 'none' }
    ], { duration: ms, easing: 'ease', fill: 'forwards' })
    try { await a.finished } catch (e) {}
    node.style.opacity = to; a.cancel()
  }

  // ——— sound: what should be playing for what is on screen ———
  // On the night itself the party has its own music, so the page keeps to effects until midnight.
  function mood() {
    if (!state || Sound.place === 'flight' && document.body.classList.contains('flying')) return soundUI()
    const mid = nowMs() - Date.parse(state.event.midnight), ph = phase(), hush = ph === 'night' || (ph === 'after' && !peek && mid < 10 * 3600e3)
    Sound.at(!$('intro').hidden ? ($('gate').hidden ? 'name' : 'none') : view === 'host' || !$('missing').hidden ? 'host' : touring ? 'tour' : hush ? 'quiet' : !$('steps').hidden ? 'steps' : scrollY > innerHeight * .7 ? 'read' : 'home'); soundUI()
  }
  function soundUI() {
    const b = $('soundBtn'), want = Sound.on, live = Sound.playing, wake = want && !live
    b.hidden = !Sound.can || !state || view !== 'invite' || !$('gate').hidden || $('invite').hidden; b.setAttribute('aria-pressed', String(want)); $('soundText').textContent = wake ? 'Tap for sound' : ''; b.classList.toggle('wide', wake)
    b.classList.toggle('away', scrollY > 90 && $('intro').hidden && !touring); $('soundFoot').hidden = !Sound.can; $('soundFoot').textContent = want ? 'Turn sound off' : 'Turn sound on'
  }
  const flip = () => { if (Sound.on && Sound.playing) Sound.turnOff(); else { Sound.turnOn(); Sound.need('fx').then(() => setTimeout(() => Sound.fx('on', { g: .8 }), 60)) } mood() }
  $('soundBtn').onclick = e => { e.stopPropagation(); flip() }; $('soundFoot').onclick = flip; Sound.onChange(() => soundUI())
  let hiss = null
  Sparks.listen({ burst: (x, n) => { if (Math.random() < (n > 45 ? 1 : .6)) Sound.fx(Math.random() < .5 ? 'pop1' : 'pop2', { g: Math.min(.8, .22 + n / 200), p: x * .8, r: .85 + Math.random() * .4 }) }, write: on => { if (hiss) { hiss.stop(.5); hiss = null } if (on) hiss = Sound.fx('spark', { g: .5, loop: true }) } })
  // Every button answers. Choices that light up go up, choices that switch off go down.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button,a,input[type=checkbox]'); if (!b || b.disabled || b.id === 'soundBtn' || b.id === 'soundFoot' || b.id === 'gateOpen' || b.id === 'gateQuiet') return
    if (b.id === 'stepNext' || b.id === 'photoAdd') return Sound.fx('next', { g: .6 }); if (b.id === 'stepBack' || b.id === 'hostClose' || b.id === 'tourDone' || b.id === 'photoClose' || b.id === 'skip') return Sound.fx('back', { g: .6 })
    const was = b.type === 'checkbox' ? !b.checked : b.getAttribute('aria-pressed') === 'true', key = b.type === 'checkbox' || b.hasAttribute('aria-pressed')
    setTimeout(() => { const now = b.type === 'checkbox' ? b.checked : b.getAttribute('aria-pressed') === 'true'; Sound.fx(!key ? 'tap' : was && !now ? 'unpick' : 'pick', { g: key ? .55 : .7, r: key ? [1, 1.122, 1.335, .891][Math.random() * 4 | 0] : 1 }) })
  }, true)
  const boom = (x, party) => Sound.fx(['boom1', 'boom2', 'boom3'][Math.random() * 3 | 0], { g: party ? .5 : .16, p: x * .7, r: .9 + Math.random() * .2, when: party ? .15 : .7 })

  // ——— the house, and the flight to it ———
  const canDraw = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) } catch (e) { return false } })()
  function loadScene() {
    if (sceneReady) return sceneReady
    sceneReady = (async () => {
      if (!canDraw) return null
      try {
        if (!window.Journey) await new Promise((ok, no) => { const t = el('script'); t.src = 'journey.js?v=8'; t.onload = ok; t.onerror = no; document.head.append(t) })
        await document.fonts.load('800 88px Bricolage').catch(() => {})
        const j = await Journey.create($('house'), 'flight/', { still: Sparks.reduce })
        $('house').addEventListener('webglcontextlost', e => { e.preventDefault(); j.stop(); scene = null; document.body.classList.remove('scene-live', 'scene-on'); if (touring) closeTour(true) })
        j.onBoom = (x, party) => { if (!$('intro').hidden || view !== 'invite') return; boom(x, party) }
        scene = j; dressScene(); return j
      } catch (e) { return null }
    })()
    return sceneReady
  }
  function loadFlight() {
    if (!flightReady) flightReady = loadScene().then(async j => { if (!j || j.view.still) return false; await j.loadFlight(); return true }).catch(() => false)
    return flightReady
  }
  // One string light is on for each person coming; yours is the one that flares when you say yes.
  function dressScene() {
    if (!scene || !state) return
    const n = (String(state.event.address).match(/^\s*(?:\d+\/)?(\d+[a-z]?)\b/i) || [])[1]
    scene.setParty({ lit: +state.counts.heads || 0, number: n || '', me: state.me.status === 'yes' && !state.me.is_host })
  }
  // Fit our house between the hero text and the address, whatever the screen or the length of the name
  let sceneH = 0
  function frameHouse() {
    if (!scene || view !== 'invite' || $('invite').hidden || touring) return
    const H = sceneH = $('scene').offsetHeight, asking = document.body.classList.contains('asking'); scene.view.melt = !asking
    if (asking) { const top = $('stepForm').offsetTop; if (H && top) scene.frameAt(Math.min(.2, 26 / H + .03), Math.max(.24, (top - 10) / H)); return }
    const end = ($('countdown').hidden ? $('whenLine') : $('countdown')).getBoundingClientRect().bottom + scrollY, card = $('place').getBoundingClientRect().top + scrollY
    if (H) scene.frameAt(Math.min(.62, Math.max(.28, (end + 22) / H)), Math.min(.95, Math.max(.70, (card + 4) / H)))
  }
  function sceneOn() {
    if (document.body.classList.contains('scene-live')) return
    document.body.classList.add('scene-live'); setTimeout(() => { if (scene) document.body.classList.add('scene-on') }, 800)
  }
  function runScene(e) {
    if (!scene || scene.flying) return
    if (touring) { if (document.hidden) scene.stop(); else scene.start(); return }
    const asking = document.body.classList.contains('asking'), show = view === 'invite' && !document.hidden && !$('invite').hidden && (asking || scrollY < (sceneH || innerHeight) * .98)
    if (show) { if (!e || e.type !== 'scroll') frameHouse(); scene.view.scroll = scrollY / Math.max(1, innerHeight); scene.start(); sceneOn(); Sparks.setQuiet(true) }
    else scene.stop()
    if (view === 'host') Sparks.setQuiet(false)
  }
  addEventListener('scroll', runScene, { passive: true }); addEventListener('scroll', mood, { passive: true })
  document.addEventListener('visibilitychange', () => { if (document.hidden && scene && !scene.flying) scene.stop(); else runScene() })

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  function flightLines() {
    const s = state, me = s.me, name = myName(), hosts = (s.hosts || []).map(first), TL = Journey.TL
    const others = hosts.filter(h => h !== name), area = suburb(s.event.address)
    const lines = [{ at: TL.start + .5, to: TL.zoom - .4, text: 'The Milky Way' }, { at: TL.zoom - .15, to: TL.cutG[0] - .1, text: 'We’re about here' }, { at: TL.cutG[1], to: -.6, text: 'Our solar system' }]
    lines.push({ at: TL.lap[1] + .25, to: TL.dive[1] - .75, text: me.is_host ? (others.length ? `You’re hosting New Year’s Eve with ${listNames(others)}` : 'You’re hosting New Year’s Eve') : `${listNames(hosts)} ${hosts.length > 1 ? 'are' : 'is'} hosting New Year’s Eve` })
    lines.push({ at: TL.city[0] + .9, to: TL.street[0] + 1.9, text: me.is_host ? `at yours, in ${area}` : hosts.length > 1 ? `at their place in ${area}` : `at theirs in ${area}` })
    lines.push({ at: TL.street[0] + 3.1, to: 1e9, top: true, text: me.is_host ? `${s.counts.invited} guests invited` : 'and you’re invited' })
    return lines
  }

  async function playFlight(live) {
    const box = $('intro'), cap = $('caption'), month = $('month'), mName = $('monthName'), lines = flightLines(), TL = Journey.TL
    let shown = -1, mi = -1
    cap.textContent = ''; cap.className = 'caption'; month.hidden = false; month.classList.remove('on')
    landed = false; sceneOn(); document.body.classList.add('flying'); Sparks.setQuiet(true); box.classList.add('clear'); frameHouse()
    await scene.fly((t, rate) => {
      if (!live()) return
      Sound.flight(t, rate, TL.start, TL.end)
      const q = Math.min(1, Math.max(0, scene.lap(t))), m = Math.min(11, Math.floor(q * 12))
      month.classList.toggle('on', t > .25 && t < TL.lap[1] + .15)
      if (m !== mi) { mi = m; mName.textContent = MONTHS[m] }
      const i = lines.findIndex(l => t >= l.at && t < l.to)
      if (i !== shown) { shown = i; if (i < 0) cap.classList.remove('on'); else { cap.textContent = lines[i].text; cap.classList.toggle('top', !!lines[i].top); void cap.offsetWidth; cap.classList.add('on') } }
    })
    month.hidden = true
    if (!live()) return
    Sound.landed(false)
    await hold(700); if (!live()) return
    if (state.me.note) {
      cap.classList.remove('on'); await wait(260); if (!live()) return
      cap.textContent = state.me.note; cap.classList.add('top', 'note', 'on'); await hold(readMs(state.me.note) + 500); if (!live()) return
    }
    cap.classList.remove('on'); await wait(240)
  }

  // Phones only allow sound after a tap, so the invite is opened by hand. The flight loads behind it.
  function openGate(live, files, { top = 'You’ve got an invite', word = 'Open it', hush = 'Open without sound', sounds } = {}) {
    const g = $('gate'), box = $('intro'); $('gateTop').textContent = top; $('gateWord').textContent = word; $('gateQuiet').textContent = hush; if (!Sound.can) { $('gateEar').hidden = $('gateQuiet').hidden = true }
    Sound.preload(files, sounds); g.hidden = false; box.classList.add('gated'); $('gateOpen').focus({ preventScroll: true }); mood()
    return new Promise(r => {
      const go = loud => e => { e.stopPropagation(); if (g.hidden) return; if (loud && Sound.can) { Sound.turnOn(); Sound.need('fx').then(() => Sound.fx('open', { g: .9 })) } else if (Sound.on) Sound.turnOff(); else store.set('nyeSound', 'off'); const b = $('gateOpen').getBoundingClientRect(); g.hidden = true; box.classList.remove('gated'); box.focus({ preventScroll: true }); Sparks.burst(b.left + b.width / 2, b.top + b.height / 2, { n: 120, speed: 6.5 }); mood(); r() }
      $('gateOpen').onclick = go(true); $('gateQuiet').onclick = go(false)
    })
  }
  async function playIntro(again) {
    const token = ++introRun
    const box = $('intro'), line = $('introLine'), nameCv = $('introName')
    const live = () => token === introRun
    const flight = Sparks.reduce ? Promise.resolve(false) : loadFlight()
    line.style.opacity = 0; nameCv.style.opacity = 0; $('caption').className = 'caption'; $('caption').textContent = ''; $('month').hidden = true
    box.style.opacity = 1; box.classList.remove('clear'); box.hidden = false
    document.body.classList.add('intro-open')
    if (!again) { await openGate(live, flight, state.me.joined ? { top: `${myName()}, you’ve got an invite` } : {}); if (!live()) return; await Promise.all([wait(320), Promise.race([flight, wait(1500)])]); if (!live()) return } else box.focus({ preventScroll: true })
    mood(); nameCv.style.opacity = 1
    await Sparks.writeName(nameCv, myName()); if (!live()) return
    { const r = nameCv.getBoundingClientRect(), y = r.top + r.height / 2; [[.12, -.5], [.88, -.6], [.5, -1]].forEach(([x, up], i) => setTimeout(() => { if (live()) Sparks.burst(r.left + r.width * x, Math.max(60, y + r.height * up), { n: 80, speed: 5 }) }, i * 190)) }
    // give a slow connection a few more seconds under the glowing name, then carry on without the flight
    const ready = await Promise.race([Promise.all([flight, hold(500)]).then(r => r[0]), wait(9000).then(() => false)])
    if (!live()) return
    await fade(nameCv, 1, 0, 320, 0); if (!live()) return
    if (ready && scene) await playFlight(live)
    else for (const st of introSteps()) {
      if (st.kind === 'name') continue
      line.textContent = st.text; line.className = st.note ? 'note' : ''
      await fade(line, 0, 1, 380); if (!live()) return
      await hold(readMs(st.text)); if (!live()) return
      await fade(line, 1, 0, 260); if (!live()) return
    }
    if (live()) closeIntro()
  }

  function tillLine() {
    const ph = phase(); if (ph !== 'before') return ph === 'night' ? 'The party’s on' : 'Thanks for coming'
    const day = t => { const p = parts(t, { year: 'numeric', month: 'numeric', day: 'numeric' }); return Date.UTC(p.year, p.month - 1, p.day) / 864e5 }, n = day(state.event.starts_at) - day(new Date(nowMs()).toISOString())
    return n < 1 ? 'It’s tonight' : n === 1 ? 'It’s tomorrow' : `${n} days to go`
  }
  // Coming back: skip space, start above the terraces and drop to the door
  async function playReturn() {
    const token = ++introRun, live = () => token === introRun, box = $('intro'), cap = $('caption')
    $('introLine').style.opacity = 0; $('introName').style.opacity = 0; $('month').hidden = true; cap.className = 'caption'; cap.textContent = ''
    box.style.opacity = 1; box.classList.remove('clear'); box.hidden = false; document.body.classList.add('intro-open')
    // a tap first, so the sound is there before anything moves
    await openGate(live, loadScene(), { top: `${phase() === 'after' ? 'Happy New Year' : 'Welcome back'}, ${myName()}`, word: 'Come in', hush: 'Come in without sound', sounds: ['fx', 'party', 'night'] })
    if (!live()) return
    const j = await Promise.race([loadScene(), wait(5000).then(() => null)])
    if (!live()) return
    if (!j || j.view.still) return closeIntro()
    landed = false; sceneOn(); document.body.classList.add('flying'); Sparks.setQuiet(true); frameHouse()
    let shown = false
    const trip = scene.fly((t, rate) => { if (live()) Sound.flight(t, rate, Journey.TL.start, Journey.TL.end); if (live() && !shown && t > Journey.TL.cutB[1] + .5) { shown = true; cap.textContent = tillLine(); void cap.offsetWidth; cap.classList.add('on') } if (shown && t > Journey.TL.end - 1.1) cap.classList.remove('on') }, true)
    box.classList.add('clear'); Sound.fx('glide', { g: .7 }); await trip
    if (live()) { Sound.landed(false); closeIntro() }
  }

  async function closeIntro() {
    introRun++
    if (advanceNow) advanceNow()
    store.set(mark('nyeIntro2'), '1')
    const box = $('intro')
    if (box.hidden) return
    const flew = !landed; landed = true
    if (scene && scene.flying) { scene.land(); Sound.landed(true) }
    $('gate').hidden = true; box.classList.remove('gated')
    document.body.classList.remove('flying')
    $('month').hidden = true; $('caption').classList.remove('on')
    if (!flew) await fade(box, 1, 0, 450, 0)
    box.hidden = true; box.style.opacity = 1; box.classList.remove('clear')
    document.body.classList.remove('intro-open')
    runScene(); mood()
    if (view === 'invite') { $('heroTitle').focus({ preventScroll: true }); if (flew) Sparks.writeName($('nameCanvas'), myName(), false, NAME_MAX); askWhatsMissing() }
  }

  $('skip').addEventListener('click', e => { e.stopPropagation(); closeIntro() })
  $('intro').addEventListener('click', () => { if (!$('gate').hidden) return; if (scene && scene.flying) scene.hurry(); if (advanceNow) advanceNow() })
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('intro').hidden && $('gate').hidden) closeIntro() })
  $('replayIntro').onclick = () => { peek = ''; scrollTo(0, 0); render(); playIntro(true) }

  // ——— render: invite ———
  const FINE = 'Fine print: anything you or the people you bring break, stain or mess up on the night is on you. That means covering the cost, or the time, to clean, repair or replace it.'
  const fineText = () => { const t = state.event.settings.fine_print; return t == null ? FINE : t }
  const home = () => (location.host + location.pathname).replace(/\/(index\.html)?$/, '')
  function render() {
    const s = state, me = s.me, ev = s.event
    $('loading').hidden = true; $('missing').hidden = true
    $('invite').hidden = view !== 'invite'; $('hostView').hidden = view !== 'host'; $('scene').hidden = view !== 'invite'
    const hosts = (s.hosts || []).map(first)
    const name = myName()
    document.title = `${name}, you’re invited to New Year’s Eve`

    if (ev.announcement) {
      $('banner').hidden = false
      $('bannerFrom').textContent = (first(ev.announced_by) || hosts[0] || 'Host') + ':'
      $('bannerText').textContent = ev.announcement
      $('bannerWhen').textContent = ev.announced_at ? ago(ev.announced_at) : ''
    } else $('banner').hidden = true

    $('heroName').textContent = name + ', '
    const ph = phase(); layout(ph)
    $('heroLine').textContent = ph === 'after' ? 'Happy New Year' : ph === 'night' ? 'The party’s on' : me.is_host ? 'You’re hosting New Year’s Eve' : 'You’re invited to New Year’s Eve'
    if (ph === 'after') document.title = 'Happy New Year'
    if (wrote !== name && view === 'invite') { wrote = name; Sparks.writeName($('nameCanvas'), name, heroInstant, NAME_MAX).then(runScene) }
    $('whenLine').textContent = ph === 'after' ? ev.settings.thanks || `Thanks for seeing in ${nextYear()} with us.` : ph === 'night' ? `Started at ${fmtTime(ev.starts_at)}. Come on over.` : `${fmtDay(ev.starts_at)}, from ${fmtTime(ev.starts_at)}`
    $('countdown').hidden = ph === 'after'

    document.querySelectorAll('.choices button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === me.status)))
    const notes = {
      pending: '',
      yes: me.plus_count ? `See you and your +${me.plus_count} on the 31st. Your lights are on outside.` : 'See you on the 31st. Your light’s on outside.',
      maybe: 'Update this when you know.',
      no: 'Thanks for letting us know. You can change this any time.'
    }
    $('rsvpNote').textContent = notes[me.status] || ''
    const set = ev.settings, crew = me.plus_count === 1 ? 'one person' : `${me.plus_count} people`
    $('plusBox').hidden = !(me.status === 'yes' || me.status === 'maybe') || (!set.plus_ones && !me.plus_count)
    $('plusQ').textContent = me.plus_count ? `You’re bringing ${crew}${me.plus_names ? ': ' + me.plus_names : ''}.` : 'Bringing anyone? Bring as many people as you like.'
    $('plusChange').textContent = me.plus_count ? 'Change who you’re bringing' : 'Add people'
    $('finePrint').textContent = fineText(); $('finePrint').hidden = !fineText()
    $('accessText').textContent = me.has_pin ? `On any phone or computer, go to ${home()} and sign in with your name and PIN.` : `Set a PIN and you can sign in from any phone or computer at ${home()}, without your link.`
    $('pinSet').textContent = me.has_pin ? 'Change my PIN' : 'Set a PIN'
    $('signOut').textContent = `Not ${name}? Sign out`

    const where = String(ev.address).split(',').map(x => x.trim()).filter(Boolean)
    $('dWhere').textContent = where[0] || ''; $('dTown').textContent = where.slice(1).join(', ')
    $('directions').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ev.address)
    renderHere()
    $('plansText').textContent = { yes: 'You’re down as coming.', maybe: 'You’re down as a maybe.', no: 'You’re down as not coming.', pending: 'We haven’t heard from you yet.' }[me.status]
    $('plansChange').textContent = me.status === 'pending' ? 'Tell us if you’re coming' : 'Change my reply'
    renderRules(ev.info)

    renderFood(); renderSongs()

    if (Array.isArray(s.predictions)) {
      $('predForm').hidden = true; $('predReveal').hidden = false
      const ul = $('predList'); ul.replaceChildren()
      if (!s.predictions.length) ul.append(el('li', '', 'Nobody made a prediction.'))
      s.predictions.forEach((t, i) => { const li = el('li', '', t); li.style.animationDelay = (i * 0.12) + 's'; ul.append(li) })
    } else {
      $('predForm').hidden = false; $('predReveal').hidden = true
      if (document.activeElement !== $('predInput')) $('predInput').value = me.prediction || ''
      const n = s.counts.sealed
      $('sealedCount').textContent = n ? `${n} hidden so far` + (me.prediction ? ', including yours.' : '.') : ''
    }

    renderPeople()

    $('signature').textContent = listNames(hosts)
    $('hostOpen').hidden = !me.is_host
    if (view === 'host') renderHost()
    dressScene(); runScene()
  }

  // What the page is for changes through the night, so the order of its parts does too
  const ORDER = {
    before: ['rsvp', 'rules', 'groupBlock', 'here', 'guestList', 'foodBlock', 'songBlock', 'predBlock', 'accessBlock'],
    night: ['rules', 'songBlock', 'here', 'photoBlock', 'predBlock', 'foodBlock', 'guestList', 'plansBlock', 'groupBlock', 'accessBlock'],
    after: ['photoBlock', 'predBlock', 'groupBlock', 'accessBlock']
  }
  let laid = ''
  function layout(ph) {
    const show = ORDER[ph]
    if (laid !== ph) { laid = ph; for (const id of show) $('invite').insertBefore($(id), $('foot')); if (ph !== 'before') loadPhotos() }
    for (const id of new Set(Object.values(ORDER).flat())) $(id).hidden = !show.includes(id)
    if (state.me.is_host) $('rsvp').hidden = $('plansBlock').hidden = true
    if (!state.everyone) $('guestList').hidden = true
    const group = state.event.settings.group_link || ''; if (/^https:\/\//.test(group)) $('groupLink').href = group; else $('groupBlock').hidden = true
    mood(); $('peekBar').hidden = !peek; if (peek) $('peekText').textContent = peek === 'night' ? 'Preview: on the night' : 'Preview: after midnight'
  }

  // ——— getting here, and where to park ———
  const street = () => state.event.settings.street_name || 'Street parking'
  function places() {
    const x = state.event.settings, n = (String(state.event.address).match(/^\s*((?:\d+\/)?\d+[a-z]?)\b/i) || [])[1]
    return {
      house: [n ? `Number ${n}` : 'Our place', x.find_text || 'We’re at the back. Follow the lane all the way in and look for the party lights.'],
      bays: ['Visitor parking', x.bays_text || 'At the start of our road. There are only a few spots.'],
      street: [street(), x.street_text || 'Park on the main road and walk in.'],
      route: ['The walk in', 'Follow the lit path from the road to our gate.'],
      door: ['Outside our place', x.door_text || 'No parking out front. We only have one carport.']
    }
  }
  function renderHere() {
    const p = places(), row = k => { const li = el('li', k), i = el('i', '', k === 'door' ? '' : 'P'); i.setAttribute('aria-hidden', 'true'); const t = el('div'); t.append(el('b', '', p[k][0]), el('span', '', p[k][1])); li.append(i, t); return li }
    $('hereFind').textContent = p.house[1]; $('hereList').replaceChildren(row('bays'), row('street'), row('door'))
    for (const [id, k] of [['mapHouse', 'house'], ['mapBays', 'bays'], ['mapStreet', 'street'], ['tagHouse', 'house'], ['tagBays', 'bays'], ['tagStreet', 'street']]) $(id).textContent = p[k][0]
    $('hereMap').querySelector('.look').hidden = !canDraw; $('parkOpen').hidden = phase() === 'after'
  }

  let touring = false, tourRun = 0, tourBack = 0, pad = { x: 0, y: 0, w: 1, h: 1 }
  const tags = { house: 'tagHouse', bays: 'tagBays', street: 'tagStreet' }
  function placeTags() {
    const at = scene.tour.spots()
    for (const k in tags) { const [x, y, ok] = at[k], t = $(tags[k]), on = ok && x > -80 && x < pad.w + 80 && y > 20 && y < pad.h; t.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-100%)`; if (t.dataset.on !== String(on)) { t.dataset.on = on; t.style.opacity = on ? 1 : 0 } }
  }
  function setStop(k) { const [title, text] = places()[k]; $('tourTitle').textContent = title; $('tourText').textContent = text; for (const b of $('tourTabs').children) b.setAttribute('aria-pressed', String(b.dataset.stop === k)) }
  async function openTour() {
    const j = await loadScene()
    if (!j) { $('here').scrollIntoView({ behavior: Sparks.reduce ? 'auto' : 'smooth' }); return }
    if (touring || j.flying || view !== 'invite') return
    touring = true; tourBack = scrollY; const run = ++tourRun, live = () => touring && run === tourRun, go = async k => { setStop(k); Sound.fx('glide', { g: .55, r: .9 + Math.random() * .2 }); const ok = await j.tour.to(k); if (ok && live()) Sound.fx('ping', { g: .5 }); return ok && live() }
    document.body.classList.add('touring'); $('tour').hidden = false; scrollTo(0, 0); sceneOn(); Sparks.setQuiet(true); setStop('house')
    const r = $('scene').getBoundingClientRect(); pad = { x: r.left, y: r.top, w: r.width, h: r.height }
    const card = $('tourCard').getBoundingClientRect(); requestAnimationFrame(() => $('tour').classList.add('on'))
    $('tourHint').textContent = matchMedia('(pointer: coarse)').matches ? 'Drag to look around. Pinch to zoom.' : 'Drag to look around. Scroll to zoom.'
    mood(); Sound.fx('glide', { g: .8 }); j.tour.onMove(() => { placeTags(); Sound.hear(...j.tour.ear()) }); j.tour.open(card.width > innerWidth * .8 ? Math.max(0, (innerHeight - card.top) / innerHeight - .06) : 0); $('tourDone').focus({ preventScroll: true })
    if (j.view.still) { setStop('route'); j.tour.to('route'); placeTags(); return }
    await wait(3000); if (!live()) return
    for (const k of ['bays', 'street', 'route']) { if (!await go(k)) return; await wait(2800); if (!live()) return }
  }
  async function closeTour(now) {
    if (!touring) return
    tourRun++; $('tour').classList.remove('on'); const far = now || tourBack > innerHeight * .4
    Sound.fx('glide', { g: .5, r: 1.1 }); if (scene) { const home = scene.tour.close(far); if (!far) await home }
    touring = false; $('tour').hidden = true; document.body.classList.remove('touring'); scrollTo(0, tourBack); runScene(); mood(); $(tourBack > innerHeight * .4 ? 'hereMap' : 'parkOpen').focus({ preventScroll: true })
  }
  $('parkOpen').onclick = $('hereMap').onclick = openTour; $('tourDone').onclick = () => closeTour()
  for (const b of $('tourTabs').children) b.onclick = () => { const n = ++tourRun; setStop(b.dataset.stop); Sound.fx('glide', { g: .55 }); if (scene) scene.tour.to(b.dataset.stop).then(ok => { if (ok && n === tourRun) Sound.fx('ping', { g: .5 }) }) }
  {
    const pt = new Map(), box = $('tourPad'), mid = () => { let x = 0, y = 0; for (const [a, b] of pt.values()) { x += a; y += b } return [(x / pt.size - pad.x) / pad.w * 2 - 1, 1 - (y / pt.size - pad.y) / pad.h * 2] }
    const gap = () => { const [a, b] = [...pt.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) }; let was = 0
    const free = () => { tourRun++; for (const b of $('tourTabs').children) b.setAttribute('aria-pressed', 'false') }
    box.addEventListener('pointerdown', e => { if (!scene || pt.size > 1) return; box.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); tourRun++; if (pt.size === 2) was = gap(); scene.tour.grab(...mid()) })
    box.addEventListener('pointermove', e => { if (!scene || !pt.has(e.pointerId)) return; pt.set(e.pointerId, [e.clientX, e.clientY]); if (pt.size === 2) { const g = gap(); if (was) scene.tour.zoom(was / Math.max(g, 1)); was = g } else free(); scene.tour.drag(...mid()) })
    const up = e => { if (!scene || !pt.delete(e.pointerId)) return; was = 0; if (pt.size) scene.tour.grab(...mid()); else scene.tour.release() }
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up)
    box.addEventListener('wheel', e => { e.preventDefault(); tourRun++; if (scene) scene.tour.zoom(Math.exp(e.deltaY * .0012)) }, { passive: false })
    const keys = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
    $('tour').addEventListener('keydown', e => { if (e.key === 'Escape') return closeTour(); if (!scene) return; const k = keys[e.key]; if (k) { e.preventDefault(); free(); scene.tour.push(...k) } else if (e.key === '+' || e.key === '=') { free(); scene.tour.zoom(.85) } else if (e.key === '-') { free(); scene.tour.zoom(1.18) } })
    addEventListener('resize', () => { if (touring) requestAnimationFrame(() => { const r = $('scene').getBoundingClientRect(); pad = { x: r.left, y: r.top, w: r.width, h: r.height } }) })
  }

  // ——— photo wall ———
  const wall = { list: [], since: 0, busy: false, sending: 0 }
  async function photoCall(act = 'list', p = {}) {
    const r = await post('nye_photos', { c: code, act, p: { ...p, ...(wall.since ? { since: String(wall.since) } : {}) } })
    if (r && r.ids) { const known = new Map(wall.list.map(x => [x.id, x])); for (const x of r.photos) known.set(x.id, x); const before = wall.list.map(x => x.id).join(); wall.list = r.ids.map(id => known.get(id)).filter(Boolean); if (wall.list.length) wall.since = Math.max(wall.since, wall.list[0].at); wall.open = r.open; if (before !== wall.list.map(x => x.id).join() || !wall.drawn) drawWall() }
    return r
  }
  async function loadPhotos() { if (!state || wall.busy || phase() === 'before' || document.hidden) return; wall.busy = true; try { await photoCall() } catch (e) { if (!wall.drawn) drawWall() } wall.busy = false }
  function drawWall() {
    wall.drawn = true; const cols = [el('div'), el('div')], tall = [0, 0], wide = $('photoWall').clientWidth > 480 ? 3 : 2; while (cols.length < wide) { cols.push(el('div')); tall.push(0) }
    const hang = (node, h) => { const i = tall.indexOf(Math.min(...tall)); cols[i].append(node); tall[i] += h + .16 }
    for (let i = 0; i < wall.sending; i++) hang(el('div', 'hang wait', 'Adding…'), 1)
    wall.list.forEach((x, i) => { const b = el('button', 'hang'), im = el('img'), k = Math.min(1.5, Math.max(.6, x.h / x.w)); b.type = 'button'; im.src = 'data:image/jpeg;base64,' + x.thumb; im.alt = `Photo from ${x.mine ? 'you' : x.by}`; im.loading = 'lazy'; im.decoding = 'async'; im.style.aspectRatio = String(1 / k); b.append(im, el('span', '', x.mine ? 'You' : x.by)); b.onclick = () => showPhoto(i); hang(b, k) })
    $('photoWall').replaceChildren(...(wall.list.length || wall.sending ? cols : [el('p', 'none', 'No photos yet. Add the first one.')]))
  }
  // Shrink on the phone first: quick to send, and it leaves the location data behind
  async function shrink(file) {
    let img; try { img = await createImageBitmap(file, { imageOrientation: 'from-image' }) } catch (e) { img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('That file isn’t a photo we can use.')); i.src = URL.createObjectURL(file) }) }
    const W = img.width, H = img.height, make = (max, q, cap) => { const c = el('canvas'); for (let i = 0; i < 6; i++) { const k = Math.min(1, max / Math.max(W, H)); c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); const t = c.toDataURL('image/jpeg', q).split(',')[1]; if (t.length <= cap) return { t, w: c.width, h: c.height }; max *= .8; q -= .06 } throw new Error('That photo is too big. Try another.') }
    const full = make(1500, .82, 690000), small = make(440, .74, 58000); if (img.close) img.close(); return { pic: full.t, thumb: small.t, w: String(full.w), h: String(full.h) }
  }
  $('photoAdd').onclick = () => $('photoFile').click()
  $('photoFile').onchange = async () => {
    const files = [...$('photoFile').files].slice(0, 10); $('photoFile').value = ''; if (!files.length) return
    wall.sending = files.length; drawWall(); let n = 0, bad = ''
    for (const f of files) { try { const p = await shrink(f); wall.sending--; await photoCall('add', p); n++; Sound.fx('shutter', { g: .8 }) } catch (e) { wall.sending = Math.max(0, wall.sending - (bad ? 0 : 1)); bad = e.message } }
    wall.sending = 0; drawWall(); if (bad) toast(bad, true); else { toast(n === 1 ? 'Your photo’s up' : `${n} photos are up`); Sparks.burstAt($('photoAdd'), { n: 50 }) }
  }
  let shown = -1
  async function showPhoto(i) {
    const x = wall.list[i]; if (!x) return
    shown = i; const v = $('photoView'), im = $('photoBig'), first1 = v.hidden; im.src = 'data:image/jpeg;base64,' + x.thumb; im.alt = `Photo from ${x.mine ? 'you' : x.by}`; im.width = x.w; im.height = x.h
    $('photoBy').textContent = `${x.mine ? 'You' : x.by}, ${ago(new Date(x.at).toISOString())}`; $('photoPrev').disabled = !i; $('photoNext').disabled = i >= wall.list.length - 1
    $('photoActs').replaceChildren(...(x.mine || state.me.is_host ? [twice('Take down', 'Tap again to take it down', async () => { try { await photoCall('remove', { id: x.id }); closePhoto(); toast('Photo taken down') } catch (e) { toast(e.message, true) } })] : []))
    v.hidden = false; document.body.classList.add('viewing'); if (first1) $('photoClose').focus({ preventScroll: true })
    try { if (!x.pic) x.pic = (await photoCall('get', { id: x.id })).pic; if (shown === i && !v.hidden && x.pic) { im.src = 'data:image/jpeg;base64,' + x.pic; const a = el('a', '', 'Save photo'); a.href = im.src; a.download = `new-year-${x.by.toLowerCase().replace(/[^a-z]/g, '')}-${i + 1}.jpg`; $('photoActs').prepend(a) } } catch (e) { if (shown === i) toast(e.message, true) }
  }
  function closePhoto() { $('photoView').hidden = true; document.body.classList.remove('viewing'); const b = $('photoWall').querySelectorAll('.hang:not(.wait)')[0]; if (b) $('photoAdd').focus({ preventScroll: true }); shown = -1 }
  $('photoClose').onclick = closePhoto; $('photoPrev').onclick = () => showPhoto(shown - 1); $('photoNext').onclick = () => showPhoto(shown + 1)
  $('photoView').addEventListener('keydown', e => { if (e.key === 'Escape') closePhoto(); if (e.key === 'ArrowLeft') showPhoto(shown - 1); if (e.key === 'ArrowRight') showPhoto(shown + 1) })
  { let x0 = null; $('photoView').addEventListener('pointerdown', e => { x0 = e.clientX }); $('photoView').addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 60) showPhoto(shown + (d < 0 ? 1 : -1)) }) }

  // Each rule gets a picture picked from its words
  const ICONS = {
    bottle: 'M10 2h4v4.2c0 .9.5 1.5 1.2 2.3.8.9 1.3 1.8 1.3 3V20a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8.500c0-1.200.5-2.100 1.300-3 .7-.8 1.200-1.400 1.200-2.300V2Zm-.5 11v4h5v-4h-5Z',
    no: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3c1.500 0 2.900.5 4.100 1.300L6.300 16.100A7 7 0 0 1 12 5Zm0 14a7 7 0 0 1-4.100-1.300l9.800-9.800A7 7 0 0 1 12 19Z',
    snack: 'M3 11h18a9 9 0 0 1-5 8.100V21H8v-1.900A9 9 0 0 1 3 11Zm3.200-1.500a3 3 0 0 1 3.300-3.300 3.500 3.500 0 0 1 6.300.6 2.600 2.600 0 0 1 2.300 2.700H6.200Z',
    star: 'M12 2l2.200 7.800L22 12l-7.800 2.200L12 22l-2.200-7.800L2 12l7.800-2.200L12 2Z'
  }
  function renderRules(info) {
    const rules = (info || []).map(t => infoText(t).trim().replace(/([^.])\.$/, '$1')).filter(Boolean)
    $('rules').hidden = !rules.length || phase() === 'after'
    $('infoList').replaceChildren(...rules.map(t => {
      const li = el('li'), key = /^no\b|don.t|not allowed/i.test(t) ? 'no' : /byo|drink|bottle/i.test(t) ? 'bottle' : /snack|food|plate|share/i.test(t) ? 'snack' : 'star'
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); path.setAttribute('d', ICONS[key]); svg.append(path)
      li.className = key; li.append(svg, el('span', '', /^byo$/i.test(t) ? 'BYO drinks' : t)); return li
    }))
  }

  // Everyone on the list and where they're at, for every guest to see
  const GROUPS = [['yes', 'Going'], ['maybe', 'Maybe'], ['no', 'Can’t make it'], ['pending', 'Yet to reply']]
  function renderPeople() {
    if (!state.everyone) return
    const s = state, all = s.everyone, by = k => all.filter(p => p.status === k), n = s.counts, bits = []
    if (n.heads) bits.push(`${n.heads} going`)
    if (n.maybe) bits.push(`${n.maybe} maybe`)
    if (n.no) bits.push(`${n.no} can’t make it`)
    if (n.pending) bits.push(`${n.pending} yet to reply`)
    $('crowdNote').textContent = bits.join(', ')
    const ul = $('crowdList'); ul.replaceChildren()
    for (const [key, label] of GROUPS) for (const p of by(key)) {
      const li = el('li', key + (p.me ? ' me' : '')), who = el('span', 'p-name', p.name)
      if (p.plus) who.append(el('span', 'plus-n', ` +${p.plus}`))
      if (p.me || p.host) who.append(el('span', 'tag', p.me ? ' (you)' : ' host'))
      li.append(el('i', 'bulb'), who, el('span', 'p-status', label)); li.firstChild.setAttribute('aria-hidden', 'true'); ul.append(li)
    }
  }

  const songsOf = t => String(t || '').split(' • ').map(x => x.trim()).filter(Boolean)
  function renderFood() {
    const me = state.me, rows = state.crowd.filter(c => c.snack && !c.me).map(c => ({ who: nick(c), what: picks(c.snack).join(', ') }))
    if (me.snack && me.status !== 'no') rows.unshift({ who: 'You', what: picks(me.snack).join(', '), mine: true })
    const d = dietLine(); $('dietNote').textContent = d ? `Allergies and diets to keep in mind: ${d}.` : ''; $('dietNote').hidden = !d
    $('dietChange').hidden = !coming(); $('dietChange').textContent = me.diet == null ? 'Tell us about allergies' : 'Change my allergies'
    fillList($('foodList'), rows)
    if (!rows.length) $('foodList').append(el('li', 'none', 'Nobody has picked their food yet.'))
    $('foodAdd').textContent = me.snack ? 'Change what you’re bringing' : 'Pick what you’re bringing'
    $('foodAdd').hidden = !coming()
  }
  const dietLine = () => (state.diets || []).map(x => `${x.n} ${x.t.toLowerCase()}`).join(', ')
  // Eras and genres are counted up; songs are listed one by one
  function tally(songs, mine) {
    const count = {}, list = []
    for (const x of songs) for (const t of songsOf(x.song)) { if (VIBES.has(t)) (count[t] = count[t] || []).push(x.who); else list.push({ who: x.who, what: t, mine: x.who === mine }) }
    return { vibes: Object.entries(count).sort((a, b) => b[1].length - a[1].length), list }
  }
  function drawVibes(ul, vibes) { ul.hidden = !vibes.length; ul.replaceChildren(...vibes.map(([t, who]) => { const li = el('li', '', t); li.append(el('b', '', who.length > 1 ? `×${who.length}` : '')); li.title = who.join(', '); li.setAttribute('aria-label', `${t}, asked for by ${listNames(who)}`); return li })) }
  function renderSongs() {
    const me = state.me, all = state.songs.filter(x => !x.me).map(x => ({ who: nick(x), song: x.song }))
    if (me.song && me.status !== 'no') all.unshift({ who: 'You', song: me.song })
    const { vibes, list } = tally(all, 'You')
    drawVibes($('vibeList'), vibes); fillList($('songList'), list)
    if (!list.length && !vibes.length) $('songList').append(el('li', 'none', 'No music requested yet.'))
    $('songAdd').textContent = me.song ? 'Change your music' : 'Request music'
    $('songAdd').hidden = !coming()
  }

  // ——— the questions after the intro ———
  const FOOD = ['Ham and cheese sandwiches', 'Sausage rolls', 'Pizzas', 'Chicken nibbles', 'Mini pies', 'Cheerios and sauce', 'Sliders', 'Dumplings', 'Sushi', 'Mini quiches', 'Wraps', 'Pasta salad', 'Potato salad', 'Cob loaf', 'Garlic bread', 'Cheese board', 'Pavlova']
  const DIETS = ['Vegetarian', 'Vegan', 'Gluten free', 'Dairy free', 'Halal', 'No pork', 'Nut allergy', 'Egg allergy', 'Shellfish allergy', 'Fish allergy', 'Sesame allergy']
  const dishesFor = plus => Math.min(8, Math.floor((plus + 3) / 3))   // one for every three people
  const ERAS = ['60s', '70s', '80s', '90s', '2000s', '2010s', 'Out right now']
  const GENRES = ['Kiwi classics', 'Drum and bass', 'House', 'Disco', 'Pop', 'Hip hop', 'R&B', 'Rock', 'Indie', 'Pop punk', 'Soul and funk', 'Reggae and dub', 'Garage', 'Techno', 'Trance', 'Afrobeats', 'Latin', 'Country', 'K-pop', 'Metal', 'Musicals', 'Guilty pleasures']
  const VIBES = new Set([...ERAS, ...GENRES])
  const SONGS = {
    'Kiwi': ['Slice of Heaven – Dave Dobbyn', 'Not Many – Scribe', 'How Bizarre – OMC', 'Bliss – Th’ Dudes', 'Why Does Love Do This to Me – The Exponents', 'Don’t Dream It’s Over – Crowded House', 'Don’t Forget Your Roots – Six60', 'Wandering Eye – Fat Freddy’s Drop', 'Green Light – Lorde'],
    'Singalongs': ['Mr. Brightside – The Killers', 'Dancing Queen – ABBA', 'Don’t Stop Me Now – Queen', 'Horses – Daryl Braithwaite', 'Livin’ on a Prayer – Bon Jovi', 'Sweet Caroline – Neil Diamond', 'Wonderwall – Oasis', 'Teenage Dirtbag – Wheatus'],
    'Dancefloor': ['Murder on the Dancefloor – Sophie Ellis-Bextor', 'September – Earth, Wind & Fire', 'I Wanna Dance with Somebody – Whitney Houston', 'One More Time – Daft Punk', 'Levels – Avicii', 'Freed from Desire – Gala', 'Rhythm Is a Dancer – Snap!', 'Insomnia – Faithless'],
    'Hip hop and R&B': ['Yeah! – Usher', 'Hey Ya! – OutKast', 'Crazy in Love – Beyoncé', 'No Scrubs – TLC', 'In da Club – 50 Cent', 'Low – Flo Rida', 'Promiscuous – Nelly Furtado', 'Not Like Us – Kendrick Lamar'],
    'Drum and bass': ['Afterglow – Wilkinson', 'Baddadan – Chase & Status', 'Tarantula – Pendulum', 'Solar System – Sub Focus', 'Desire – Sub Focus and Dimension'],
    'Newer': ['Pink Pony Club – Chappell Roan', 'Espresso – Sabrina Carpenter', 'Birds of a Feather – Billie Eilish', 'Padam Padam – Kylie Minogue', 'Levitating – Dua Lipa', 'APT. – Rosé and Bruno Mars', 'Abracadabra – Lady Gaga']
  }
  const LISTED = new Set([...VIBES, ...Object.values(SONGS).flat()])
  const MAX_SONGS = 5
  // Nibbles don't count as food. The database applies the same test, so keep the two word lists matching.
  const words = t => new Set(t.split(' '))
  const DIPS = words('chip chips crisps crisp dip dips hummus salsa guac guacamole tzatziki doritos bluebird pringles eta twisties cheezels corn tortilla')
  const NIBBLES = words('popcorn nuts nut peanuts cashews almonds pretzels pretzel crackers cracker lollies lolly candy sweets chocolate chocolates gum snack snacks nibbles ice beer beers wine wines cider rtd rtds vodka gin rum whiskey tequila drink drinks alcohol booze soda coke water juice myself me vibes nothing none nada idk tbc tba dunno unsure something anything whatever food stuff surprise no yes maybe na napkin napkins plate plates cup cups cutlery straws sauce sauces gravy ketchup mayo butter lemon lemons limes jelly jello shots spirits champagne prosecco bubbles lemonade mixers mixer mum mums dad boyfriend girlfriend partner husband wife friend friends dog cat mate mates money cash love hugs laughs appetite personality presence smile gift present speaker games cards later test asdf asdfgh lol haha hungry')
  const FLAVOURS = words('potato kumara onion kiwi french sour cream cheese cheesy cheddar spinach beetroot garlic chilli sweet salt salted sea vinegar chicken ready lightly mexican chives chive herb herbs avocado bean beans lime reduced')
  const FILLERS = words('a an the some and with of or my our for in to more just few lot lots bit big bag bags pack packs packet packets bowl bowls box boxes homemade nice good plain mixed assorted i will ill bring bringing get probably')
  function foodProblem(t) {
    const all = (String(t).toLowerCase().replace(/[’']/g, '').match(/\p{L}+/gu) || []).filter(w => !FILLERS.has(w))
    if (all.join('').length < 3) return 'Tell us what food you’re bringing.'
    const dippy = all.some(w => DIPS.has(w))
    return all.some(w => !DIPS.has(w) && !NIBBLES.has(w) && !(dippy && FLAVOURS.has(w))) ? '' : 'That won’t fill people up. Pick something like sandwiches or sausage rolls.'
  }

  const coming = () => state.me.status === 'yes' || state.me.status === 'maybe'
  // What this person still has to answer. Nobody who might come gets past without food and a song.
  function stillNeeded() {
    const me = state.me, set = state.event.settings, list = []
    if (phase() !== 'before' || me.status === 'no') return []
    if (!me.is_host && me.status === 'pending') list.push('rsvp')
    if (!me.is_host && !me.plus_asked && set.plus_ones) list.push('plus')
    if (set.ask_food && (!me.snack || (me.food_state !== 'set' && picks(me.snack).length < dishesFor(me.plus_count)))) list.push('food')
    if (set.ask_diet && me.diet == null) list.push('diet')
    if (set.ask_music && !songsOf(me.song).length) list.push('song')
    if (list.length && !me.has_pin && !me.is_host) list.push('pin')
    return list
  }
  let steps = [], at = 0, pick = {}, editingStep = false, stepsDone = null, leaving = false, cameFrom = 0
  function openSteps(list, edit) {
    if (!list.length) return Promise.resolve()
    const me = state.me
    steps = list; at = 0; editingStep = !!edit; leaving = false
    pick = { status: me.status, plus: me.plus_count, names: (me.plus_names || '').split(',').map(x => x.trim()), pin: '', tab: 'Eras', foods: picks(me.snack), other: '', diet: picks(me.diet).filter(x => DIETS.includes(x)), dietMore: picks(me.diet).filter(x => !DIETS.includes(x)).join(', '), dietNone: me.diet === '', songs: songsOf(me.song), song: '' }
    cameFrom = edit ? scrollY : 0; document.body.classList.add('asking'); $('steps').hidden = false; scrollTo(0, 0)
    drawStep(); mood(); Sound.fx('whoosh', { g: .3 }); requestAnimationFrame(() => { $('steps').classList.add('up'); runScene() })
    return new Promise(r => { stepsDone = r })
  }
  async function closeSteps() {
    if (leaving) return
    leaving = true; $('steps').classList.remove('up'); document.activeElement && document.activeElement.blur()
    await wait(Sparks.reduce ? 0 : 380)
    $('steps').hidden = true; document.body.classList.remove('asking'); $('stepForm').style.cssText = ''
    render(); mood(); if (cameFrom) scrollTo(0, cameFrom); if (stepsDone) { const d = stepsDone; stepsDone = null; d() }
  }
  function option(text, on, tap, small) {
    const b = el('button', 'opt', text); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); if (small) b.append(el('small', '', small)); b.onclick = tap; return b
  }
  const fail = t => { if (t) Sound.fx('bad', { g: .7 }); $('stepError').textContent = t || '' }
  function drawStep() {
    const key = steps[at], me = state.me, main = $('stepMain'), name = myName(), hint = $('stepHint'), next = $('stepNext')
    fail(''); main.replaceChildren(); next.hidden = false; next.disabled = false
    next.textContent = editingStep ? 'Save' : at === steps.length - 1 ? 'Done' : 'Continue'
    $('stepBack').style.visibility = at || editingStep ? 'visible' : 'hidden'; $('stepBack').textContent = editingStep ? 'Cancel' : 'Back'
    $('stepLater').style.visibility = !editingStep && (me.is_host || key === 'pin') ? 'visible' : 'hidden'; $('stepLater').textContent = key === 'pin' ? 'Skip' : 'Later'
    $('stepBulbs').replaceChildren(...(steps.length > 1 ? steps.map((_, i) => el('li', i <= at ? 'yes' : '')) : [])); for (const li of $('stepBulbs').children) li.append(el('i', 'bulb'))
    if (key === 'rsvp') {
      $('stepQ').textContent = `${name}, are you coming?`; hint.textContent = ''; next.hidden = true
      const row = el('div', 'opts tall'); for (const [k, t] of [['yes', 'I’m in'], ['maybe', 'Maybe'], ['no', 'Can’t make it']]) row.append(option(t, pick.status === k, () => { pick.status = k; go() })); main.append(row)
    } else if (key === 'plus') {
      $('stepQ').textContent = 'Bringing anyone?'; hint.textContent = 'Bring as many people as you like.'
      const bar = el('div', 'stepper big'), less = el('button', '', '−'), out = el('output'), more = el('button', '', '+'), names = el('div', 'names'); less.type = more.type = 'button'
      less.setAttribute('aria-label', 'One fewer person'); more.setAttribute('aria-label', 'One more person'); out.setAttribute('aria-live', 'polite')
      const redraw = () => {
        out.textContent = pick.plus ? `+${pick.plus}` : 'Just me'; less.disabled = !pick.plus; more.disabled = pick.plus >= 99
        while (names.children.length > pick.plus) names.lastChild.remove()
        while (names.children.length < Math.min(pick.plus, 20)) { const n = names.children.length, box = el('input'); box.maxLength = 30; box.autocomplete = 'off'; box.placeholder = `Person ${n + 1}’s name, if you know it`; box.setAttribute('aria-label', `Person ${n + 1}’s name`); box.value = pick.names[n] || ''; box.oninput = () => { pick.names[n] = box.value.replace(/,/g, ' ') }; names.append(box) }
      }
      less.onclick = () => { pick.plus = Math.max(0, pick.plus - 1); fail(''); redraw() }
      more.onclick = () => { if (!state.event.settings.plus_ones && pick.plus >= me.plus_count) return fail('The hosts aren’t taking more plus-ones right now.'); pick.plus++; redraw() }
      bar.append(less, out, more); main.append(bar, names); redraw()
    } else if (key === 'food') {
      const need = dishesFor(me.plus_count), many = need > 1, d = dietLine()
      $('stepQ').textContent = 'What food are you bringing?'
      hint.textContent = (me.food_state === 'redo' ? 'The hosts asked you to pick something else. ' : '') + (many ? `There are ${me.plus_count + 1} of you, so pick ${need} dishes.` : me.plus_count ? `There are ${me.plus_count + 1} of you, so bring plenty.` : 'Something filling to share.') + ' Chips and dip don’t count.' + (d ? ` Coming: ${d}.` : '')
      const taken = {}; for (const c of state.crowd) if (!c.me) for (const t of picks(c.snack)) taken[t.toLowerCase()] = nick(c)
      if (!many && pick.foods.length && !FOOD.includes(pick.foods[0])) { pick.other = pick.foods.join(' and '); pick.foods = [] }
      const mine = el('div', 'opts picked'), row = el('div', 'opts'), lab = el('div', 'field'), cap = el('label', '', many ? 'Or add your own' : 'Or something else'), line = el('div', 'inline'), box = el('input'), add = el('button', '', 'Add')
      cap.htmlFor = box.id = 'stepFood'; box.maxLength = 60; box.autocomplete = 'off'; box.enterKeyHint = 'next'; box.value = pick.other; box.placeholder = 'e.g. Lasagne'; add.type = 'button'; add.hidden = !many
      const own = () => pick.foods.filter(t => !FOOD.includes(t)), drop = t => { pick.foods = pick.foods.filter(x => x !== t) }
      const mark = () => {
        [...row.children].forEach((b, i) => b.setAttribute('aria-pressed', String(pick.foods.includes(FOOD[i]))))
        mine.hidden = !many || !own().length; mine.replaceChildren(...own().map(t => { const b = option(t, true, () => { drop(t); fail(''); mark() }); b.setAttribute('aria-label', `Remove ${t}`); return b }))
        if (many) next.textContent = pick.foods.length < need ? `${pick.foods.length} of ${need} picked` : editingStep ? 'Save' : at === steps.length - 1 ? 'Done' : 'Continue'
      }
      FOOD.forEach(t => row.append(option(t, false, () => { fail(''); if (pick.foods.includes(t)) drop(t); else if (!many) { pick.foods = [t]; pick.other = box.value = '' } else if (pick.foods.length >= 8) return fail('That’s plenty. Take one off to swap it.'); else pick.foods.push(t); mark() }, taken[t.toLowerCase()] && `${taken[t.toLowerCase()]} has this`)))
      // turns whatever is typed into a dish; false if it isn't one
      pick.putFood = () => { const t = box.value.replace(/•/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return true; const bad = foodProblem(t); if (bad) { fail(bad); box.focus(); box.scrollIntoView({ block: 'center' }); return false } if (!many) pick.foods = [t]; else { if (!pick.foods.some(x => x.toLowerCase() === t.toLowerCase())) pick.foods.push(t); box.value = pick.other = '' } fail(''); mark(); return true }
      add.onclick = () => { if (pick.putFood()) box.focus() }; box.addEventListener('keydown', e => { if (many && e.key === 'Enter' && box.value.trim()) { e.preventDefault(); pick.putFood() } })
      box.oninput = () => { pick.other = box.value; if (!many) { pick.foods = []; mark() } fail('') }
      line.append(box, add); lab.append(cap, line); main.append(mine, row, lab); mark()
    } else if (key === 'diet') {
      $('stepQ').textContent = 'Any allergies or diets?'; hint.textContent = `${me.plus_count ? 'For you and the people you’re bringing.' : 'So nobody gets caught out.'} The hosts see your name. Other guests only see the diet, not who.`
      const row = el('div', 'opts'), lab = el('label', 'field'), box = el('input'), none = option('None', pick.dietNone, () => { pick.dietNone = true; pick.diet = []; pick.dietMore = box.value = ''; fail(''); mark() })
      const mark = () => { none.setAttribute('aria-pressed', String(pick.dietNone)); [...row.children].slice(1).forEach((b, i) => b.setAttribute('aria-pressed', String(pick.diet.includes(DIETS[i])))) }
      row.append(none, ...DIETS.map(t => option(t, false, () => { pick.dietNone = false; pick.diet = pick.diet.includes(t) ? pick.diet.filter(x => x !== t) : [...pick.diet, t]; fail(''); mark() })))
      box.id = 'stepDiet'; box.maxLength = 58; box.autocomplete = 'off'; box.placeholder = 'e.g. Kiwifruit'; box.value = pick.dietMore; box.oninput = () => { pick.dietMore = box.value; if (box.value.trim()) pick.dietNone = false; fail(''); mark() }
      lab.append(el('span', '', 'Anything else? Only the hosts see this.'), box); main.append(row, lab); mark()
    } else if (key === 'song') {
      $('stepQ').textContent = 'What should we play?'; hint.textContent = `Pick up to ${MAX_SONGS}. Mix eras, genres and songs.`
      const mine = el('div', 'opts picked'), tabs = el('div', 'tabs'), list = el('div'), lab = el('div', 'field'), line = el('div', 'inline'), box = el('input'), add = el('button', '', 'Add'), cap = el('label', '', 'Or add your own')
      box.id = 'stepSong'; cap.htmlFor = 'stepSong'; box.maxLength = 80; box.autocomplete = 'off'; box.placeholder = 'Song – artist'; box.value = pick.song; add.type = 'button'
      const full = () => { fail(`That’s your ${MAX_SONGS}. Take one off to swap it.`) }, has = t => pick.songs.includes(t), drop = t => { pick.songs = pick.songs.filter(x => x !== t) }
      const toggle = t => { fail(''); if (has(t)) drop(t); else if (pick.songs.length >= MAX_SONGS) return full(); else pick.songs.push(t); redraw() }
      const chip = t => { const [a, by] = t.split(' – '), b = option(LISTED.has(t) ? a : t, has(t), () => toggle(t), LISTED.has(t) ? by : ''); b.dataset.t = t; return b }
      const show = tab => {
        pick.tab = tab; for (const b of tabs.children) b.setAttribute('aria-pressed', String(b.textContent === tab))
        if (tab === 'Songs') list.replaceChildren(...Object.entries(SONGS).map(([g, ts]) => { const d = el('div', 'group'), o = el('div', 'opts'); o.append(...ts.map(chip)); d.append(el('h3', '', g), o); return d }))
        else { const o = el('div', 'opts'); o.append(...(tab === 'Eras' ? ERAS : GENRES).map(chip)); list.replaceChildren(o) }
      }
      const redraw = () => {
        mine.hidden = !pick.songs.length
        mine.replaceChildren(...pick.songs.map(t => { const b = option(t.split(' – ')[0], true, () => { drop(t); fail(''); redraw() }); b.setAttribute('aria-label', `Remove ${t}`); return b }))
        for (const b of list.querySelectorAll('.opt')) b.setAttribute('aria-pressed', String(has(b.dataset.t)))
      }
      for (const t of ['Eras', 'Genres', 'Songs']) { const b = el('button', '', t); b.type = 'button'; b.onclick = () => show(t); tabs.append(b) }
      const put = () => { const t = box.value.replace(/•/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return true; if (t.length < 2) { fail('Type a song, artist or genre.'); return false } if (pick.songs.some(x => x.toLowerCase() === t.toLowerCase())) { box.value = pick.song = ''; return true } if (pick.songs.length >= MAX_SONGS) { full(); return false } pick.songs.push(t); box.value = pick.song = ''; fail(''); redraw(); return true }
      pick.put = put; add.onclick = () => { put(); box.focus() }
      box.oninput = () => { pick.song = box.value; fail('') }; box.addEventListener('keydown', e => { if (e.key === 'Enter' && box.value.trim()) { e.preventDefault(); put() } })
      line.append(box, add); lab.append(cap, line); main.append(mine, tabs, list, lab); show(pick.tab); redraw()
    } else {
      $('stepQ').textContent = me.has_pin ? 'Change your PIN' : 'Set a PIN'; hint.textContent = `${me.joined ? 'So you can get back to your invite on another phone.' : 'So you can open your invite without the link.'} Use ${me.is_host ? 'at least 6' : '4 or more'} numbers, but not your bank PIN.`
      const lab = el('label', 'field'), box = el('input', 'pin'); box.id = 'stepPin'; box.inputMode = 'numeric'; box.maxLength = 8; box.autocomplete = 'new-password'; box.value = pick.pin; box.oninput = () => { box.value = pick.pin = box.value.replace(/\D/g, ''); fail('') }
      lab.append(el('span', '', 'Your PIN'), box); main.append(lab, el('p', 'hint', `Then sign in as ${me.name} at ${home()}`))
    }
    $('stepBody').scrollTop = 0; $('stepBody').classList.remove('in'); void $('stepBody').offsetWidth; $('stepBody').classList.add('in')
    $('stepQ').focus({ preventScroll: true }); runScene()
  }
  // Check the answer, save it straight away, then move on
  async function go() {
    const key = steps[at], next = $('stepNext'); fail('')
    let p
    const names = pick.names.slice(0, pick.plus).map(x => x.trim()).filter(Boolean).join(', ')
    if (key === 'rsvp') p = { status: pick.status, plus_count: pick.plus, plus_names: names }
    else if (key === 'plus') p = { status: state.me.status, plus_count: pick.plus, plus_names: names, plus_done: true }
    else if (key === 'pin') { if (pick.pin.length < (state.me.is_host ? 6 : 4)) return fail(`Use at least ${state.me.is_host ? 6 : 4} numbers.`); p = { pin: pick.pin } }
    else if (key === 'food') {
      const need = dishesFor(state.me.plus_count); if (!pick.putFood()) return
      if (!pick.foods.length) return fail('Pick one, or type your own.')
      if (pick.foods.length < need) return fail(`Pick ${need - pick.foods.length} more. There are ${state.me.plus_count + 1} of you.`)
      p = { snack: pick.foods.join(' • ') }
    } else if (key === 'diet') {
      const more = pick.dietMore.replace(/•/g, ' ').trim(); if (!pick.dietNone && !pick.diet.length && !more) return fail('Pick any that apply, or None.')
      p = { diet: [...pick.diet, more].filter(Boolean).join(' • ') }
    } else {
      if (!pick.put()) return
      if (!pick.songs.length) return fail('Pick at least one.')
      p = { song: pick.songs.join(' • ') }
    }
    next.disabled = true; $('stepForm').classList.add('busy')
    const wasIn = state.me.status === 'yes', ok = await save(key === 'pin' ? 'pin' : 'save', p, null, fail)
    next.disabled = false; $('stepForm').classList.remove('busy'); if (!ok) return
    if (key === 'rsvp' && pick.status === 'no') { steps = ['rsvp']; toast('Thanks for letting us know.'); return closeSteps() }
    if (key === 'rsvp' && pick.status === 'yes' && !wasIn) Sparks.burst(innerWidth / 2, innerHeight * .22, { n: 90 })
    // more people means more dishes
    if (key === 'plus' && state.event.settings.ask_food && phase() === 'before' && picks(state.me.snack).length < dishesFor(state.me.plus_count) && !steps.includes('food')) { steps = [...steps, 'food']; editingStep = false }
    if (at < steps.length - 1) { at++; drawStep(); return }
    finish(key)
  }
  async function finish(key) {
    const edit = editingStep; await closeSteps()
    toast(edit ? (key === 'pin' ? 'PIN saved. Sign in with it any time.' : 'Saved') : state.me.is_host ? 'All set' : state.me.status === 'yes' ? 'You’re on the list. Your light’s on outside.' : 'Saved. Update us when you know.')
    if (!edit && state.me.status === 'yes') Sparks.burst(innerWidth / 2, innerHeight * .45, { n: 110, speed: 6 })
    // new guests get shown where to park, once
    if (!edit && !state.me.is_host && coming() && !store.get(mark('nyePark'))) { store.set(mark('nyePark'), '1'); await wait(2000); if (scene && !scene.view.still && scrollY < 60 && $('steps').hidden && $('intro').hidden) openTour() }
  }
  $('stepForm').addEventListener('submit', e => { e.preventDefault(); if (steps[at] !== 'rsvp') go() })
  $('stepBack').onclick = () => { if (editingStep) return closeSteps(); if (at) { at--; drawStep() } }
  $('stepLater').onclick = () => { if (steps[at] === 'pin') return finish('pin'); store.set(mark('nyeLater'), '1'); closeSteps() }
  $('foodAdd').onclick = () => openSteps(['food'], true)
  $('songAdd').onclick = () => openSteps(['song'], true)
  $('dietChange').onclick = () => openSteps(['diet'], true)
  $('plansChange').onclick = () => openSteps(['rsvp'], true)
  $('plusChange').onclick = () => openSteps(['plus'], true)
  $('pinSet').onclick = () => openSteps(['pin'], true)
  $('linkCopy').onclick = async () => toast(await copy(link(code)) ? 'Your link is copied' : 'Couldn’t copy. Try again.')
  $('signOut').onclick = () => { store.set('nyeCode', ''); location.href = location.pathname + (party ? '?p=' + party : '') }
  $('signIn').addEventListener('submit', async e => {
    e.preventDefault(); const btn = $('signIn').querySelector('button'), err = $('siError'); err.textContent = ''; btn.disabled = true
    try {
      const r = await post('nye_sign_in', { who: $('siName').value, pin: $('siPin').value.trim() })
      if (r.code) { code = r.code; store.set('nyeCode', code); stay(); $('siPin').value = ''; $('missing').hidden = true; $('loading').hidden = false; loadScene(); start() }
      else err.textContent = r.problem === 'locked' ? 'Too many wrong tries. Wait 15 minutes, use your link, or ask a host to clear your PIN.' : 'That name and PIN don’t match. Use your name the way it’s written on your invite.'
    } catch (x) { err.textContent = x.message }
    btn.disabled = false
  })
  // Keep the sheet above the on-screen keyboard
  if (window.visualViewport) { const fit = () => { if ($('steps').hidden) return; const v = visualViewport, kb = Math.max(0, innerHeight - v.height - v.offsetTop); $('stepForm').style.bottom = kb + 'px'; $('stepForm').style.maxHeight = kb > 80 ? v.height - 8 + 'px' : '' }; visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit) }
  const askWhatsMissing = () => { const need = stillNeeded(); if (need.length && view === 'invite' && !(state.me.is_host && store.get(mark('nyeLater')))) return openSteps(need) }

  function fillList(ul, rows, onRemove) {
    ul.replaceChildren()
    for (const r of rows) {
      const li = el('li', r.mine ? 'mine' : '')
      li.append(el('span', 'who', r.who), el('span', 'what', r.what))
      if (r.mine && onRemove) { const x = el('button', 'x', 'Remove'); x.type = 'button'; x.onclick = () => onRemove(); li.append(x) }
      ul.append(li)
    }
  }

  // ——— render: host ———
  const replyLabel = { pending: 'No reply', yes: 'Coming', maybe: 'Maybe', no: 'Can’t come' }
  let hostTab = 'guests', filter = 'all'
  const hasFood = x => x.snack || !(x.status === 'yes' || x.status === 'maybe')
  const FILTERS = [['all', 'Everyone', () => true], ['yes', 'Coming', x => x.status === 'yes'], ['maybe', 'Maybe', x => x.status === 'maybe'], ['pending', 'No reply', x => x.status === 'pending'], ['no', 'Can’t come', x => x.status === 'no'], ['nofood', 'No food picked', x => !hasFood(x)], ['check', 'Food to check', x => x.food_state === 'check'], ['joined', 'Joined by link', x => x.joined]]
  const SWITCHES = [['replies_open', 'Replies are open', 'Guests can say whether they’re coming. Turn off to lock in numbers.'], ['plus_ones', 'Plus-ones are open', 'Guests can add as many people as they like. Turn off to stop new ones.'], ['ask_food', 'Guests must pick food', 'They choose before they see the invite.'], ['ask_diet', 'Guests are asked about allergies', 'They answer before they see the invite.'], ['ask_music', 'Guests must pick music', 'They choose before they see the invite.'], ['open_link', 'The link for anyone works', 'Turn off to stop new people joining. Everyone already on the list keeps their invite.'], ['list_open', 'Guests see everyone’s replies', 'Turn off and only hosts see the guest list.']]
  function renderHost() {
    const s = state, g = s.guests || [], k = s.counts, set = s.event.settings
    const st = $('stats'); st.replaceChildren()
    const stat = (n, label, cls) => { const d = el('div', 'stat ' + (cls || '')); d.append(el('b', '', n), el('span', '', label)); st.append(d) }
    stat(k.heads, 'Coming', 'going'); stat(k.maybe, 'Maybe'); stat(k.pending, 'No reply'); stat(g.filter(x => x.status !== 'no').reduce((n, x) => n + picks(x.snack).length, 0), 'Dishes')
    const guests = g.filter(x => !x.is_host), opened = guests.filter(x => x.opened_at).length, plus = g.filter(x => x.status === 'yes').reduce((n, x) => n + x.plus_count, 0)
    st.append(el('p', 'wide', `Coming includes ${plus} plus-one${plus === 1 ? '' : 's'}. ${opened} of ${guests.length} guests have opened their invite.`))
    for (const b of $('hostTabs').children) { const on = b.dataset.tab === hostTab; b.setAttribute('aria-pressed', String(on)); $('tab-' + b.dataset.tab).hidden = !on }
    const look = g.filter(x => x.food_state === 'check' && x.snack && x.status !== 'no'); $('hostTabs').children[1].textContent = look.length ? `Food and music (${look.length})` : 'Food and music'
    renderChecks(look, g); renderShare()

    $('guestFilter').replaceChildren(...FILTERS.map(([key, label, test]) => { const n = g.filter(test).length; if (!n && key !== 'all' && key !== filter) return null; const b = option(`${label} ${n}`, filter === key, () => { filter = key; editing = null; renderHost() }); return b }).filter(Boolean))
    if (!editing && !typing($('guestRows'))) renderRows()

    const eaters = g.filter(x => x.snack && x.status !== 'no'), dishes = {}
    for (const x of eaters) for (const t of picks(x.snack)) { const key = t.toLowerCase(); (dishes[key] = dishes[key] || { what: t, who: [] }).who.push(nick(x)) }
    const nd = eaters.reduce((n, x) => n + picks(x.snack).length, 0)
    $('hostFoodQ').textContent = `${nd} ${nd === 1 ? 'dish' : 'dishes'} for ${k.heads} ${k.heads === 1 ? 'person' : 'people'}`
    $('hostFood').replaceChildren(...Object.values(dishes).sort((a, b) => b.who.length - a.who.length).map(d => { const li = el('li'); li.append(el('span', 'what', d.what), el('span', d.who.length > 1 ? 'who twice' : 'who', listNames(d.who))); return li }))
    if (!eaters.length) $('hostFood').append(el('li', 'none', 'Nobody has picked food yet.'))
    const none = g.filter(x => !hasFood(x)).map(x => nick(x)); $('hostFoodMissing').textContent = none.length ? `Still to pick: ${listNames(none)}.` : ''
    const m = tally(s.songs.map(x => ({ who: nick(x), song: x.song }))); drawVibes($('hostVibes'), m.vibes); fillList($('hostSongs'), m.list)
    if (!m.list.length && !m.vibes.length) $('hostSongs').append(el('li', 'none', 'No music requested yet.'))
    const n = k.sealed
    $('hostSealed').textContent = Array.isArray(s.predictions) ? `${s.predictions.length} ${s.predictions.length === 1 ? 'prediction is' : 'predictions are'} showing on the invite.` : n ? `${n} ${n === 1 ? 'prediction is' : 'predictions are'} hidden until midnight, from hosts too.` : 'None yet. They stay hidden until midnight, from hosts too.'

    if (document.activeElement !== $('annInput')) $('annInput').value = s.event.announcement || ''
    $('annClear').hidden = !s.event.announcement
    if (!$('switches').contains(document.activeElement) || !$('switches').children.length || !saving) $('switches').replaceChildren(...SWITCHES.map(([key, title, text]) => {
      const lab = el('label', 'switch'), words = el('span'), box = el('input'); box.type = 'checkbox'; box.setAttribute('role', 'switch'); box.id = 'sw-' + key; box.checked = set[key]
      box.onchange = async () => { const on = box.checked; if (await save('host_event', { settings: { [key]: on } }, box)) toast(on ? 'Turned on' : 'Turned off'); else box.checked = !on; const again = $('sw-' + key); if (again) again.focus({ preventScroll: true }) }
      words.append(el('b', '', title), el('small', '', text)); lab.append(words, box); return lab
    }))
    if (!detailsDirty) {
      const ev = s.event
      $('fAddress').value = ev.address; $('fStart').value = hhmm(ev.starts_at); $('fFine').value = fineText()
      for (const [id, k] of [['fFind', 'house'], ['fBays', 'bays'], ['fStreet', 'street'], ['fDoor', 'door']]) $(id).value = places()[k][1]
      $('fStreetName').value = ev.settings.street_name || ''; $('fThanks').value = ev.settings.thanks || `Thanks for seeing in ${nextYear()} with us.`
      $('fGroup').value = ev.settings.group_link || ''
    }
    if (!rulesDirty) { const info = (s.event.info || []).map(infoText).filter(Boolean); $('infoRows').replaceChildren(...info.map(ruleRow)); numberRules() }
  }

  function renderShare() {
    const on = state.event.settings.open_link
    $('shareText').textContent = on ? 'Send it to a group chat or post it. People type their name, then get their own invite and land on the guest list. Anyone who has it can see the address.' : 'It’s turned off, so nobody new can join. Turn it back on in Settings.'
    $('shareUrl').textContent = partyLink().replace(/^https?:\/\//, ''); $('shareUrl').hidden = $('shareSend').hidden = $('shareCopy').hidden = !on
    if (!$('shareNew')) { const b = twice('Replace link', 'Tap again. The old link stops working', async x => { if (await save('host_event', { new_party_link: 'true' }, x)) toast('New link made. The old one no longer works.') }); b.id = 'shareNew'; $('shareBtns').append(b) }
    $('shareNew').hidden = !on
  }

  // House rules: any number of them, each with its own row
  let rulesDirty = false
  function numberRules() { [...$('infoRows').children].forEach((li, i) => { li.querySelector('input').setAttribute('aria-label', `Rule ${i + 1}`); li.querySelector('button').setAttribute('aria-label', `Remove rule ${i + 1}`) }); $('rulesSave').disabled = !rulesDirty }
  function ruleRow(v) {
    const li = el('li'), box = el('input'), x = el('button', 'x', 'Remove'); box.maxLength = 160; box.value = v || ''; box.placeholder = 'e.g. Shoes off inside'; x.type = 'button'
    x.onclick = () => { const next = li.nextElementSibling || li.previousElementSibling; li.remove(); rulesDirty = true; numberRules(); (next ? next.querySelector('input') : $('ruleAdd')).focus({ preventScroll: true }) }
    li.append(box, x); return li
  }

  // Food people typed themselves, waiting for a host to look at it, and who can't eat what
  function renderChecks(look, g) {
    $('checkBlock').hidden = !look.length
    $('checkList').replaceChildren(...look.map(x => {
      const li = el('li'), t = el('div', 'dish'), row = el('div', 'btns'), yes = el('button', '', 'Looks good'); yes.type = 'button'; t.append(el('b', '', picks(x.snack).join(', ')), el('span', '', x.plus_count ? `${nick(x)} and ${x.plus_count} more` : nick(x)))
      yes.onclick = async () => { if (await save('host_update', { id: x.id, food_ok: 'true' }, yes)) toast(`${nick(x)}’s food is approved`) }
      row.append(yes, twice('Ask for something else', 'Tap again to clear it', async b => { if (await save('host_update', { id: x.id, food_redo: 'true' }, b)) toast(`${nick(x)} will be asked to pick again`) })); li.append(t, row); return li
    }))
    const fed = g.filter(x => x.diet && x.status !== 'no'), quiet = g.filter(x => x.diet == null && (x.status === 'yes' || x.status === 'maybe'))
    fillList($('hostDiet'), fed.map(x => ({ who: nick(x), what: picks(x.diet).join(', ') }))); if (!fed.length) $('hostDiet').append(el('li', 'none', 'Nothing to cook around so far.'))
    $('hostDietMissing').textContent = quiet.length ? `Not answered yet: ${listNames(quiet.map(x => nick(x)))}.` : ''
  }
  function guestRow(x) {
    const li = el('li', 'guest'), mine = x.id === state.me.id
    const top = el('div', 'g-top')
    top.append(el('span', 'g-name', mine ? `${x.name} (you)` : x.name))
    if (x.is_host) top.append(el('span', 'pill host', 'Host'))
    else top.append(el('span', 'pill ' + x.status, replyLabel[x.status]))
    li.append(top)
    const lines = []
    if (x.plus_count) lines.push(`Bringing ${x.plus_count}${x.plus_names ? ': ' + x.plus_names : ''}`)
    if (x.snack) lines.push('Food: ' + picks(x.snack).join(', ') + (x.food_state === 'check' ? ' (to check)' : ''))
    if (x.diet) lines.push('Allergies and diets: ' + picks(x.diet).join(', '))
    if (x.song) lines.push('Music: ' + songsOf(x.song).map(t => t.split(' – ')[0]).join(', '))
    if (x.note) lines.push('Intro line: ' + x.note)
    const m = el('p', 'g-meta'); lines.forEach(t => m.append(t, el('br')))
    if (!x.is_host) m.append(el('span', x.opened_at ? 'seen' : '', x.opened_at ? 'Opened ' + ago(x.opened_at) : 'Not opened yet'))
    if (x.joined) m.append(el('span', '', ', joined by link'))
    if (x.pin_locked) m.append(el('span', 'locked', ' PIN locked after wrong tries'))
    if (m.childNodes.length) li.append(m)

    const act = el('div', 'g-actions'), chase = x.opened_at && !x.is_host && (x.status === 'pending' || !hasFood(x))
    if (!mine) { const b = el('button', 'send', chase ? 'Send reminder' : 'Send invite'); b.type = 'button'; b.onclick = () => sendInvite(x, chase); act.append(b) }
    const cp = el('button', '', 'Copy link'); cp.type = 'button'
    cp.onclick = async () => toast(await copy(link(x.code)) ? (mine ? 'Your host link is copied' : `${nick(x)}’s link is copied`) : 'Couldn’t copy. Try again.')
    const ed = el('button', '', editing === x.id ? 'Close' : 'Edit'); ed.type = 'button'
    ed.onclick = () => { editing = editing === x.id ? null : x.id; renderRows() }
    act.append(cp, ed)
    // the whole thing from the top: intro, questions and PIN. Their link stays the same.
    const again = twice(mine ? 'Restart mine' : 'Restart', mine ? 'Tap again to clear yours and start over' : `Tap again to clear ${nick(x)}’s answers`, async b => { if (await save('host_update', { id: x.id, restart: 'true' }, b)) { editing = null; if (!mine) { renderHost(); toast(`${nick(x)} gets the intro and all the questions again next time`) } } }); again.className = 'again'
    if (mine || x.opened_at || x.snack || x.song || x.diet != null || (!x.is_host && x.status !== 'pending')) act.append(again)   // nothing to restart until they've been in
    li.append(act)
    if (editing === x.id) li.append(editPanel(x))
    return li
  }
  function renderRows() { const ul = $('guestRows'), test = FILTERS.find(f => f[0] === filter)[2]; ul.replaceChildren(...(state.guests || []).filter(x => test(x) || x.id === editing).map(guestRow)) }

  function select(opts, value) {
    const s = el('select')
    for (const [v, t] of opts) { const o = el('option', '', t); o.value = v; if (String(v) === String(value)) o.selected = true; s.append(o) }
    return s
  }
  // Anything that can't be undone needs a second tap
  function twice(label, sure, run) {
    const b = el('button', 'remove', label); b.type = 'button'; let armed = 0
    b.onclick = () => { if (armed) { clearTimeout(armed); armed = 0; run(b); return } b.textContent = sure; armed = setTimeout(() => { armed = 0; b.textContent = label }, 4000) }
    return b
  }
  const dots = t => t.split(';').map(v => v.trim()).filter(Boolean).join(' • ')
  function editPanel(x) {
    const f = el('div', 'g-edit'), mine = x.id === state.me.id, who = nick(x)
    const lab = (text, input, cls) => { const l = el('label', cls || ''); l.append(el('span', '', text), input); return l }
    const text = (v, max, ph) => { const b = el('input'); b.value = v || ''; b.maxLength = max; b.autocomplete = 'off'; if (ph) b.placeholder = ph; return b }
    const reply = select(Object.entries(replyLabel), x.status), plus = text(String(x.plus_count), 2); plus.type = 'number'; plus.min = 0; plus.max = 99; plus.inputMode = 'numeric'
    const nm = text(x.name, 30), names = text(x.plus_names, 400), food = text(picks(x.snack).join('; '), 490), diet = text(picks(x.diet).join('; '), 390), music = text(songsOf(x.song).join('; '), 490), note = text(x.note, 140, 'e.g. You’re on speaker duty.')
    f.append(lab('Name', nm), lab('Reply', reply), lab('People they’re bringing', plus), lab('Their names', names), lab('Food. Put a semicolon between dishes.', food, 'full'), lab('Allergies and diets', diet, 'full'), lab('Music. Put a semicolon between picks.', music, 'full'), lab('Personal line in their intro', note, 'full'))
    const chk = el('label', 'check full'), cb = el('input'); cb.type = 'checkbox'; cb.checked = x.is_host; cb.disabled = mine
    chk.append(cb, document.createTextNode('Co-host (sees these host tools)')); f.append(chk)
    const done = (ok, msg) => { if (ok) { editing = null; renderHost(); toast(msg) } }
    const sv = el('button', 'save', 'Save'); sv.type = 'button'
    sv.onclick = async () => done(await save('host_update', { id: x.id, name: nm.value, status: reply.value, plus_count: String(Math.min(99, Math.max(0, parseInt(plus.value, 10) || 0))), plus_names: names.value, snack: dots(food.value), ...(diet.value.trim() || x.diet != null ? { diet: dots(diet.value) } : {}), song: music.value.split(';').map(t => t.trim()).filter(Boolean).join(' • '), note: note.value, is_host: cb.checked ? 'true' : 'false' }, sv), `Saved ${first(nm.value) || 'guest'}`)
    const more = el('div', 'row full')
    more.append(sv)
    if (!mine) more.append(twice('New link', 'Tap again. Their old link stops working', async b => done(await save('host_update', { id: x.id, new_link: 'true' }, b), `New link made. Send it to ${who}.`)))
    if (x.has_pin) more.append(twice('Clear PIN', 'Tap again to clear it', async b => done(await save('host_update', { id: x.id, clear_pin: 'true' }, b), `${who}’s PIN is cleared`)))
    if (!mine) more.append(twice('Remove', `Tap again to remove ${who}`, async b => done(await save('host_remove', { id: x.id }, b), `Removed ${x.name}`)))
    f.append(more); return f
  }

  async function sendInvite(x, chase) {
    const text = chase ? `${nick(x)}, ${x.status === 'pending' ? 'are you coming to New Year’s Eve? Tell us here' : 'you still need to pick the food you’re bringing to New Year’s Eve. Do it here'}: ${link(x.code)}` : x.is_host
      ? `${nick(x)}, here’s your host link for New Year’s Eve. It opens the guest list and host tools: ${link(x.code)}`
      : `${nick(x)}, you’re invited to New Year’s Eve at ours. Your invite: ${link(x.code)}`
    shareText(text, `Message for ${nick(x)} copied. Paste it into a text or DM.`)
  }
  async function shareText(text, ok) {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ text }); return } catch (e) { if (e && e.name === 'AbortError') return }
    }
    toast(await copy(text) ? ok : 'Couldn’t copy. Use Copy link instead.')
  }

  // ——— countdown + midnight ———
  let counting = false
  function tick() {
    if (!state) return
    const now = nowMs(), start = Date.parse(state.event.starts_at), mid = Date.parse(state.event.midnight), ph = phase()
    $('countdown').replaceChildren(...(ph === 'before' ? [el('b', '', dur(Math.max(0, start - now))), ' to go'] : ph === 'night' ? ['Midnight in ', el('b', '', dur(Math.max(0, mid - now)))] : []))
    if (laid && ph !== laid) render()
    const mode = now < mid ? 'before' : 'after'
    if (mode === 'after' && now - mid < 12 * 3600e3 && scene) scene.celebrate()
    if (!peek && mode === 'before' && mid - now < 11500 && !counting) { counting = true; Sound.need('midnight'); Sound.need('fx').then(() => Sound.countdown((mid - nowMs()) / 1000)) }
    if (partyMode === 'before' && mode === 'after') { Sparks.finale(30000); Sound.midnight(); if (scene) scene.celebrate(); setTimeout(refresh, 1500) }
    if (!partyMode && mode === 'after' && now - mid < 12 * 3600e3 && !store.get('nyeFinale')) { store.set('nyeFinale', '1'); setTimeout(() => { Sparks.finale(9000); Sound.midnight() }, 1200) }
    partyMode = mode
  }

  // ——— events: guest ———
  document.querySelectorAll('.choices button').forEach(b => b.addEventListener('click', async () => {
    const st = b.dataset.status
    if (!state || state.me.status === st) return
    const ok = await save('save', { status: st, plus_count: state.me.plus_count, plus_names: state.me.plus_names }, b)
    if (ok && st !== 'no' && stillNeeded().length) { askWhatsMissing(); return }
    if (ok && st === 'yes') { Sparks.burstAt(b, { n: 90 }); setTimeout(() => Sparks.burstAt(b, { n: 50, col: Sparks.colours.WHITE, speed: 3.6 }), 200) }
  }))

  function onSubmit(form, input, key, done) {
    $(form).addEventListener('submit', async e => {
      e.preventDefault()
      const v = $(input).value.trim(); if (!v) { $(input).focus(); return }
      const btn = $(form).querySelector('button:not(.x)')
      if (await save('save', { [key]: v }, btn)) { done(btn) }
    })
  }
  onSubmit('predForm', 'predInput', 'prediction', btn => { $('predInput').blur(); toast('Saved. It stays hidden until midnight.'); Sparks.burstAt(btn, { n: 40, speed: 3 }) })

  $('calendar').onclick = () => {
    const ev = state.event, s = new Date(ev.starts_at), e = new Date(Math.max(s.getTime() + 3600e3, Date.parse(ev.midnight) + 2 * 3600e3))
    const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    const ic = t => String(t).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
    const desc = [...(ev.info || []).map(infoText), `Hosted by ${listNames((state.hosts || []).map(first))}.`, `Your invite: ${link(code)}`].join('\n')
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NYE invite//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      `UID:nye-2026-${code}@nye-invite`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`,
      `SUMMARY:${ic('New Year’s Eve')}`, `LOCATION:${ic(ev.address)}`, `DESCRIPTION:${ic(desc)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
    const a = el('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'new-years-eve.ics'
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500)
  }

  // ——— events: host ———
  $('hostOpen').onclick = () => { view = 'host'; history.replaceState(null, '', location.pathname + location.search + '#host'); render(); scrollTo(0, 0); $('hostTitle').focus({ preventScroll: true }); mood() }
  $('hostClose').onclick = () => { view = 'invite'; history.replaceState(null, '', location.pathname + location.search); render(); scrollTo(0, 0); $('heroTitle').focus({ preventScroll: true }); mood() }
  const look = k => { peek = k; view = 'invite'; wall.drawn = false; history.replaceState(null, '', location.pathname + location.search); render(); tick(); scrollTo(0, 0); loadPhotos(); if (k === 'after') { Sparks.finale(6000); Sound.midnight() } }
  $('peekNight').onclick = () => look('night'); $('peekAfter').onclick = () => look('after')
  $('peekEnd').onclick = () => { peek = ''; view = 'host'; hostTab = 'party'; render(); tick(); scrollTo(0, 0) }
  $('copyAll').onclick = async () => {
    const text = (state.guests || []).filter(x => !x.is_host).map(x => `${x.name}: ${link(x.code)}`).join('\n')
    toast(await copy(text) ? 'All guest links copied' : 'Couldn’t copy. Try again.')
  }
  for (const b of $('hostTabs').children) b.onclick = () => { hostTab = b.dataset.tab; editing = null; renderHost() }
  const copied = async (text, ok) => toast(await copy(text) ? ok : 'Couldn’t copy. Try again.')
  $('copyRemind').onclick = () => {
    const g = (state.guests || []).filter(x => !x.is_host), quiet = g.filter(x => x.status === 'pending').map(x => nick(x)), hungry = g.filter(x => !hasFood(x)).map(x => nick(x))
    if (!quiet.length && !hungry.length) return toast('Everyone has replied and picked food')
    copied(['New Year’s Eve reminder.', quiet.length ? `Still waiting to hear if you’re coming: ${listNames(quiet)}.` : '', hungry.length ? `Still to pick food: ${listNames(hungry)}.` : '', state.event.settings.open_link ? `Open your invite here: ${partyLink()}` : `Open the invite link we sent you, or sign in with your name and PIN at ${location.origin + location.pathname}`].filter(Boolean).join('\n'), 'Reminder copied. Paste it in the group chat.')
  }
  $('copyList').onclick = () => {
    const g = state.guests || [], line = x => `${x.name}${x.plus_count ? ` +${x.plus_count}` : ''}${x.plus_names ? ` (${x.plus_names})` : ''}${x.snack && x.status !== 'no' ? `, ${picks(x.snack).join(' and ')}` : ''}${x.diet && x.status !== 'no' ? ` [${picks(x.diet).join(', ')}]` : ''}`
    copied(`${state.counts.heads} people coming\n\n` + GROUPS.map(([key, label]) => { const l = g.filter(x => x.status === key); return l.length ? `${label}\n${l.map(line).join('\n')}` : '' }).filter(Boolean).join('\n\n'), 'Guest list copied')
  }
  $('copyMusic').onclick = () => { const m = tally(state.songs.map(x => ({ who: nick(x), song: x.song }))); if (!m.vibes.length && !m.list.length) return toast('No music requested yet'); copied([...m.vibes.map(([t, w]) => `${t} (${w.length})`), '', ...m.list.map(x => x.what)].join('\n').trim(), 'Music list copied') }
  $('addGuest').addEventListener('submit', async e => {
    e.preventDefault()
    const names = $('addName').value.split(/[,\n]/).map(x => x.trim()).filter(Boolean), btn = $('addGuest').querySelector('button'), left = []; let n = 0
    for (const name of names) { if (await save('host_add', { name }, btn)) n++; else left.push(name) }
    $('addName').value = left.join(', '); if (n) { filter = 'all'; renderHost() }
    if (n && !left.length) toast(n === 1 ? `Added ${names[0]}. Send them their invite.` : `Added ${n} guests. Send them their invites.`)
  })
  $('annForm').addEventListener('submit', async e => {
    e.preventDefault()
    const v = $('annInput').value.trim(); if (!v) { $('annInput').focus(); return }
    if (await save('host_event', { announcement: v }, $('annForm').querySelector('button'))) { $('annInput').blur(); toast('Posted to every invite') }
  })
  $('annClear').onclick = async () => { if (await save('host_event', { announcement: '' }, $('annClear'))) { $('annInput').value = ''; toast('Message removed') } }
  $('shareCopy').onclick = () => copied(partyLink(), 'Invite link copied')
  $('shareSend').onclick = () => shareText(`You’re invited to New Year’s Eve at ours. Open it and put your name in: ${partyLink()}`, 'Invite copied. Paste it into a chat or post.')
  $('rulesForm').addEventListener('input', () => { rulesDirty = true; numberRules() })
  $('ruleAdd').onclick = () => { const li = ruleRow(''); $('infoRows').append(li); rulesDirty = true; numberRules(); li.querySelector('input').focus() }
  $('rulesForm').addEventListener('submit', async e => {
    e.preventDefault()
    const info = [...$('infoRows').querySelectorAll('input')].map(i => i.value.trim()).filter(Boolean)
    if (await save('host_event', { info }, $('rulesSave'))) { rulesDirty = false; renderHost(); toast(info.length ? 'House rules saved' : 'House rules removed from the invite') }
  })
  $('detailsForm').addEventListener('input', () => { detailsDirty = true })
  $('detailsForm').addEventListener('submit', async e => {
    e.preventDefault()
    const day = parts(state.event.starts_at, { year: 'numeric', month: '2-digit', day: '2-digit' })
    const t = $('fStart').value || hhmm(state.event.starts_at)
    const ok = await save('host_event', { address: $('fAddress').value, settings: { group_link: $('fGroup').value.trim(), fine_print: $('fFine').value, find_text: $('fFind').value, bays_text: $('fBays').value, street_name: $('fStreetName').value, street_text: $('fStreet').value, door_text: $('fDoor').value, thanks: $('fThanks').value }, starts_at: `${day.year}-${day.month}-${day.day}T${t}:00+13:00` }, $('detailsForm').querySelector('button'))
    if (ok) { detailsDirty = false; renderHost(); toast('Details saved') }
  })

  $('retry').onclick = () => { $('missing').hidden = true; $('loading').hidden = false; start() }

  let lastW = innerWidth
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 40 || !wrote) return
    lastW = innerWidth; if (wall.drawn) drawWall(); Sparks.writeName($('nameCanvas'), wrote, true, NAME_MAX).then(runScene)
  })

  async function start() {
    if (!code) { if (party) askName(); else showMissing('signin'); return }
    try {
      const data = await call('read')
      if (!data || data.problem) { lost(); return }
      if (data.me.is_host && location.hash === '#host') view = 'host'
      heroInstant = view === 'invite'
      apply(data)
      const firstVisit = !store.get(mark('nyeIntro2'))
      tick()
      if (view !== 'invite') loadScene().then(runScene); else if (firstVisit && phase() !== 'after') playIntro(); else playReturn()
    } catch (e) { showMissing('offline') }
  }

  if (code) loadScene()
  Sparks.attachHero($('hero'))
  setInterval(tick, 1000)
  setInterval(refresh, 25000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
  start()
})()
