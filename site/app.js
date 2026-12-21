(() => {
  const API = 'https://ivnovvdpkxrqsmsiqhid.supabase.co/rest/v1/rpc/nye_party'
  const KEY = 'sb_publishable_M0qbqmzzz18bLLU9LcV4uw_X_XNRPlz'
  const ZONE = 'Pacific/Auckland'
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
  async function call(act = 'read', p = {}) {
    const opts = { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ c: code, act, p }) }
    if (window.AbortSignal && AbortSignal.timeout) opts.signal = AbortSignal.timeout(15000)
    let res
    try { res = await fetch(API, opts) } catch (e) { throw new Error('Couldn’t reach the server. Check your connection and try again.') }
    let data = null
    try { data = await res.json() } catch (e) {}
    if (!res.ok) throw new Error((data && data.message) || 'That didn’t save. Try again.')
    return data
  }
  function apply(data) { state = data; offset = data.now - Date.now(); render() }
  async function save(act, p, btn) {
    if (btn) btn.disabled = true
    saving++
    try {
      const data = await call(act, p)
      if (data.problem) { showMissing('notfound'); return false }
      apply(data); return true
    } catch (e) { toast(e.message, true); return false }
    finally { saving--; if (btn) btn.disabled = false }
  }
  async function refresh() {
    if (!state || saving || document.hidden) return
    try { const data = await call('read'); if (!saving && data && !data.problem) apply(data) } catch (e) {}
  }

  function showMissing(kind) {
    $('loading').hidden = true; $('invite').hidden = true; $('hostView').hidden = true; $('intro').hidden = true; $('missing').hidden = false
    if (kind === 'notfound') {
      $('missingTitle').textContent = 'This invite link doesn’t work'
      $('missingText').textContent = 'Check you opened the whole link, or ask the person who sent it for a new one.'
    } else if (kind === 'offline') {
      $('missingTitle').textContent = 'Your invite didn’t load'
      $('missingText').textContent = 'Check your connection and try again.'
      $('retry').hidden = false
    }
  }

  // ——— intro ———
  const plusLine = n => n === 1 ? 'You can bring someone.' : n === 2 ? 'You can bring two people.' : `You can bring up to ${n} people.`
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
      if (me.plus_allowed && me.status !== 'no') steps.push({ text: plusLine(me.plus_allowed) })
      const yes = s.crowd.filter(c => !c.host && !c.me && c.status === 'yes').map(c => first(c.name))
      if (yes.length) steps.push({ text: alreadyLine(yes) })
    }
    steps.push({ kind: 'flip' })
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

  async function playIntro() {
    const token = ++introRun
    const box = $('intro'), line = $('introLine'), nameCv = $('introName'), flip = $('introFlip')
    line.style.opacity = 0; nameCv.style.opacity = 0; flip.hidden = true
    box.style.opacity = 1; box.hidden = false
    document.body.classList.add('intro-open')
    $('skip').focus({ preventScroll: true })
    const live = () => token === introRun
    for (const st of introSteps()) {
      if (!live()) return
      if (st.kind === 'name') {
        nameCv.style.opacity = 1
        await Sparks.writeName(nameCv, first(state.me.name))
        if (!live()) return
        await hold(500); if (!live()) return
        await fade(nameCv, 1, 0, 320, 0)
      } else if (st.kind === 'flip') {
        await introFlip(live)
      } else {
        line.textContent = st.text; line.className = st.note ? 'note' : ''
        await fade(line, 0, 1, 380); if (!live()) return
        await hold(readMs(st.text)); if (!live()) return
        await fade(line, 1, 0, 260)
      }
    }
    if (live()) closeIntro()
  }

  async function introFlip(live) {
    const f = $('introFlip'), six = f.querySelector('.six'), seven = f.querySelector('.seven'), fuse = f.querySelector('.fuse'), dot = fuse.querySelector('i')
    six.style.opacity = 0; seven.style.opacity = 0; fuse.style.opacity = 0; dot.style.opacity = 0; dot.style.left = '0%'
    f.hidden = false
    await fade(six, 0, 1, 500, 0); if (!live()) return
    fuse.style.opacity = 1
    if (!Sparks.reduce) {
      dot.style.opacity = 1
      const t0 = performance.now(), ms = 950
      await new Promise(res => {
        const step = t => {
          if (!live()) return res()
          const q = Math.min(1, (t - t0) / ms), r = fuse.getBoundingClientRect()
          dot.style.left = (q * 100) + '%'
          Sparks.emit(r.left + r.width * q, r.top + r.height / 2, 4, { speed: 2.4, life: 420 })
          if (q < 1) requestAnimationFrame(step); else res()
        }
        requestAnimationFrame(step)
      })
      dot.style.opacity = 0
    }
    if (!live()) return
    six.animate([{ opacity: 1 }, { opacity: 0.28 }], { duration: 700, fill: 'forwards' })
    seven.style.opacity = 1
    if (!Sparks.reduce) seven.animate([{ opacity: 0, transform: 'scale(1.18)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' })
    Sparks.burstAt(seven, { col: Sparks.colours.FROST, n: 110, speed: 5 })
    await hold(1300)
  }

  async function closeIntro() {
    introRun++
    if (advanceNow) advanceNow()
    store.set('nyeIntro_' + code, '1')
    const box = $('intro')
    if (box.hidden) return
    await fade(box, 1, 0, 450, 0)
    box.hidden = true; box.style.opacity = 1
    document.body.classList.remove('intro-open')
    $('introFlip').hidden = true
    $('introFlip').querySelectorAll('span').forEach(s => s.getAnimations().forEach(a => a.cancel()))
    if (view === 'invite') $('heroTitle').focus({ preventScroll: true })
  }

  $('skip').addEventListener('click', e => { e.stopPropagation(); closeIntro() })
  $('intro').addEventListener('click', () => { if (advanceNow) advanceNow() })
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('intro').hidden) closeIntro() })
  $('replayIntro').onclick = () => { scrollTo(0, 0); playIntro() }

  // ——— render: invite ———
  function render() {
    const s = state, me = s.me, ev = s.event
    $('loading').hidden = true; $('missing').hidden = true
    $('invite').hidden = view !== 'invite'; $('hostView').hidden = view !== 'host'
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
    if (wrote !== name && view === 'invite') { wrote = name; Sparks.writeName($('nameCanvas'), name, heroInstant) }
    $('whenLine').textContent = `${fmtDay(ev.starts_at)}, from ${fmtTime(ev.starts_at)}`

    document.querySelectorAll('.choices button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === me.status)))
    const notes = {
      pending: '',
      yes: me.plus_count ? `See you and your +${me.plus_count} on the 31st.` : 'See you on the 31st.',
      maybe: 'Update this when you know.',
      no: 'Thanks for letting us know. You can change this any time.'
    }
    $('rsvpNote').textContent = notes[me.status] || ''
    const showPlus = me.plus_allowed > 0 && (me.status === 'yes' || me.status === 'maybe')
    $('plusBox').hidden = !showPlus
    if (showPlus) {
      $('plusMax').textContent = me.plus_allowed === 1 ? 'You can bring one person.' : `You can bring up to ${me.plus_allowed}.`
      $('plusOut').textContent = me.plus_count
      $('plusMinus').disabled = me.plus_count <= 0
      $('plusPlus').disabled = me.plus_count >= me.plus_allowed
      $('plusNamesWrap').hidden = me.plus_count === 0
      if (document.activeElement !== $('plusNames')) $('plusNames').value = me.plus_names || ''
    }

    $('dWhere').textContent = ev.address
    $('directions').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ev.address)
    $('infoList').replaceChildren(...(ev.info || []).map(infoText).filter(Boolean).map(t => el('li', '', t)))

    const snacks = s.crowd.filter(c => c.snack && !c.me).map(c => ({ who: first(c.name), what: c.snack }))
    if (me.snack) snacks.unshift({ who: 'You', what: me.snack, mine: true })
    fillList($('snackList'), snacks, () => save('save', { snack: '' }))
    $('snackInput').placeholder = me.snack ? 'Change your snack' : 'e.g. Chips and dip'

    const songs = s.songs.filter(x => x.name !== me.name).map(x => ({ who: first(x.name), what: x.song }))
    if (me.song) songs.unshift({ who: 'You', what: me.song, mine: true })
    fillList($('songList'), songs, () => save('save', { song: '' }))
    $('songInput').placeholder = me.song ? 'Change your song' : 'Song – artist'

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

    const k = s.counts, crowd = s.crowd.filter(c => !c.host)
    const heads = crowd.filter(c => c.status === 'yes').reduce((n, c) => n + 1 + c.plus, 0)
    $('crowdQ').textContent = heads ? `${heads} ${heads === 1 ? 'guest' : 'guests'} coming so far:` : crowd.length ? 'Nobody has said yes yet.' : `No replies yet from the ${k.pending} guests invited.`
    const ul = $('crowdList'); ul.replaceChildren()
    for (const c of crowd) {
      const li = el('li', c.status === 'maybe' ? 'maybe' : '', c.me ? `${c.name} (you)` : c.name)
      if (c.plus) li.append(el('span', 'plus-n', '+' + c.plus))
      if (c.status === 'maybe') li.append(el('span', 'tag', ' maybe'))
      ul.append(li)
    }
    $('crowdNote').textContent = crowd.length && k.pending ? `${k.pending} still to reply.` : ''

    $('signature').textContent = listNames(hosts)
    $('hostOpen').hidden = !me.is_host
    if (view === 'host') renderHost()
  }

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
  function renderHost() {
    const s = state, g = s.guests || [], k = s.counts
    const st = $('stats'); st.replaceChildren()
    const stat = (n, label, cls) => { const d = el('div', 'stat ' + (cls || '')); d.append(el('b', '', n), el('span', '', label)); st.append(d) }
    stat(k.heads, 'Coming', 'going'); stat(k.maybe, 'Maybe'); stat(k.no, 'Can’t'); stat(k.pending, 'No reply')
    const guests = g.filter(x => !x.is_host)
    const opened = guests.filter(x => x.opened_at).length
    st.append(el('p', 'wide', `Coming includes hosts and plus-ones. ${opened} of ${guests.length} guests have opened their invite.`))
    $('guestCount').textContent = `${guests.length} guests, ${g.length - guests.length} hosts`

    if (!editing && !typing($('guestRows'))) {
      const ul = $('guestRows'); ul.replaceChildren()
      for (const x of g) ul.append(guestRow(x))
    }

    if (document.activeElement !== $('annInput')) $('annInput').value = s.event.announcement || ''
    $('annClear').hidden = !s.event.announcement

    if (!detailsDirty) {
      const ev = s.event
      $('fAddress').value = ev.address
      $('fStart').value = hhmm(ev.starts_at)
      const rows = $('infoRows'); rows.replaceChildren()
      const info = (ev.info || []).map(infoText).slice(0, 4)
      while (info.length < 4) info.push('')
      info.forEach((v, i) => {
        const b = el('input'); b.maxLength = 160; b.value = v; b.setAttribute('aria-label', `Note ${i + 1}`)
        if (!v) b.placeholder = 'e.g. Park on the street'
        rows.append(b)
      })
    }

    fillList($('hostSongs'), s.songs.map(x => ({ who: first(x.name), what: x.song })))
    if (!s.songs.length) $('hostSongs').replaceChildren(el('li', '', 'None yet.'))
    const n = k.sealed
    $('hostSealed').textContent = Array.isArray(s.predictions)
      ? `${s.predictions.length} ${s.predictions.length === 1 ? 'prediction is' : 'predictions are'} showing on the invite.`
      : n ? `${n} ${n === 1 ? 'prediction is' : 'predictions are'} hidden until midnight, from hosts too.` : 'No predictions yet. They stay hidden until midnight, from hosts too.'
  }

  function guestRow(x) {
    const li = el('li', 'guest'), mine = x.id === state.me.id
    const top = el('div', 'g-top')
    top.append(el('span', 'g-name', mine ? `${x.name} (you)` : x.name))
    if (x.is_host) top.append(el('span', 'pill host', 'Host'))
    else top.append(el('span', 'pill ' + x.status, replyLabel[x.status]))
    li.append(top)

    const meta = []
    if (x.plus_allowed) meta.push(x.status === 'yes' || x.status === 'maybe' ? `Bringing ${x.plus_count} of ${x.plus_allowed}` : `Can bring ${x.plus_allowed}`)
    if (x.plus_names) meta.push(x.plus_names)
    if (x.snack) meta.push('Snack: ' + x.snack)
    const m = el('p', 'g-meta', meta.join(' · '))
    if (!x.is_host) {
      if (meta.length) m.append(' · ')
      m.append(el('span', x.opened_at ? 'seen' : '', x.opened_at ? 'Opened ' + ago(x.opened_at) : 'Not opened'))
    }
    if (x.note) { if (m.childNodes.length) m.append(el('br')); m.append('Intro line: ', el('q', '', x.note)) }
    if (m.childNodes.length) li.append(m)

    const act = el('div', 'g-actions')
    if (!mine) { const b = el('button', 'send', 'Send invite'); b.type = 'button'; b.onclick = () => sendInvite(x); act.append(b) }
    const cp = el('button', '', 'Copy link'); cp.type = 'button'
    cp.onclick = async () => toast(await copy(link(x.code)) ? (mine ? 'Your host link is copied' : `${first(x.name)}’s link is copied`) : 'Couldn’t copy. Try again.')
    const ed = el('button', '', editing === x.id ? 'Close' : 'Edit'); ed.type = 'button'
    ed.onclick = () => { editing = editing === x.id ? null : x.id; removeArmed = null; renderRows() }
    act.append(cp, ed)
    li.append(act)
    if (editing === x.id) li.append(editPanel(x))
    return li
  }
  function renderRows() { const ul = $('guestRows'); ul.replaceChildren(); for (const x of state.guests || []) ul.append(guestRow(x)) }

  function select(opts, value) {
    const s = el('select')
    for (const [v, t] of opts) { const o = el('option', '', t); o.value = v; if (String(v) === String(value)) o.selected = true; s.append(o) }
    return s
  }
  function editPanel(x) {
    const f = el('div', 'g-edit'), mine = x.id === state.me.id
    const lab = (text, input, cls) => { const l = el('label', cls || ''); l.append(el('span', '', text), input); return l }
    const reply = select(Object.entries(replyLabel), x.status)
    const allowed = select([...Array(7).keys()].map(n => [n, String(n)]), x.plus_allowed)
    const bringing = select([...Array(x.plus_allowed + 1).keys()].map(n => [n, String(n)]), x.plus_count)
    allowed.onchange = () => { const v = +allowed.value, cur = Math.min(+bringing.value, v); bringing.replaceChildren(...[...Array(v + 1).keys()].map(n => { const o = el('option', '', String(n)); o.value = n; o.selected = n === cur; return o })) }
    const nm = el('input'); nm.value = x.name; nm.maxLength = 30
    const note = el('input'); note.value = x.note || ''; note.maxLength = 140; note.placeholder = 'e.g. You’re on speaker duty.'
    f.append(lab('Reply', reply), lab('Plus-ones coming', bringing), lab('Plus-ones allowed', allowed), lab('Name', nm), lab('Personal line in their intro', note, 'full'))
    const chk = el('label', 'check full'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = x.is_host
    if (mine) cb.disabled = true
    chk.append(cb, document.createTextNode('Co-host (sees these host tools)')); f.append(chk)
    const row = el('div', 'row')
    const sv = el('button', 'save', 'Save'); sv.type = 'button'
    sv.onclick = async () => {
      const ok = await save('host_update', { id: x.id, name: nm.value, plus_allowed: allowed.value, status: reply.value, plus_count: bringing.value, note: note.value, is_host: cb.checked ? 'true' : 'false' }, sv)
      if (ok) { editing = null; renderRows(); toast(`Saved ${first(nm.value) || 'guest'}`) }
    }
    row.append(sv)
    if (!mine) {
      const rm = el('button', 'remove', 'Remove from list'); rm.type = 'button'
      rm.onclick = async () => {
        if (removeArmed !== x.id) {
          removeArmed = x.id; rm.textContent = `Tap again to remove ${first(x.name)}`
          setTimeout(() => { if (removeArmed === x.id) { removeArmed = null; rm.textContent = 'Remove from list' } }, 4000)
          return
        }
        const ok = await save('host_remove', { id: x.id }, rm)
        if (ok) { editing = null; removeArmed = null; renderRows(); toast(`Removed ${x.name}`) }
      }
      row.append(rm)
    }
    f.append(row)
    return f
  }

  async function sendInvite(x) {
    const text = x.is_host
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
    $('countdown').textContent = now < start ? `${dur(start - now)} to go` : now < mid ? `Midnight in ${dur(mid - now)}` : 'Happy New Year.'
    const mode = now < mid ? 'before' : 'after'
    if (partyMode === 'before' && mode === 'after') { Sparks.finale(); setTimeout(refresh, 1500) }
    if (!partyMode && mode === 'after' && now - mid < 12 * 3600e3 && !store.get('nyeFinale')) { store.set('nyeFinale', '1'); setTimeout(() => Sparks.finale(9000), 1200) }
    partyMode = mode
  }

  // ——— events: guest ———
  document.querySelectorAll('.choices button').forEach(b => b.addEventListener('click', async () => {
    const st = b.dataset.status
    if (!state || state.me.status === st) return
    const ok = await save('save', { status: st, plus_count: state.me.plus_count, plus_names: state.me.plus_names }, b)
    if (ok && st === 'yes') { Sparks.burstAt(b, { n: 90 }); setTimeout(() => Sparks.burstAt(b, { n: 50, col: Sparks.colours.WHITE, speed: 3.6 }), 200) }
  }))
  const setPlus = n => save('save', { status: state.me.status, plus_count: n, plus_names: $('plusNames').value })
  $('plusMinus').onclick = () => setPlus(Math.max(0, state.me.plus_count - 1))
  $('plusPlus').onclick = () => setPlus(Math.min(state.me.plus_allowed, state.me.plus_count + 1))
  $('plusNames').addEventListener('change', () => save('save', { status: state.me.status, plus_count: state.me.plus_count, plus_names: $('plusNames').value }).then(ok => ok && toast('Names saved')))
  $('plusNames').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('plusNames').blur() } })

  function onSubmit(form, input, key, done) {
    $(form).addEventListener('submit', async e => {
      e.preventDefault()
      const v = $(input).value.trim(); if (!v) { $(input).focus(); return }
      const btn = $(form).querySelector('button:not(.x)')
      if (await save('save', { [key]: v }, btn)) { done(btn) }
    })
  }
  onSubmit('snackForm', 'snackInput', 'snack', () => { $('snackInput').value = ''; toast('Snack saved') })
  onSubmit('songForm', 'songInput', 'song', () => { $('songInput').value = ''; toast('Song added') })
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
  $('addGuest').addEventListener('submit', async e => {
    e.preventDefault()
    const n = $('addName').value.trim(); if (!n) return
    if (await save('host_add', { name: n, plus_allowed: $('addPlus').value }, $('addGuest').querySelector('button'))) {
      $('addName').value = ''; $('addPlus').value = '0'; toast(`Added ${n}. Send them their invite.`)
    }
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
    const ok = await save('host_event', { address: $('fAddress').value, info, starts_at: `${day.year}-${day.month}-${day.day}T${t}:00+13:00` }, $('detailsForm').querySelector('button'))
    if (ok) { detailsDirty = false; renderHost(); toast('Details saved') }
  })

  $('retry').onclick = () => { $('retry').hidden = true; $('missing').hidden = true; $('loading').hidden = false; start() }

  let lastW = innerWidth
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 40 || !wrote) return
    lastW = innerWidth; Sparks.writeName($('nameCanvas'), wrote, true)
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
      if (heroInstant) playIntro()
    } catch (e) { showMissing('offline') }
  }

  Sparks.attachHero($('hero'))
  setInterval(tick, 1000)
  setInterval(refresh, 25000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
  start()
})()
