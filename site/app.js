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
  let editing = null, removeArmed = null, detailsDirty = false

  // ——— helpers ———
  const first = n => String(n || '').trim().split(/\s+/)[0]
  const link = c => location.origin + location.pathname + '?i=' + c
  const listNames = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]
  const suburb = a => { const p = String(a).split(',').map(s => s.trim()).filter(Boolean); return p.length > 1 ? p[1] : p[0] }
  const typing = root => { const a = document.activeElement; return a && root.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName) }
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
    if (s < 3600) return Math.floor(s / 60) + 'm ago'
    if (s < 86400) return Math.floor(s / 3600) + 'h ago'
    return Math.floor(s / 86400) + 'd ago'
  }
  function dur(ms) {
    const t = Math.floor(ms / 1000), d = Math.floor(t / 86400), h = Math.floor(t / 3600) % 24, m = Math.floor(t / 60) % 60, s = t % 60
    const two = n => String(n).padStart(2, '0')
    return (d ? d + 'd ' : '') + two(h) + 'h ' + two(m) + 'm ' + two(s) + 's'
  }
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
    try { res = await fetch(API, opts) } catch (e) { throw new Error('Couldn’t reach the party. Check your connection and try again.') }
    let data = null
    try { data = await res.json() } catch (e) {}
    if (!res.ok) throw new Error((data && data.message) || 'That didn’t save. Try again.')
    return data
  }
  function apply(data) {
    state = data
    offset = data.now - Date.now()
    render()
  }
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

  // ——— screens ———
  function showMissing(kind) {
    $('loading').hidden = true; $('invite').hidden = true; $('hostView').hidden = true; $('missing').hidden = false
    if (kind === 'notfound') {
      $('missingTitle').textContent = 'We couldn’t find that invite'
      $('missingText').textContent = 'Check you opened the full link from your message, or ask whoever invited you for a fresh one.'
    } else if (kind === 'offline') {
      $('missingTitle').textContent = 'Couldn’t open your invite'
      $('missingText').textContent = 'Check your connection, then try again.'
      $('retry').hidden = false
    }
  }

  // ——— render: invite ———
  function render() {
    const s = state, me = s.me, ev = s.event
    $('loading').hidden = true; $('missing').hidden = true
    $('invite').hidden = view !== 'invite'; $('hostView').hidden = view !== 'host'
    const hosts = (s.hosts || []).map(first)
    const host = hosts[0] || 'the host'
    const name = first(me.name)
    document.title = `${name}, you’re invited · New Year’s Eve`

    // update banner
    if (ev.announcement) {
      $('banner').hidden = false
      $('bannerFrom').textContent = listNames(hosts)
      $('bannerWhen').textContent = ev.announced_at ? ago(ev.announced_at) : ''
      $('bannerText').textContent = ev.announcement
    } else $('banner').hidden = true

    // hero
    $('heroTitle').textContent = `You’re invited, ${name}, to New Year’s Eve`
    if (wrote !== name && view === 'invite') { wrote = name; Sparks.writeName($('nameCanvas'), name) }
    $('whenLine').textContent = `${fmtDay(ev.starts_at)} · from ${fmtTime(ev.starts_at)} · ${suburb(ev.address)}`

    // RSVP
    document.querySelectorAll('.choices button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === me.status)))
    const plusTxt = me.plus_count ? ` You + ${me.plus_count}.` : ''
    const notes = {
      pending: `Tap one so ${host} knows.`,
      yes: `You’re in.${plusTxt} See you on the 31st!`,
      maybe: `Down as a maybe.${plusTxt} Change it here once you know.`,
      no: `Gutted you can’t make it. If plans change, tap I’m in.`
    }
    $('rsvpNote').textContent = notes[me.status] || ''
    const showPlus = me.plus_allowed > 0 && (me.status === 'yes' || me.status === 'maybe')
    $('plusBox').hidden = !showPlus
    if (showPlus) {
      $('plusMax').textContent = `You can bring up to ${me.plus_allowed}.`
      $('plusOut').textContent = me.plus_count
      $('plusMinus').disabled = me.plus_count <= 0
      $('plusPlus').disabled = me.plus_count >= me.plus_allowed
      $('plusNamesWrap').hidden = me.plus_count === 0
      if (document.activeElement !== $('plusNames')) $('plusNames').value = me.plus_names || ''
    }

    // details
    $('dWhen').textContent = `${fmtDay(ev.starts_at)}, from ${fmtTime(ev.starts_at)} till 2027`
    $('dWhere').textContent = ev.address
    $('directions').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ev.address)
    document.querySelectorAll('#detailList .info').forEach(n => n.remove())
    for (const row of ev.info || []) {
      const d = el('div', 'info'); d.append(el('dt', '', row.k || 'Note'), el('dd', '', row.v)); $('detailList').append(d)
    }

    // dress code + teams
    $('dressText').textContent = ev.dress
    document.querySelectorAll('.team').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.team === me.team)))
    const six = s.counts.six, seven = s.counts.seven, tot = six + seven
    $('tallySix').style.width = tot ? (six / tot * 100) + '%' : '0'
    $('tallySeven').style.width = tot ? (seven / tot * 100) + '%' : '0'
    $('tallyText').textContent = tot ? `Team 6: ${six} · Team 7: ${seven}` : 'No one’s picked a side yet.'

    // snacks
    const snacks = s.crowd.filter(c => c.snack)
    if (me.snack && !snacks.some(c => c.me)) snacks.push({ name: me.name, snack: me.snack, me: true })
    fillList($('snackList'), snacks.map(c => ({ who: first(c.name), what: c.snack, mine: c.me })), 'No snacks claimed yet. Be the first.', () => save('save', { snack: '' }))
    $('snackInput').placeholder = me.snack ? 'Bring something else instead…' : 'I’ll bring…'

    // playlist
    fillList($('songList'), s.songs.map(x => ({ who: first(x.name), what: x.song, mine: x.name === me.name })), 'Nothing yet. Start the playlist.', () => save('save', { song: '' }))

    // predictions
    if (Array.isArray(s.predictions)) {
      $('sealedEyebrow').textContent = 'Unsealed'
      $('predTitle').textContent = '2027 predictions'
      $('predLead').textContent = s.predictions.length ? 'Revealed at midnight. Screenshot these for next year.' : 'No one sealed a prediction this year.'
      $('predForm').hidden = true
      const ul = $('predList'); ul.hidden = false; ul.replaceChildren()
      s.predictions.forEach((t, i) => { const li = el('li', '', t); li.style.animationDelay = (i * 0.12) + 's'; ul.append(li) })
    } else {
      $('predForm').hidden = false; $('predList').hidden = true
      if (document.activeElement !== $('predInput')) $('predInput').value = me.prediction || ''
      const n = s.counts.sealed
      $('sealedCount').textContent = (n === 1 ? '1 sealed so far' : `${n} sealed so far`) + (me.prediction ? ' · yours is in ✓' : '')
      $('predForm').querySelector('button').textContent = me.prediction ? 'Update it' : 'Seal it'
    }

    // crowd
    const ul = $('crowdList'); ul.replaceChildren()
    for (const c of s.crowd) {
      const li = el('li', (c.status === 'maybe' ? 'maybe ' : '') + (c.team ? 't' + c.team : ''), c.name + (c.me ? ' (you)' : ''))
      if (c.plus) li.append(el('span', 'plus-n', '+' + c.plus))
      if (c.status === 'maybe') li.title = 'Maybe'
      ul.append(li)
    }
    const k = s.counts
    const bits = [`${k.heads} going`]
    if (k.maybe) bits.push(`${k.maybe} maybe`)
    if (k.pending) bits.push(`${k.pending} still to reply`)
    $('crowdNote').textContent = bits.join(' · ')

    $('hostedBy').textContent = hosts.length ? 'Hosted by ' + listNames(hosts) : ''
    $('hostOpen').hidden = !me.is_host
    if (view === 'host') renderHost()
  }

  function fillList(ul, rows, empty, onRemove) {
    ul.replaceChildren()
    if (!rows.length) { ul.append(el('li', 'empty', empty)); return }
    for (const r of rows) {
      const li = el('li', r.mine ? 'mine' : '')
      li.append(el('span', 'who', r.who), el('span', 'what', r.what))
      if (r.mine) { const x = el('button', 'x', 'Remove'); x.type = 'button'; x.onclick = () => onRemove(); li.append(x) }
      ul.append(li)
    }
  }

  // ——— render: host ———
  const replyLabel = { pending: 'Waiting', yes: 'I’m in', maybe: 'Maybe', no: 'Can’t' }
  function renderHost() {
    const s = state, g = s.guests || [], k = s.counts
    const st = $('stats'); st.replaceChildren()
    const stat = (n, label, cls) => { const d = el('div', 'stat ' + (cls || '')); d.append(el('b', '', n), el('span', '', label)); st.append(d) }
    stat(k.heads, 'Going', 'going'); stat(k.maybe, 'Maybe'); stat(k.no, 'Can’t'); stat(k.pending, 'Waiting')
    const guests = g.filter(x => !x.is_host)
    const opened = guests.filter(x => x.opened_at).length
    st.append(el('p', 'wide', `Going includes plus-ones. ${opened} of ${guests.length} guests have opened their invite.`))

    if (!typing($('guestRows'))) {
      const ul = $('guestRows'); ul.replaceChildren()
      for (const x of g) ul.append(guestRow(x))
    }

    if (document.activeElement !== $('annInput')) $('annInput').value = s.event.announcement || ''
    $('annClear').hidden = !s.event.announcement

    if (!detailsDirty) {
      const ev = s.event
      $('fAddress').value = ev.address
      $('fStart').value = hhmm(ev.starts_at)
      $('fDress').value = ev.dress
      const rows = $('infoRows'); rows.replaceChildren()
      const info = (ev.info || []).slice(0, 4)
      while (info.length < 4) info.push({ k: '', v: '' })
      info.forEach((r, i) => {
        const d = el('div', 'info-row')
        const a = el('input'); a.maxLength = 24; a.placeholder = 'Label'; a.value = r.k; a.setAttribute('aria-label', `Detail ${i + 1} label`)
        const b = el('input'); b.maxLength = 160; b.placeholder = 'e.g. Parking on the street'; b.value = r.v; b.setAttribute('aria-label', `Detail ${i + 1} text`)
        d.append(a, b); rows.append(d)
      })
    }

    fillList($('hostSongs'), s.songs.map(x => ({ who: first(x.name), what: x.song })), 'No requests yet.')
    $('hostSealed').textContent = Array.isArray(s.predictions)
      ? `${s.predictions.length} ${s.predictions.length === 1 ? 'prediction is' : 'predictions are'} now unsealed on the invite.`
      : `${k.sealed} ${k.sealed === 1 ? 'prediction' : 'predictions'} sealed. They unlock for everyone, you included, at midnight.`
  }

  function guestRow(x) {
    const li = el('li', 'guest')
    const top = el('div', 'g-top')
    top.append(el('span', 'g-name', x.name))
    if (x.is_host) top.append(el('span', 'pill host', 'Host'))
    top.append(el('span', 'pill ' + x.status, replyLabel[x.status]))
    li.append(top)

    const meta = []
    if (x.plus_allowed) meta.push(x.status === 'yes' || x.status === 'maybe' ? `Bringing ${x.plus_count} of ${x.plus_allowed}` : `Up to +${x.plus_allowed}`)
    if (x.plus_names) meta.push(x.plus_names)
    if (x.snack) meta.push('Snack: ' + x.snack)
    if (x.team) meta.push('Team ' + x.team)
    const m = el('p', 'g-meta', meta.join(' · '))
    if (!x.is_host) {
      if (meta.length) m.append(' · ')
      m.append(el('span', x.opened_at ? 'seen' : '', x.opened_at ? 'Opened ' + ago(x.opened_at) : 'Not opened yet'))
    }
    li.append(m)

    const act = el('div', 'g-actions')
    if (!x.is_host || x.id !== state.me.id) {
      const send = el('button', 'send', 'Send invite'); send.type = 'button'; send.onclick = () => sendInvite(x); act.append(send)
    }
    const cp = el('button', '', x.id === state.me.id ? 'Copy my host link' : 'Copy link'); cp.type = 'button'
    cp.onclick = async () => toast(await copy(link(x.code)) ? 'Link copied' : 'Couldn’t copy. Long-press the address bar instead.', false)
    const ed = el('button', '', editing === x.id ? 'Close' : 'Edit'); ed.type = 'button'
    ed.onclick = () => { editing = editing === x.id ? null : x.id; removeArmed = null; renderHost() }
    act.append(cp, ed)
    li.append(act)
    if (editing === x.id) li.append(editPanel(x))
    return li
  }

  function select(opts, value) {
    const s = el('select')
    for (const [v, t] of opts) { const o = el('option', '', t); o.value = v; if (String(v) === String(value)) o.selected = true; s.append(o) }
    return s
  }
  function editPanel(x) {
    const f = el('div', 'g-edit')
    const lab = (text, input, cls) => { const l = el('label', cls || ''); l.append(el('span', '', text), input); return l }
    const reply = select(Object.entries(replyLabel), x.status)
    const bringing = select([...Array(x.plus_allowed + 1).keys()].map(n => [n, String(n)]), x.plus_count)
    const allowed = select([...Array(7).keys()].map(n => [n, String(n)]), x.plus_allowed)
    const nm = el('input'); nm.value = x.name; nm.maxLength = 30
    f.append(lab('Their reply', reply), lab('Plus-ones coming', bringing), lab('Plus-ones allowed', allowed), lab('Name', nm))
    const chk = el('label', 'check full'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = x.is_host
    if (x.id === state.me.id) cb.disabled = true
    chk.append(cb, document.createTextNode('Co-host (can see these tools)')); f.append(chk)
    const row = el('div', 'row')
    const sv = el('button', 'save', 'Save'); sv.type = 'button'
    sv.onclick = async () => {
      const ok = await save('host_update', { id: x.id, name: nm.value, plus_allowed: allowed.value, status: reply.value, plus_count: bringing.value, is_host: cb.checked ? 'true' : 'false' }, sv)
      if (ok) { editing = null; renderHost(); toast('Saved') }
    }
    row.append(sv)
    if (x.id !== state.me.id) {
      const rm = el('button', 'remove', removeArmed === x.id ? 'Tap again to remove' : 'Remove from list'); rm.type = 'button'
      rm.onclick = async () => {
        if (removeArmed !== x.id) { removeArmed = x.id; rm.textContent = 'Tap again to remove'; setTimeout(() => { if (removeArmed === x.id) { removeArmed = null; rm.textContent = 'Remove from list' } }, 4000); return }
        const ok = await save('host_remove', { id: x.id }, rm)
        if (ok) { editing = null; removeArmed = null; renderHost(); toast(`${x.name} removed`) }
      }
      row.append(rm)
    }
    f.append(row)
    return f
  }

  async function sendInvite(x) {
    const text = `Hey ${first(x.name)}! You’re invited to New Year’s Eve ✨ Open your invite and RSVP here: ${link(x.code)}`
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
    $('countdown').textContent = now < start ? `${dur(start - now)} until doors open`
      : now < mid ? `The party’s on · ${dur(mid - now)} to midnight`
      : 'Happy New Year! Welcome to 2027 ✦'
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
  $('plusNames').addEventListener('change', () => save('save', { status: state.me.status, plus_count: state.me.plus_count, plus_names: $('plusNames').value }).then(ok => ok && toast('Saved')))
  $('plusNames').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('plusNames').blur() } })

  document.querySelectorAll('.team').forEach(b => b.addEventListener('click', async () => {
    const t = state.me.team === b.dataset.team ? '' : b.dataset.team
    const ok = await save('save', { team: t }, b)
    if (ok && t) Sparks.burstAt(b, { n: 60, col: t === '6' ? Sparks.colours.EMBER : Sparks.colours.FROST, speed: 4 })
  }))

  $('snackForm').addEventListener('submit', async e => {
    e.preventDefault()
    const v = $('snackInput').value.trim(); if (!v) { $('snackInput').focus(); return }
    if (await save('save', { snack: v }, e.submitter)) { $('snackInput').value = ''; toast('Snack claimed') }
  })
  $('songForm').addEventListener('submit', async e => {
    e.preventDefault()
    const v = $('songInput').value.trim(); if (!v) { $('songInput').focus(); return }
    if (await save('save', { song: v }, e.submitter)) { $('songInput').value = ''; toast('Added to the playlist') }
  })
  $('predForm').addEventListener('submit', async e => {
    e.preventDefault()
    const v = $('predInput').value.trim(); if (!v) { $('predInput').focus(); return }
    const btn = $('predForm').querySelector('button')
    if (await save('save', { prediction: v }, btn)) { $('predInput').blur(); toast('Sealed until midnight ✦'); Sparks.burstAt(btn, { n: 40, speed: 3 }) }
  })

  $('calendar').onclick = () => {
    const ev = state.event, s = new Date(ev.starts_at), e = new Date(Math.max(s.getTime() + 3600e3, Date.parse(ev.midnight) + 2 * 3600e3))
    const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    const ic = t => String(t).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
    const desc = [...(ev.info || []).map(i => `${i.k}: ${i.v}`), `Dress code: 6 7. ${ev.dress}`, `Your invite: ${link(code)}`].join('\n')
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NYE 6-7//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      `UID:nye-2026-${code}@jayjett.github.io`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`,
      `SUMMARY:${ic('New Year’s Eve ✦ 6 → 7')}`, `LOCATION:${ic(ev.address)}`, `DESCRIPTION:${ic(desc)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
    const a = el('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'new-years-eve.ics'
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500)
  }

  // ——— events: host ———
  $('hostOpen').onclick = () => { view = 'host'; history.replaceState(null, '', location.pathname + location.search + '#host'); render(); scrollTo(0, 0) }
  $('hostClose').onclick = () => { view = 'invite'; history.replaceState(null, '', location.pathname + location.search); render(); scrollTo(0, 0) }
  $('copyAll').onclick = async () => {
    const text = (state.guests || []).filter(x => !x.is_host).map(x => `${x.name}: ${link(x.code)}`).join('\n')
    toast(await copy(text) ? 'All guest links copied' : 'Couldn’t copy the links', false)
  }
  $('addGuest').addEventListener('submit', async e => {
    e.preventDefault()
    const n = $('addName').value.trim(); if (!n) return
    if (await save('host_add', { name: n, plus_allowed: $('addPlus').value }, e.submitter)) { $('addName').value = ''; $('addPlus').value = '0'; toast(`${n} added. Send them their invite.`) }
  })
  $('annForm').addEventListener('submit', async e => {
    e.preventDefault()
    const v = $('annInput').value.trim(); if (!v) { $('annInput').focus(); return }
    if (await save('host_event', { announcement: v }, e.submitter)) { $('annInput').blur(); toast('Update posted to the invite') }
  })
  $('annClear').onclick = async () => { if (await save('host_event', { announcement: '' }, $('annClear'))) { $('annInput').value = ''; toast('Update removed') } }
  $('detailsForm').addEventListener('input', () => { detailsDirty = true })
  $('detailsForm').addEventListener('submit', async e => {
    e.preventDefault()
    const info = [...document.querySelectorAll('#infoRows .info-row')].map(r => { const [a, b] = r.querySelectorAll('input'); return { k: a.value.trim(), v: b.value.trim() } }).filter(r => r.v)
    const day = parts(state.event.starts_at, { year: 'numeric', month: '2-digit', day: '2-digit' })
    const t = $('fStart').value || hhmm(state.event.starts_at)
    const ok = await save('host_event', { address: $('fAddress').value, dress: $('fDress').value, info, starts_at: `${day.year}-${day.month}-${day.day}T${t}:00+13:00` }, e.submitter)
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
      if (data.me.is_host && location.hash === '#host') view = 'host'
      apply(data)
      tick()
    } catch (e) { showMissing('offline') }
  }

  Sparks.attachHero($('hero'))
  setInterval(tick, 1000)
  setInterval(refresh, 25000)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh() })
  start()
})()
