// Sparkler engine: ambient glitter, sparkler sparks that fork like the real thing,
// bursts, a midnight finale, and the light-written name in the hero.
const Sparks = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const sky = document.getElementById('sky')
  const ctx = sky.getContext('2d')
  const GOLD = [255, 211, 122], WHITE = [255, 247, 232], EMBER = [255, 107, 74], FROST = [143, 227, 255]
  let W = 0, H = 0, DPR = 1, sharp = 1.5, slow = 17, parts = [], glints = [], frame = 0, last = 0, quiet = false, ear = {}

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, sharp)
    W = innerWidth; H = innerHeight
    sky.width = Math.round(W * DPR); sky.height = Math.round(H * DPR)
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    const n = Math.round(Math.min(90, W * H / 12000))
    glints = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.1 + 0.3, p: Math.random() * Math.PI * 2,
      s: 0.4 + Math.random() * 1.4, star: Math.random() < 0.18
    }))
    if (reduce) drawGlints(0)
  }

  function drawGlints(t) {
    if (quiet) return
    for (const g of glints) {
      const a = reduce ? 0.45 : 0.18 + 0.5 * Math.pow((Math.sin(g.p + t * 0.001 * g.s) + 1) / 2, 3)
      ctx.fillStyle = `rgba(255,226,170,${a})`
      ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 7); ctx.fill()
      if (g.star && a > 0.45) {
        const l = g.r * 7 * a
        ctx.strokeStyle = `rgba(255,240,210,${a * 0.6})`; ctx.lineWidth = 0.6
        ctx.beginPath(); ctx.moveTo(g.x - l, g.y); ctx.lineTo(g.x + l, g.y); ctx.moveTo(g.x, g.y - l); ctx.lineTo(g.x, g.y + l); ctx.stroke()
      }
    }
  }

  // A spark: short bright streak; some fork once into smaller sparks, like a sparkler.
  function spark(x, y, o = {}) {
    if (parts.length > 900) return
    const ang = o.ang ?? Math.random() * Math.PI * 2
    const sp = (o.speed ?? 2.2) * (0.45 + Math.random() * 0.9)
    parts.push({
      x, y, px: x, py: y, vx: Math.cos(ang) * sp + (o.vx || 0), vy: Math.sin(ang) * sp + (o.vy || 0),
      life: 0, max: (o.life ?? 520) * (0.55 + Math.random() * 0.7), col: o.col || GOLD,
      w: o.w ?? 1.3, fork: o.fork ?? (Math.random() < 0.35 ? 1 : 0), g: o.g ?? 0.025, drag: o.drag ?? 0.965
    })
  }

  function emit(x, y, n = 4, o = {}) {
    if (reduce) return
    for (let i = 0; i < n; i++) spark(x, y, o)
    wake()
  }

  function burst(x, y, o = {}) {
    if (ear.burst) ear.burst(x / Math.max(1, W) * 2 - 1, o.n ?? 70)
    if (reduce) return
    const n = o.n ?? 70, col = o.col || GOLD
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + Math.random() * 0.2
      spark(x, y, { ang, speed: (o.speed ?? 5.2), life: o.life ?? 1100, col: Math.random() < 0.25 ? WHITE : col, w: 1.6, fork: Math.random() < 0.5 ? 1 : 0, g: 0.04, drag: 0.955 })
    }
    wake()
  }

  function burstAt(el, o) {
    const r = el.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, o)
  }

  let finaleUntil = 0
  function finale(ms = 14000) {
    if (reduce) return
    finaleUntil = performance.now() + ms
    const fire = () => {
      if (performance.now() > finaleUntil) return
      const cols = [GOLD, EMBER, FROST, WHITE]
      burst(W * (0.12 + Math.random() * 0.76), H * (0.12 + Math.random() * 0.45), { col: cols[Math.floor(Math.random() * 4)], n: 60 + Math.floor(Math.random() * 50), speed: 4 + Math.random() * 3, life: 1300 })
      setTimeout(fire, 260 + Math.random() * 520)
    }
    fire()
  }

  let awake = false
  function wake() { if (!awake) { awake = true; last = performance.now(); requestAnimationFrame(loop) } }

  function loop(t) {
    const gap = t - last, dt = Math.min(48, gap) || 16; last = t
    // fewer pixels if this phone can't keep the sparks above 24 frames a second
    if (gap > 0 && gap < 400) { slow = slow * .85 + gap * .15; if (slow > 37 && sharp > .75) { sharp *= .7; slow = 17; resize() } }
    const k = dt / 16.67
    ctx.clearRect(0, 0, W, H)
    drawGlints(t)
    ctx.globalCompositeOperation = 'lighter'
    const born = []
    for (const p of parts) {
      p.life += dt
      p.px = p.x; p.py = p.y
      p.vx *= Math.pow(p.drag, k); p.vy = p.vy * Math.pow(p.drag, k) + p.g * k
      p.x += p.vx * k; p.y += p.vy * k
      const f = 1 - p.life / p.max
      if (p.fork && p.life > p.max * 0.45) {
        p.fork = 0
        for (let i = 0; i < 2 + (Math.random() < 0.5 ? 1 : 0); i++) born.push([p.x, p.y, { speed: 1.4, life: p.max * 0.5, col: WHITE, w: 0.8, fork: 0 }])
      }
      if (f <= 0) continue
      const [r, g, b] = p.col
      const tail = 2.6
      ctx.strokeStyle = `rgba(${r},${g},${b},${Math.min(1, f * 1.4)})`
      ctx.lineWidth = p.w * (0.5 + f * 0.7)
      ctx.beginPath(); ctx.moveTo(p.x - p.vx * tail, p.y - p.vy * tail); ctx.lineTo(p.x, p.y); ctx.stroke()
    }
    parts = parts.filter(p => p.life < p.max)
    for (const [x, y, o] of born) spark(x, y, o)
    ctx.globalCompositeOperation = 'source-over'
    if (parts.length || (!reduce && !quiet)) requestAnimationFrame(loop)
    else awake = false
  }

  // The hero name, written in sparkler light like a long-exposure photo.
  async function writeName(canvas, text, instant = false, max = 150) {
    const box = canvas.parentElement
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    try { await document.fonts.load('120px Sacramento') } catch (e) {}
    const cw = Math.min(box.clientWidth, 720)
    const c = canvas.getContext('2d')
    let size = 150
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'
    c.font = `${size}px Sacramento`
    const m0 = c.measureText(text)
    const inkW = Math.max(m0.width, (m0.actualBoundingBoxLeft || 0) + (m0.actualBoundingBoxRight || m0.width))
    size = Math.max(28, Math.min(max, Math.floor(size * (cw * 0.88) / Math.max(1, inkW))))
    const font = `${size}px Sacramento`
    c.font = font
    const mt = c.measureText(text)
    const asc = mt.actualBoundingBoxAscent || size * 0.8, desc = mt.actualBoundingBoxDescent || size * 0.3
    const pad = Math.round(size * 0.16)
    const ch = Math.ceil(asc + desc + pad * 2), baseY = pad + asc
    const baseX = cw / 2 + ((mt.actualBoundingBoxLeft || 0) - (mt.actualBoundingBoxRight || 0)) / 2
    canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px'
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr)
    c.setTransform(dpr, 0, 0, dpr, 0, 0)

    // The glow is slow to draw, so the whole name is drawn once and then uncovered
    const ready = document.createElement('canvas'); ready.width = canvas.width; ready.height = canvas.height
    { const k = ready.getContext('2d'); k.setTransform(dpr, 0, 0, dpr, 0, 0); k.font = font; k.textAlign = 'center'; k.textBaseline = 'alphabetic'
      k.shadowColor = 'rgba(255,150,60,0.9)'; k.shadowBlur = size * 0.22; k.fillStyle = 'rgba(255,190,110,0.55)'; k.fillText(text, baseX, baseY)
      k.shadowColor = 'rgba(255,214,140,1)'; k.shadowBlur = size * 0.07; k.fillStyle = '#FFF4DC'; k.fillText(text, baseX, baseY) }
    const drawText = clipX => { c.clearRect(0, 0, cw, ch); const w = Math.round(Math.min(cw, clipX) * dpr); if (w > 0) c.drawImage(ready, 0, 0, w, ready.height, 0, 0, w / dpr, ready.height / dpr) }

    if (reduce || instant) { drawText(cw); return }

    // Map of where the ink is in each column so the spark head can follow the strokes.
    const m = document.createElement('canvas'); m.width = Math.ceil(cw); m.height = Math.ceil(ch)
    const mc = m.getContext('2d'); mc.font = font; mc.textAlign = 'center'; mc.textBaseline = 'alphabetic'
    mc.fillStyle = '#000'; mc.fillText(text, baseX, baseY)
    const px = mc.getImageData(0, 0, m.width, m.height).data
    const cols = []
    let x0 = m.width, x1 = 0
    for (let x = 0; x < m.width; x++) {
      const ys = []
      for (let y = 0; y < m.height; y += 2) if (px[(y * m.width + x) * 4 + 3] > 60) ys.push(y)
      cols.push(ys)
      if (ys.length) { x0 = Math.min(x0, x); x1 = Math.max(x1, x) }
    }
    if (x1 <= x0) { drawText(cw); return }

    const dur = 900 + text.length * 210
    let headY = ch / 2, start = null
    if (ear.write) ear.write(true)
    await new Promise(done => {
      const step = (t) => {
        if (start === null) start = t
        const q = Math.min(1, (t - start) / dur)
        const e = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2
        const x = x0 - 6 + (x1 - x0 + 12) * e
        const ys = cols[Math.max(0, Math.min(cols.length - 1, Math.round(x)))] || []
        if (ys.length) {
          let best = ys[0]
          for (const y of ys) if (Math.abs(y - headY) < Math.abs(best - headY)) best = y
          headY += (best - headY) * 0.4
        }
        drawText(x)
        // white-hot head
        const g = c.createRadialGradient(x, headY, 0, x, headY, size * 0.16)
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,228,160,.85)'); g.addColorStop(1, 'rgba(255,170,80,0)')
        c.fillStyle = g; c.beginPath(); c.arc(x, headY, size * 0.16, 0, 7); c.fill()
        const r = canvas.getBoundingClientRect()
        emit(r.left + x * (r.width / cw), r.top + headY * (r.height / ch), 5, { speed: 2.6, life: 480 })
        if (q < 1) requestAnimationFrame(step)
        else { drawText(cw); if (ear.write) ear.write(false); done() }
      }
      requestAnimationFrame(step)
    })
  }

  // A sparkler on the mouse in the hero; a pop of sparks on tap.
  function attachHero(el) {
    if (reduce) return
    let lastEmit = 0
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return
      const now = performance.now(); if (now - lastEmit < 16) return; lastEmit = now
      emit(e.clientX, e.clientY, 3, { speed: 2.1, life: 420 })
    })
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('button,a,input,textarea,select')) return
      for (let i = 0; i < 26; i++) spark(e.clientX, e.clientY, { speed: 3.6, life: 700, fork: Math.random() < 0.5 ? 1 : 0 })
      wake()
    })
  }

  // The house scene has its own stars, so the drifting glitter rests while it is showing.
  function setQuiet(on) { if (on === quiet) return; quiet = on; ctx.clearRect(0, 0, W, H); if (on) return; if (reduce) drawGlints(0); else wake() }

  addEventListener('resize', resize)
  resize()
  if (!reduce) wake()

  return { emit, burst, burstAt, finale, writeName, attachHero, setQuiet, listen(f) { ear = f }, reduce, colours: { GOLD, WHITE, EMBER, FROST } }
})()
