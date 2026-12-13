// Spark: sound and motion only on real learning events (an unaided correct
// recall, a level reached). Nothing fires for just opening the app.
// Sounds are synthesised with Web Audio, so there are no asset files.

let ctx: AudioContext | null = null
function audio() {
  ctx ??= new AudioContext()
  return ctx
}

/** A short "net swish": filtered noise sweep plus a soft pop. */
export function swish() {
  try {
    const a = audio()
    const t = a.currentTime
    const len = 0.35
    const buf = a.createBuffer(1, Math.floor(a.sampleRate * len), a.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2)
    const src = a.createBufferSource()
    src.buffer = buf
    const bp = a.createBiquadFilter()
    bp.type = 'bandpass'
    bp.Q.value = 1.2
    bp.frequency.setValueAtTime(5200, t)
    bp.frequency.exponentialRampToValueAtTime(1400, t + len)
    const g = a.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.03)
    g.gain.exponentialRampToValueAtTime(0.0001, t + len)
    src.connect(bp).connect(g).connect(a.destination)
    src.start(t)
  } catch {
    /* audio is optional */
  }
}

/** A rising two-note chime for a level reached. */
export function chime() {
  try {
    const a = audio()
    const t = a.currentTime
    ;[523.25, 783.99].forEach((f, i) => {
      const o = a.createOscillator()
      const g = a.createGain()
      o.type = 'triangle'
      o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t + i * 0.12)
      g.gain.exponentialRampToValueAtTime(0.2, t + i * 0.12 + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.5)
      o.connect(g).connect(a.destination)
      o.start(t + i * 0.12)
      o.stop(t + i * 0.12 + 0.55)
    })
  } catch {
    /* audio is optional */
  }
}
