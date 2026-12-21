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
  if (code) store.set('nyeCode', code)
  else {
    code = store.get('nyeCode') || ''
    if (code) history.replaceState(null, '', location.pathname + '?i=' + code + location.hash)
  }

  let state = null, offset = 0, wrote = '', view = 'invite', partyMode = '', saving = 0
  let editing = null, removeArmed = null, detailsDirty = false, heroInstant = false
  let scene = null, sceneReady = null, flightReady = null, landed = true

  // ——— helpers ———
  const first = n => String(n || '').trim().split(/\s+/)[0]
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
  const infoText = r => typeof r === 'string' ? r : (r && r.v) || ''
  let tt
  function toast(msg, bad) {
    const t = $('toast'); t.textContent = msg; t.className = bad ? 'bad' : ''; t.hidden = false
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
  function apply(data) { state = data; offset = data.now - Date.now(); render() }
  async function save(act, p, btn, say) {
    if (btn) btn.disabled = true
    saving++
    try {
      const data = await call(act, p)
      if (data.problem) { showMissing('notfound'); return false }
      apply(data); return true
    } catch (e) { if (say) say(e.message); else toast(e.message, true); return false }
    finally { saving--; if (btn) btn.disabled = false }
  }
  async function refresh() {
    if (!state || saving || document.hidden) return
    try { const data = await call('read'); if (!saving && data && !data.problem) apply(data) } catch (e) {}
  }

  function showMissing(kind) {
    $('loading').hidden = true; $('invite').hidden = true; $('hostView').hidden = true; $('intro').hidden = true; $('scene').hidden = true; $('missing').hidden = false
    if (scene) scene.stop()
    $('signIn').hidden = kind === 'offline'; $('retry').hidden = kind !== 'offline'
    if (kind === 'notfound') {
      if (store.get('nyeCode') === code) store.set('nyeCode', '')
      $('missingTitle').textContent = 'This invite link doesn’t work'
      $('missingText').textContent = 'Check you opened the whole link, or sign in with your name and PIN.'
    } else if (kind === 'offline') {
      $('missingTitle').textContent = 'Your invite didn’t load'
      $('missingText').textContent = 'Check your connection and try again.'
    }
  }

  // ——— intro ———
  function alreadyLine(names) {
    if (names.length === 1) return `${names[0]} has already said yes.`
    if (names.length <= 3) return `${listNames(names)} have already said yes.`
    return `${names[0]}, ${names[1]} and ${names.length - 2} others have already said yes.`
  }
  function introSteps() {
    const s = state, me = s.me, name = first(me.name), start = s.event.starts_at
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
      const yes = s.crowd.filter(c => !c.host && !c.me && c.status === 'yes').map(c => first(c.name))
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

  // ——— the house, and the flight to it ———
  const canDraw = (() => { try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')) } catch (e) { return false } })()
  function loadScene() {
    if (sceneReady) return sceneReady
    sceneReady = (async () => {
      if (!canDraw) return null
      try {
        if (!window.Journey) await new Promise((ok, no) => { const t = el('script'); t.src = 'journey.js?v=3'; t.onload = ok; t.onerror = no; document.head.append(t) })
        await document.fonts.load('800 88px Bricolage').catch(() => {})
        const j = await Journey.create($('house'), 'flight/', { still: Sparks.reduce })
        $('house').addEventListener('webglcontextlost', e => { e.preventDefault(); j.stop(); scene = null; document.body.classList.remove('scene-live') })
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
  function frameHouse() {
    if (!scene || view !== 'invite' || $('invite').hidden) return
    if (document.body.classList.contains('asking')) { const top = $('stepForm').offsetTop, H = $('scene').offsetHeight; if (H && top) scene.frameAt(Math.min(.2, 26 / H + .03), Math.max(.24, (top - 10) / H)); return }
    const H = $('scene').offsetHeight, end = $('countdown').getBoundingClientRect().bottom + scrollY, card = $('directions').getBoundingClientRect().top + scrollY
    if (H) scene.frameAt(Math.min(.62, Math.max(.28, (end + 22) / H)), Math.min(.95, Math.max(.70, (card + 4) / H)))
  }
  function runScene() {
    if (!scene) return
    const show = view === 'invite' && !document.hidden && scrollY < $('scene').offsetHeight * .98 && !$('invite').hidden
    if (scene.flying) return
    if (show || (view === 'invite' && document.body.classList.contains('asking') && !document.hidden)) { frameHouse(); scene.view.scroll = scrollY / Math.max(1, innerHeight); scene.start(); document.body.classList.add('scene-live'); Sparks.setQuiet(true) }
    else scene.stop()
    if (view === 'host') { Sparks.setQuiet(false) }
  }
  addEventListener('scroll', runScene, { passive: true })
  document.addEventListener('visibilitychange', () => { if (document.hidden && scene && !scene.flying) scene.stop(); else runScene() })

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  function flightLines() {
    const s = state, me = s.me, name = first(me.name), hosts = (s.hosts || []).map(first), TL = Journey.TL
    const others = hosts.filter(h => h !== name), area = suburb(s.event.address)
    const lines = [{ at: TL.lap[1] + .25, to: TL.dive[1] - .75, text: me.is_host ? (others.length ? `You’re hosting New Year’s Eve with ${listNames(others)}` : 'You’re hosting New Year’s Eve') : `${listNames(hosts)} ${hosts.length > 1 ? 'are' : 'is'} hosting New Year’s Eve` }]
    lines.push({ at: TL.city[0] + .9, to: TL.street[0] + 1.9, text: me.is_host ? `at yours, in ${area}` : hosts.length > 1 ? `at their place in ${area}` : `at theirs in ${area}` })
    lines.push({ at: TL.street[0] + 3.1, to: 1e9, top: true, text: me.is_host ? `${s.counts.invited} guests invited` : 'and you’re invited' })
    return lines
  }

  async function playFlight(live) {
    const box = $('intro'), cap = $('caption'), month = $('month'), mName = $('monthName'), lines = flightLines(), TL = Journey.TL
    let shown = -1, mi = -1
    cap.textContent = ''; cap.className = 'caption'; month.hidden = false; month.classList.remove('on')
    landed = false; document.body.classList.add('flying', 'scene-live'); Sparks.setQuiet(true); box.classList.add('clear'); frameHouse()
    await scene.fly(t => {
      if (!live()) return
      const q = Math.min(1, Math.max(0, scene.lap(t))), m = Math.min(11, Math.floor(q * 12))
      month.classList.toggle('on', t > .25 && t < TL.lap[1] + .15)
      if (m !== mi) { mi = m; mName.textContent = MONTHS[m] }
      const i = lines.findIndex(l => t >= l.at && t < l.to)
      if (i !== shown) { shown = i; if (i < 0) cap.classList.remove('on'); else { cap.textContent = lines[i].text; cap.classList.toggle('top', !!lines[i].top); void cap.offsetWidth; cap.classList.add('on') } }
    })
    month.hidden = true
    if (!live()) return
    await hold(700); if (!live()) return
    if (state.me.note) {
      cap.classList.remove('on'); await wait(260); if (!live()) return
      cap.textContent = state.me.note; cap.classList.add('top', 'note', 'on'); await hold(readMs(state.me.note) + 500); if (!live()) return
    }
    cap.classList.remove('on'); await wait(240)
  }

  async function playIntro() {
    const token = ++introRun
    const box = $('intro'), line = $('introLine'), nameCv = $('introName')
    const live = () => token === introRun
    const flight = Sparks.reduce ? Promise.resolve(false) : loadFlight()
    line.style.opacity = 0; nameCv.style.opacity = 0; $('caption').className = 'caption'; $('caption').textContent = ''; $('month').hidden = true
    box.style.opacity = 1; box.classList.remove('clear'); box.hidden = false
    document.body.classList.add('intro-open')
    box.focus({ preventScroll: true })
    nameCv.style.opacity = 1
    await Sparks.writeName(nameCv, first(state.me.name)); if (!live()) return
    // give a slow connection a few more seconds under the glowing name, then carry on without the flight
    const ready = await Promise.race([Promise.all([flight, hold(500)]).then(r => r[0]), wait(7000).then(() => false)])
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

  // Coming back: skip space, start above the terraces and drop to the door
  async function playReturn() {
    const token = ++introRun, live = () => token === introRun, box = $('intro'), cap = $('caption')
    $('introLine').style.opacity = 0; $('introName').style.opacity = 0; $('month').hidden = true; cap.className = 'caption'; cap.textContent = ''
    box.style.opacity = 1; box.classList.remove('clear'); box.hidden = false; document.body.classList.add('intro-open'); box.focus({ preventScroll: true })
    const j = await Promise.race([loadScene(), wait(5000).then(() => null)])
    if (!live()) return
    if (!j || j.view.still) return closeIntro()
    landed = false; document.body.classList.add('flying', 'scene-live'); Sparks.setQuiet(true); frameHouse()
    let shown = false
    const trip = scene.fly(t => { if (live() && !shown && t > Journey.TL.cutB[1] + .5) { shown = true; cap.textContent = `Welcome back, ${first(state.me.name)}`; void cap.offsetWidth; cap.classList.add('on') } if (shown && t > Journey.TL.end - 1.1) cap.classList.remove('on') }, true)
    box.classList.add('clear'); await trip
    if (live()) closeIntro()
  }

  async function closeIntro() {
    introRun++
    if (advanceNow) advanceNow()
    store.set('nyeIntro_' + code, '1')
    const box = $('intro')
    if (box.hidden) return
    const flew = !landed; landed = true
    if (scene && scene.flying) scene.land()
    document.body.classList.remove('flying')
    $('month').hidden = true; $('caption').classList.remove('on')
    if (!flew) await fade(box, 1, 0, 450, 0)
    box.hidden = true; box.style.opacity = 1; box.classList.remove('clear')
    document.body.classList.remove('intro-open')
    runScene()
    if (view === 'invite') { $('heroTitle').focus({ preventScroll: true }); if (flew) Sparks.writeName($('nameCanvas'), first(state.me.name), false, NAME_MAX); askWhatsMissing() }
  }

  $('skip').addEventListener('click', e => { e.stopPropagation(); closeIntro() })
  $('intro').addEventListener('click', () => { if (scene && scene.flying) scene.hurry(); if (advanceNow) advanceNow() })
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('intro').hidden) closeIntro() })
  $('replayIntro').onclick = () => { scrollTo(0, 0); playIntro() }

  // ——— render: invite ———
  const FINE = 'Fine print: anything you or the people you bring break, stain or mess up on the night is on you. That means covering the cost, or the time, to clean, repair or replace it.'
  const fineText = () => { const t = state.event.settings.fine_print; return t == null ? FINE : t }
  const home = () => (location.host + location.pathname).replace(/\/(index\.html)?$/, '')
  function render() {
    const s = state, me = s.me, ev = s.event
    $('loading').hidden = true; $('missing').hidden = true
    $('invite').hidden = view !== 'invite'; $('hostView').hidden = view !== 'host'; $('scene').hidden = view !== 'invite'
    const hosts = (s.hosts || []).map(first)
    const name = first(me.name)
    document.title = `${name}, you’re invited to New Year’s Eve`

    if (ev.announcement) {
      $('banner').hidden = false
      $('bannerFrom').textContent = (first(ev.announced_by) || hosts[0] || 'Host') + ':'
      $('bannerText').textContent = ev.announcement
      $('bannerWhen').textContent = ev.announced_at ? ago(ev.announced_at) : ''
    } else $('banner').hidden = true

    $('heroName').textContent = name + ', '
    $('heroLine').textContent = me.is_host ? 'You’re hosting New Year’s Eve' : 'You’re invited to New Year’s Eve'
    $('rsvp').hidden = !!me.is_host
    if (wrote !== name && view === 'invite') { wrote = name; Sparks.writeName($('nameCanvas'), name, heroInstant, NAME_MAX).then(runScene) }
    $('whenLine').textContent = `${fmtDay(ev.starts_at)}, from ${fmtTime(ev.starts_at)}`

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

  // Each sentence the hosts write becomes one rule, with a picture picked from its words
  const ICONS = {
    bottle: 'M10 2h4v4.2c0 .9.5 1.5 1.2 2.3.8.9 1.3 1.8 1.3 3V20a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8.500c0-1.200.5-2.100 1.300-3 .7-.8 1.200-1.400 1.200-2.300V2Zm-.5 11v4h5v-4h-5Z',
    no: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 3c1.500 0 2.900.5 4.100 1.300L6.300 16.100A7 7 0 0 1 12 5Zm0 14a7 7 0 0 1-4.100-1.300l9.800-9.800A7 7 0 0 1 12 19Z',
    snack: 'M3 11h18a9 9 0 0 1-5 8.100V21H8v-1.900A9 9 0 0 1 3 11Zm3.200-1.500a3 3 0 0 1 3.300-3.300 3.500 3.500 0 0 1 6.300.6 2.600 2.600 0 0 1 2.300 2.700H6.200Z',
    star: 'M12 2l2.200 7.800L22 12l-7.800 2.200L12 22l-2.200-7.800L2 12l7.800-2.200L12 2Z'
  }
  function renderRules(info) {
    const rules = (info || []).map(infoText).flatMap(t => String(t).match(/[^.!?]+[.!?]*/g) || []).map(t => t.trim().replace(/\.$/, '')).filter(Boolean)
    $('rules').hidden = !rules.length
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
    $('guestList').hidden = !state.everyone; if (!state.everyone) return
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
    const me = state.me, rows = state.crowd.filter(c => c.snack && !c.me).map(c => ({ who: first(c.name), what: c.snack }))
    if (me.snack && me.status !== 'no') rows.unshift({ who: 'You', what: me.snack, mine: true })
    fillList($('foodList'), rows)
    if (!rows.length) $('foodList').append(el('li', 'none', 'Nobody has picked their food yet.'))
    $('foodAdd').textContent = me.snack ? 'Change what you’re bringing' : 'Pick what you’re bringing'
    $('foodAdd').hidden = !coming()
  }
  // Eras and genres are counted up; songs are listed one by one
  function tally(songs, mine) {
    const count = {}, list = []
    for (const x of songs) for (const t of songsOf(x.song)) { if (VIBES.has(t)) (count[t] = count[t] || []).push(x.who); else list.push({ who: x.who, what: t, mine: x.who === mine }) }
    return { vibes: Object.entries(count).sort((a, b) => b[1].length - a[1].length), list }
  }
  function drawVibes(ul, vibes) { ul.hidden = !vibes.length; ul.replaceChildren(...vibes.map(([t, who]) => { const li = el('li', '', t); li.append(el('b', '', who.length > 1 ? `×${who.length}` : '')); li.title = who.join(', '); li.setAttribute('aria-label', `${t}, asked for by ${listNames(who)}`); return li })) }
  function renderSongs() {
    const me = state.me, all = state.songs.filter(x => x.name !== me.name).map(x => ({ who: first(x.name), song: x.song }))
    if (me.song && me.status !== 'no') all.unshift({ who: 'You', song: me.song })
    const { vibes, list } = tally(all, 'You')
    drawVibes($('vibeList'), vibes); fillList($('songList'), list)
    if (!list.length && !vibes.length) $('songList').append(el('li', 'none', 'No music requested yet.'))
    $('songAdd').textContent = me.song ? 'Change your music' : 'Request music'
    $('songAdd').hidden = !coming()
  }

  // ——— the questions after the intro ———
  const FOOD = ['Ham and cheese sandwiches', 'Sausage rolls', 'Pizzas', 'Chicken nibbles', 'Mini pies', 'Cheerios and sauce', 'Sliders', 'Dumplings', 'Sushi', 'Mini quiches', 'Wraps', 'Pasta salad', 'Potato salad', 'Cob loaf', 'Garlic bread', 'Cheese board', 'Pavlova']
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
  const NIBBLES = words('popcorn nuts nut peanuts cashews almonds pretzels pretzel crackers cracker lollies lolly candy sweets chocolate chocolates gum snack snacks nibbles ice beer beers wine wines cider rtd rtds vodka gin rum whiskey tequila drink drinks alcohol booze soda coke water juice myself me vibes nothing none nada idk tbc tba dunno unsure something anything whatever food stuff surprise no yes maybe na')
  const FLAVOURS = words('potato kumara onion kiwi french sour cream cheese cheesy cheddar spinach beetroot garlic chilli sweet salt salted sea vinegar chicken ready lightly mexican chives chive herb herbs avocado bean beans lime reduced')
  const FILLERS = words('a an the some and with of or my our for in to more just few lot lots bit big bag bags pack packs packet packets bowl bowls box boxes homemade nice good plain mixed assorted i will ill bring bringing get probably')
  function foodProblem(t) {
    const all = (String(t).toLowerCase().replace(/[’']/g, '').match(/\p{L}+/gu) || []).filter(w => !FILLERS.has(w))
    if (all.join('').length < 3) return 'Tell us what food you’re bringing.'
    const dippy = all.some(w => DIPS.has(w))
    return all.some(w => !DIPS.has(w) && !NIBBLES.has(w) && !(dippy && FLAVOURS.has(w))) ? '' : 'That’s a nibble. Pick something that fills people up, like sandwiches or sausage rolls.'
  }

  const coming = () => state.me.status === 'yes' || state.me.status === 'maybe'
  // What this person still has to answer. Nobody who might come gets past without food and a song.
  function stillNeeded() {
    const me = state.me, set = state.event.settings, list = []
    if (!me.is_host && me.status === 'pending') { list.push('rsvp'); if (set.plus_ones) list.push('plus') }
    if (me.status === 'no') return []
    if (set.ask_food && !me.snack) list.push('food')
    if (set.ask_music && !songsOf(me.song).length) list.push('song')
    if (list.length && !me.has_pin && !me.is_host) list.push('pin')
    return list
  }
  let steps = [], at = 0, pick = {}, editingStep = false, stepsDone = null, leaving = false, cameFrom = 0
  function openSteps(list, edit) {
    if (!list.length) return Promise.resolve()
    const me = state.me
    steps = list; at = 0; editingStep = !!edit; leaving = false
    pick = { status: me.status, plus: me.plus_count, names: (me.plus_names || '').split(',').map(x => x.trim()), pin: '', tab: 'Eras', food: me.snack || '', other: '', songs: songsOf(me.song), song: '' }
    if (pick.food && !FOOD.includes(pick.food)) { pick.other = pick.food; pick.food = '' }
    cameFrom = edit ? scrollY : 0; document.body.classList.add('asking'); $('steps').hidden = false; scrollTo(0, 0)
    drawStep(); requestAnimationFrame(() => { $('steps').classList.add('up'); runScene() })
    return new Promise(r => { stepsDone = r })
  }
  async function closeSteps() {
    if (leaving) return
    leaving = true; $('steps').classList.remove('up'); document.activeElement && document.activeElement.blur()
    await wait(Sparks.reduce ? 0 : 380)
    $('steps').hidden = true; document.body.classList.remove('asking'); $('stepForm').style.cssText = ''
    render(); if (cameFrom) scrollTo(0, cameFrom); if (stepsDone) { const d = stepsDone; stepsDone = null; d() }
  }
  function option(text, on, tap, small) {
    const b = el('button', 'opt', text); b.type = 'button'; b.setAttribute('aria-pressed', String(on)); if (small) b.append(el('small', '', small)); b.onclick = tap; return b
  }
  const fail = t => { $('stepError').textContent = t || '' }
  function drawStep() {
    const key = steps[at], me = state.me, main = $('stepMain'), name = first(me.name), hint = $('stepHint'), next = $('stepNext')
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
      $('stepQ').textContent = 'What food are you bringing?'; hint.textContent = (me.plus_count ? `There are ${me.plus_count + 1} of you, so bring plenty.` : 'Something filling to share.') + ' Chips and dip don’t count.'
      const taken = {}; for (const c of state.crowd) if (c.snack && !c.me) taken[c.snack.toLowerCase()] = first(c.name)
      const row = el('div', 'opts'), lab = el('label', 'field'), box = el('input'); box.id = 'stepFood'; box.maxLength = 60; box.autocomplete = 'off'; box.enterKeyHint = 'next'; box.value = pick.other; box.placeholder = 'e.g. Lasagne'
      const mark = () => [...row.children].forEach((b, i) => b.setAttribute('aria-pressed', String(FOOD[i] === pick.food)))
      FOOD.forEach(t => row.append(option(t, pick.food === t, () => { pick.food = t; pick.other = box.value = ''; fail(''); mark() }, taken[t.toLowerCase()] && `${taken[t.toLowerCase()]} has this`)))
      box.oninput = () => { pick.other = box.value; if (box.value.trim()) { pick.food = ''; mark() } fail('') }
      lab.append(el('span', '', 'Or something else'), box); main.append(row, lab)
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
      $('stepQ').textContent = me.has_pin ? 'Change your PIN' : 'Set a PIN'; hint.textContent = `So you can open your invite without the link. Use ${me.is_host ? 'at least 6' : '4 or more'} numbers, but not your bank PIN.`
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
    else if (key === 'plus') p = { status: state.me.status, plus_count: pick.plus, plus_names: names }
    else if (key === 'pin') { if (pick.pin.length < (state.me.is_host ? 6 : 4)) return fail(`Use at least ${state.me.is_host ? 6 : 4} numbers.`); p = { pin: pick.pin } }
    else if (key === 'food') {
      const t = (pick.food || pick.other).trim(); if (!t) return fail('Pick one, or type your own.')
      const bad = pick.food ? '' : foodProblem(t); if (bad) { fail(bad); $('stepFood').focus(); $('stepFood').scrollIntoView({ block: 'center' }); return }
      p = { snack: t }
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
    if (at < steps.length - 1) { at++; drawStep(); return }
    finish(key)
  }
  async function finish(key) {
    const edit = editingStep; await closeSteps()
    toast(edit ? (key === 'pin' ? 'PIN saved. Sign in with it any time.' : 'Saved') : state.me.is_host ? 'All set' : state.me.status === 'yes' ? 'You’re on the list. Your light’s on outside.' : 'Saved. Update us when you know.')
    if (!edit && state.me.status === 'yes') Sparks.burst(innerWidth / 2, innerHeight * .45, { n: 110, speed: 6 })
  }
  $('stepForm').addEventListener('submit', e => { e.preventDefault(); if (steps[at] !== 'rsvp') go() })
  $('stepBack').onclick = () => { if (editingStep) return closeSteps(); if (at) { at--; drawStep() } }
  $('stepLater').onclick = () => { if (steps[at] === 'pin') return finish('pin'); store.set('nyeLater_' + code, '1'); closeSteps() }
  $('foodAdd').onclick = () => openSteps(['food'], true)
  $('songAdd').onclick = () => openSteps(['song'], true)
  $('plusChange').onclick = () => openSteps(['plus'], true)
  $('pinSet').onclick = () => openSteps(['pin'], true)
  $('linkCopy').onclick = async () => toast(await copy(link(code)) ? 'Your link is copied' : 'Couldn’t copy. Try again.')
  $('signOut').onclick = () => { store.set('nyeCode', ''); location.href = location.pathname }
  $('signIn').addEventListener('submit', async e => {
    e.preventDefault(); const btn = $('signIn').querySelector('button'), err = $('siError'); err.textContent = ''; btn.disabled = true
    try {
      const r = await post('nye_sign_in', { who: $('siName').value, pin: $('siPin').value.trim() })
      if (r.code) { code = r.code; store.set('nyeCode', code); history.replaceState(null, '', location.pathname + '?i=' + code); $('siPin').value = ''; $('missing').hidden = true; $('loading').hidden = false; loadScene(); start() }
      else err.textContent = r.problem === 'locked' ? 'Too many wrong tries. Wait 15 minutes, use your link, or ask a host to clear your PIN.' : 'That name and PIN don’t match. Use your name the way it’s written on your invite.'
    } catch (x) { err.textContent = x.message }
    btn.disabled = false
  })
  // Keep the sheet above the on-screen keyboard
  if (window.visualViewport) { const fit = () => { if ($('steps').hidden) return; const v = visualViewport, kb = Math.max(0, innerHeight - v.height - v.offsetTop); $('stepForm').style.bottom = kb + 'px'; $('stepForm').style.maxHeight = kb > 80 ? v.height - 8 + 'px' : '' }; visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit) }
  const askWhatsMissing = () => { const need = stillNeeded(); if (need.length && view === 'invite' && !(state.me.is_host && store.get('nyeLater_' + code))) return openSteps(need) }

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
  const FILTERS = [['all', 'Everyone', () => true], ['yes', 'Coming', x => x.status === 'yes'], ['maybe', 'Maybe', x => x.status === 'maybe'], ['pending', 'No reply', x => x.status === 'pending'], ['no', 'Can’t come', x => x.status === 'no'], ['nofood', 'No food picked', x => !hasFood(x)]]
  const SWITCHES = [['replies_open', 'Replies are open', 'Guests can say whether they’re coming. Turn off to lock in numbers.'], ['plus_ones', 'Plus-ones are open', 'Guests can add as many people as they like. Turn off to stop new ones.'], ['ask_food', 'Guests must pick food', 'They choose before they see the invite.'], ['ask_music', 'Guests must pick music', 'They choose before they see the invite.'], ['list_open', 'Guests see everyone’s replies', 'Turn off and only hosts see the guest list.']]
  function renderHost() {
    const s = state, g = s.guests || [], k = s.counts, set = s.event.settings
    const st = $('stats'); st.replaceChildren()
    const stat = (n, label, cls) => { const d = el('div', 'stat ' + (cls || '')); d.append(el('b', '', n), el('span', '', label)); st.append(d) }
    stat(k.heads, 'Coming', 'going'); stat(k.maybe, 'Maybe'); stat(k.pending, 'No reply'); stat(g.filter(x => x.snack && x.status !== 'no').length, 'Dishes')
    const guests = g.filter(x => !x.is_host), opened = guests.filter(x => x.opened_at).length, plus = g.filter(x => x.status === 'yes').reduce((n, x) => n + x.plus_count, 0)
    st.append(el('p', 'wide', `Coming includes ${plus} plus-one${plus === 1 ? '' : 's'}. ${opened} of ${guests.length} guests have opened their invite.`))
    for (const b of $('hostTabs').children) { const on = b.dataset.tab === hostTab; b.setAttribute('aria-pressed', String(on)); $('tab-' + b.dataset.tab).hidden = !on }

    $('guestFilter').replaceChildren(...FILTERS.map(([key, label, test]) => { const n = g.filter(test).length; if (!n && key !== 'all' && key !== filter) return null; const b = option(`${label} ${n}`, filter === key, () => { filter = key; editing = null; renderHost() }); return b }).filter(Boolean))
    if (!editing && !typing($('guestRows'))) renderRows()

    const eaters = g.filter(x => x.snack && x.status !== 'no'), dishes = {}
    for (const x of eaters) { const key = x.snack.toLowerCase(); (dishes[key] = dishes[key] || { what: x.snack, who: [] }).who.push(first(x.name)) }
    $('hostFoodQ').textContent = `${eaters.length} ${eaters.length === 1 ? 'dish' : 'dishes'} for ${k.heads} ${k.heads === 1 ? 'person' : 'people'}`
    $('hostFood').replaceChildren(...Object.values(dishes).sort((a, b) => b.who.length - a.who.length).map(d => { const li = el('li'); li.append(el('span', 'what', d.what), el('span', d.who.length > 1 ? 'who twice' : 'who', listNames(d.who))); return li }))
    if (!eaters.length) $('hostFood').append(el('li', 'none', 'Nobody has picked food yet.'))
    const none = g.filter(x => !hasFood(x)).map(x => first(x.name)); $('hostFoodMissing').textContent = none.length ? `Still to pick: ${listNames(none)}.` : ''
    const m = tally(s.songs.map(x => ({ who: first(x.name), song: x.song }))); drawVibes($('hostVibes'), m.vibes); fillList($('hostSongs'), m.list)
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
      const rows = $('infoRows'), info = (ev.info || []).map(infoText).slice(0, 6); while (info.length < 6) info.push('')
      rows.replaceChildren(...info.map((v, i) => { const b = el('input'); b.maxLength = 160; b.value = v; b.setAttribute('aria-label', `Rule ${i + 1}`); if (!v) b.placeholder = 'e.g. Park on the street'; return b }))
    }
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
    if (x.snack) lines.push('Food: ' + x.snack)
    if (x.song) lines.push('Music: ' + songsOf(x.song).map(t => t.split(' – ')[0]).join(', '))
    if (x.note) lines.push('Intro line: ' + x.note)
    const m = el('p', 'g-meta'); lines.forEach(t => m.append(t, el('br')))
    if (!x.is_host) m.append(el('span', x.opened_at ? 'seen' : '', x.opened_at ? 'Opened ' + ago(x.opened_at) : 'Not opened yet'))
    if (x.pin_locked) m.append(el('span', 'locked', ' PIN locked after wrong tries'))
    if (m.childNodes.length) li.append(m)

    const act = el('div', 'g-actions'), chase = x.opened_at && !x.is_host && (x.status === 'pending' || !hasFood(x))
    if (!mine) { const b = el('button', 'send', chase ? 'Send reminder' : 'Send invite'); b.type = 'button'; b.onclick = () => sendInvite(x, chase); act.append(b) }
    const cp = el('button', '', 'Copy link'); cp.type = 'button'
    cp.onclick = async () => toast(await copy(link(x.code)) ? (mine ? 'Your host link is copied' : `${first(x.name)}’s link is copied`) : 'Couldn’t copy. Try again.')
    const ed = el('button', '', editing === x.id ? 'Close' : 'Edit'); ed.type = 'button'
    ed.onclick = () => { editing = editing === x.id ? null : x.id; renderRows() }
    act.append(cp, ed); li.append(act)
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
  function editPanel(x) {
    const f = el('div', 'g-edit'), mine = x.id === state.me.id, who = first(x.name)
    const lab = (text, input, cls) => { const l = el('label', cls || ''); l.append(el('span', '', text), input); return l }
    const text = (v, max, ph) => { const b = el('input'); b.value = v || ''; b.maxLength = max; b.autocomplete = 'off'; if (ph) b.placeholder = ph; return b }
    const reply = select(Object.entries(replyLabel), x.status), plus = text(String(x.plus_count), 2); plus.type = 'number'; plus.min = 0; plus.max = 99; plus.inputMode = 'numeric'
    const nm = text(x.name, 30), names = text(x.plus_names, 400), food = text(x.snack, 60), music = text(songsOf(x.song).join('; '), 490), note = text(x.note, 140, 'e.g. You’re on speaker duty.')
    f.append(lab('Name', nm), lab('Reply', reply), lab('People they’re bringing', plus), lab('Their names', names), lab('Food', food, 'full'), lab('Music. Put a semicolon between picks.', music, 'full'), lab('Personal line in their intro', note, 'full'))
    const chk = el('label', 'check full'), cb = el('input'); cb.type = 'checkbox'; cb.checked = x.is_host; cb.disabled = mine
    chk.append(cb, document.createTextNode('Co-host (sees these host tools)')); f.append(chk)
    const done = (ok, msg) => { if (ok) { editing = null; renderHost(); toast(msg) } }
    const sv = el('button', 'save', 'Save'); sv.type = 'button'
    sv.onclick = async () => done(await save('host_update', { id: x.id, name: nm.value, status: reply.value, plus_count: String(Math.min(99, Math.max(0, parseInt(plus.value, 10) || 0))), plus_names: names.value, snack: food.value, song: music.value.split(';').map(t => t.trim()).filter(Boolean).join(' • '), note: note.value, is_host: cb.checked ? 'true' : 'false' }, sv), `Saved ${first(nm.value) || 'guest'}`)
    const more = el('div', 'row full')
    more.append(sv)
    if (!x.is_host) more.append(twice('Ask them again', 'Tap again to clear their answers', async b => done(await save('host_update', { id: x.id, ask_again: 'true' }, b), `${who} will be asked again next time they open it`)))
    if (!mine) more.append(twice('New link', 'Tap again. Their old link stops working', async b => done(await save('host_update', { id: x.id, new_link: 'true' }, b), `New link made. Send it to ${who}.`)))
    if (x.has_pin) more.append(twice('Clear PIN', 'Tap again to clear it', async b => done(await save('host_update', { id: x.id, clear_pin: 'true' }, b), `${who}’s PIN is cleared`)))
    if (!mine) more.append(twice('Remove', `Tap again to remove ${who}`, async b => done(await save('host_remove', { id: x.id }, b), `Removed ${x.name}`)))
    f.append(more); return f
  }

  async function sendInvite(x, chase) {
    const text = chase ? `${first(x.name)}, ${x.status === 'pending' ? 'are you coming to New Year’s Eve? Tell us here' : 'you still need to pick the food you’re bringing to New Year’s Eve. Do it here'}: ${link(x.code)}` : x.is_host
      ? `${first(x.name)}, here’s your host link for New Year’s Eve. It opens the guest list and host tools: ${link(x.code)}`
      : `${first(x.name)}, you’re invited to New Year’s Eve at ours. Your invite: ${link(x.code)}`
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try { await navigator.share({ text }); return } catch (e) { if (e && e.name === 'AbortError') return }
    }
    toast(await copy(text) ? `Message for ${first(x.name)} copied. Paste it into a text or DM.` : 'Couldn’t copy. Use Copy link instead.')
  }

  // ——— countdown + midnight ———
  function tick() {
    if (!state) return
    const now = Date.now() + offset
    const start = Date.parse(state.event.starts_at), mid = Date.parse(state.event.midnight)
    $('countdown').replaceChildren(...(now < start ? [el('b', '', dur(start - now)), ' to go'] : now < mid ? ['Midnight in ', el('b', '', dur(mid - now))] : [el('b', '', 'Happy New Year')]))
    const mode = now < mid ? 'before' : 'after'
    if (mode === 'after' && now - mid < 12 * 3600e3 && scene) scene.celebrate()
    if (partyMode === 'before' && mode === 'after') { Sparks.finale(); if (scene) scene.celebrate(); setTimeout(refresh, 1500) }
    if (!partyMode && mode === 'after' && now - mid < 12 * 3600e3 && !store.get('nyeFinale')) { store.set('nyeFinale', '1'); setTimeout(() => Sparks.finale(9000), 1200) }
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
  $('hostOpen').onclick = () => { view = 'host'; history.replaceState(null, '', location.pathname + location.search + '#host'); render(); scrollTo(0, 0); $('hostTitle').focus({ preventScroll: true }) }
  $('hostClose').onclick = () => { view = 'invite'; history.replaceState(null, '', location.pathname + location.search); render(); scrollTo(0, 0); $('heroTitle').focus({ preventScroll: true }) }
  $('copyAll').onclick = async () => {
    const text = (state.guests || []).filter(x => !x.is_host).map(x => `${x.name}: ${link(x.code)}`).join('\n')
    toast(await copy(text) ? 'All guest links copied' : 'Couldn’t copy. Try again.')
  }
  for (const b of $('hostTabs').children) b.onclick = () => { hostTab = b.dataset.tab; editing = null; renderHost() }
  const copied = async (text, ok) => toast(await copy(text) ? ok : 'Couldn’t copy. Try again.')
  $('copyRemind').onclick = () => {
    const g = (state.guests || []).filter(x => !x.is_host), quiet = g.filter(x => x.status === 'pending').map(x => first(x.name)), hungry = g.filter(x => !hasFood(x)).map(x => first(x.name))
    if (!quiet.length && !hungry.length) return toast('Everyone has replied and picked food')
    copied(['New Year’s Eve reminder.', quiet.length ? `Still waiting to hear if you’re coming: ${listNames(quiet)}.` : '', hungry.length ? `Still to pick food: ${listNames(hungry)}.` : '', `Open the invite link we sent you, or sign in with your name and PIN at ${location.origin + location.pathname}`].filter(Boolean).join('\n'), 'Reminder copied. Paste it in the group chat.')
  }
  $('copyList').onclick = () => {
    const g = state.guests || [], line = x => `${x.name}${x.plus_count ? ` +${x.plus_count}` : ''}${x.plus_names ? ` (${x.plus_names})` : ''}${x.snack && x.status !== 'no' ? `, ${x.snack}` : ''}`
    copied(`${state.counts.heads} people coming\n\n` + GROUPS.map(([key, label]) => { const l = g.filter(x => x.status === key); return l.length ? `${label}\n${l.map(line).join('\n')}` : '' }).filter(Boolean).join('\n\n'), 'Guest list copied')
  }
  $('copyMusic').onclick = () => { const m = tally(state.songs.map(x => ({ who: first(x.name), song: x.song }))); if (!m.vibes.length && !m.list.length) return toast('No music requested yet'); copied([...m.vibes.map(([t, w]) => `${t} (${w.length})`), '', ...m.list.map(x => x.what)].join('\n').trim(), 'Music list copied') }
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
  $('detailsForm').addEventListener('input', () => { detailsDirty = true })
  $('detailsForm').addEventListener('submit', async e => {
    e.preventDefault()
    const info = [...document.querySelectorAll('#infoRows input')].map(i => i.value.trim()).filter(Boolean)
    const day = parts(state.event.starts_at, { year: 'numeric', month: '2-digit', day: '2-digit' })
    const t = $('fStart').value || hhmm(state.event.starts_at)
    const ok = await save('host_event', { address: $('fAddress').value, info, settings: { fine_print: $('fFine').value }, starts_at: `${day.year}-${day.month}-${day.day}T${t}:00+13:00` }, $('detailsForm').querySelector('button'))
    if (ok) { detailsDirty = false; renderHost(); toast('Details saved') }
  })

  $('retry').onclick = () => { $('missing').hidden = true; $('loading').hidden = false; start() }

  let lastW = innerWidth
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 40 || !wrote) return
    lastW = innerWidth; Sparks.writeName($('nameCanvas'), wrote, true, NAME_MAX).then(runScene)
  })

  async function start() {
    if (!code) { $('loading').hidden = true; $('missing').hidden = false; return }
    try {
      const data = await call('read')
      if (!data || data.problem) { showMissing('notfound'); return }
      const firstVisit = !store.get('nyeIntro_' + code)
      if (data.me.is_host && location.hash === '#host') view = 'host'
      heroInstant = firstVisit && view === 'invite'
      apply(data)
      tick()
      if (heroInstant) playIntro(); else if (view === 'invite' && canDraw && !Sparks.reduce) playReturn(); else { loadScene().then(runScene); askWhatsMissing() }
    } catch (e) { showMissing('offline') }
  }

  if (code) loadScene()
  Sparks.attachHero($('hero'))
  setInterval(tick, 1000)
  setInterval(refresh, 25000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
  start()
})()
