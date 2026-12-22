// How sharply to draw. Watches the time between frames and moves one step at a time, in both directions.
// A real graphics chip never goes below 1.25 pixels per point, where the picture is a little soft but never blocky.
// Only a machine drawing in software goes lower. One-off hitches (typing, a keyboard opening, a photo loading) are ignored.
export function makeQuality({ device = 1, soft = false } = {}) {
  const top = Math.min(device, soft ? 2 : 2.5), least = Math.min(device, soft ? .7 : 1.25)
  const steps = [top, ...[2, 1.7, 1.45, 1.25, 1, .85, .7].filter(s => s < top - .05 && s >= least)]
  let i = 0, lite = false, mode = 'front', sum = 0, gaps = [], good = 0, bad = 0, quiet = 0, tried = -1e9, shut = false
  const highest = () => { if (mode === 'front') return 0; const k = steps.findIndex(s => s <= 2); return k < 0 ? 0 : k }
  const clear = () => { sum = 0; gaps = [] }
  i = highest()
  return {
    steps, soft, get dpr() { return steps[i] }, get lite() { return lite }, get mode() { return mode },
    // start again for a new kind of scene; on landing, give the front page a step more than the flight could hold
    enter(m) { mode = m; clear(); good = bad = 0; shut = false; tried = -1e9; if (m === 'front' && !soft) { lite = false; i-- } i = Math.min(steps.length - 1, Math.max(highest(), i)) },
    // a measured guess to start from
    hint(d) { let k = steps.findIndex(s => s <= d + .01); if (k < 0) k = steps.length - 1; i = Math.max(highest(), k); clear() },
    hush(until) { quiet = Math.max(quiet, until); clear() },
    // returns true when something should change on screen
    frame(gap, now) {
      if (gap > 250 || now < quiet) { clear(); return false }
      gaps.push(gap); sum += gap
      if (sum < (soft ? 500 : 1200) || gaps.length < 8) return false
      const s = gaps.slice().sort((a, b) => a - b), mid = s[s.length >> 1], late = s.filter(g => g > 42).length / s.length; clear()
      if (mid > 37 || late > (soft ? .2 : .3)) {
        good = 0; if (++bad < (!soft && mode === 'front' && mid < 60 ? 2 : 1)) return false
        bad = 0; if (now - tried < 7000) shut = true
        if (i < steps.length - 1) { i = Math.min(steps.length - 1, i + (mid > 60 ? 2 : 1)); return true }
        if (!lite) { lite = true; return true }
        return false
      }
      bad = 0; if (shut || ++good < (soft ? 9 : 3)) return false
      good = 0; if (lite) { lite = false; tried = now; return true }
      if (i > highest()) { i--; tried = now; return true }
      return false
    }
  }
}
// true when the browser is drawing in software because there is no usable graphics chip
export function noChip() {
  try { const gl = document.createElement('canvas').getContext('webgl2'), e = gl.getExtension('WEBGL_debug_renderer_info'), n = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)), x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n) } catch (e) { return false }
}
