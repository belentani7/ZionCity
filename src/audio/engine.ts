import type { TrackData } from '../data/belentani'
import type { StemKey } from '../state/universe'

// Reference scalar relative to A4=440
const getTuningScalar = (hz: 432 | 440) => (hz === 432 ? 432 / 440 : 1.0)

// F# minor canonical Motivo Firma: 5 - b6 - 5 - 4 - b3 - 2 - 1 (plus 8va octave jump)
export const MOTIF_KEYS = [
  { degree: '5', note: 'C#4', baseHz: 277.18 },
  { degree: '♭6', note: 'D4', baseHz: 293.66 },
  { degree: '5', note: 'C#4', baseHz: 277.18 },
  { degree: '4', note: 'B3', baseHz: 246.94 },
  { degree: '♭3', note: 'A3', baseHz: 220.0 },
  { degree: '2', note: 'G#3', baseHz: 207.65 },
  { degree: '1', note: 'F#3', baseHz: 185.0 },
  { degree: '8va', note: 'F#4', baseHz: 369.99 },
] as const

interface MotifSpec {
  stepSec: number
  notes: number[]
  padChord: number[]
  type: OscillatorType
  sweep: number
  octaveLift: boolean
  rhythmMask: number[]
}

const MOTIF_PATTERNS: Record<TrackData['motif'], MotifSpec> = {
  judas: {
    stepSec: 0.227,
    notes: [277.18, 293.66, 277.18, 246.94, 220.0, 207.65, 185.0, 185.0],
    padChord: [185.0, 220.0, 277.18, 329.63],
    type: 'sawtooth',
    sweep: -32,
    octaveLift: true,
    rhythmMask: [2, 0, 1, 2, 0, 1, 2, 1],
  },
  deuda: {
    stepSec: 0.312,
    notes: [185.0, 277.18, 293.66, 277.18, 246.94, 220.0, 207.65, 185.0],
    padChord: [146.83, 185.0, 220.0, 277.18],
    type: 'triangle',
    sweep: 0,
    octaveLift: true,
    rhythmMask: [2, 0, 0, 1, 2, 0, 1, 0],
  },
  apaga: {
    stepSec: 0.278,
    notes: [130.81, 155.56, 196.0, 233.08, 207.65, 196.0, 155.56, 130.81],
    padChord: [130.81, 155.56, 196.0, 233.08],
    type: 'sine',
    sweep: -8,
    octaveLift: false,
    rhythmMask: [2, 1, 0, 1, 2, 0, 1, 1],
  },
  therapist: {
    stepSec: 0.34,
    notes: [220.0, 329.63, 440.0, 523.25, 392.0, 329.63, 261.63, 220.0],
    padChord: [220.0, 261.63, 329.63, 392.0],
    type: 'sine',
    sweep: 10,
    octaveLift: false,
    rhythmMask: [2, 0, 1, 0, 2, 0, 1, 0],
  },
  monamour: {
    stepSec: 0.326,
    notes: [196.0, 246.94, 293.66, 369.99, 293.66, 246.94, 196.0, 246.94],
    padChord: [196.0, 246.94, 293.66, 369.99],
    type: 'triangle',
    sweep: 0,
    octaveLift: false,
    rhythmMask: [2, 0, 1, 0, 1, 2, 0, 1],
  },
  song: {
    stepSec: 0.3,
    notes: [164.81, 196.0, 246.94, 329.63, 293.66, 246.94, 196.0, 164.81],
    padChord: [164.81, 196.0, 246.94, 329.63],
    type: 'sine',
    sweep: 0,
    octaveLift: false,
    rhythmMask: [2, 0, 0, 1, 2, 0, 1, 0],
  },
}

class AudioEngine {
  ctx: AudioContext | null = null
  master: GainNode | null = null
  analyser: AnalyserNode | null = null
  micAnalyser: AnalyserNode | null = null
  level = 0
  beatPulse = 0
  started = false
  enabled = true
  tuningHz: 432 | 440 = 432
  activeMotif: TrackData['motif'] | null = null
  micActive = false

  private stems: Record<StemKey, boolean> = {
    sub: true,
    pad: true,
    rhythm: true,
    lead: true,
  }
  private stemBuses: Partial<Record<StemKey, GainNode>> = {}
  private freq = new Uint8Array(64)
  private droneNodes: AudioNode[] = []
  private droneOscs: { osc: OscillatorNode; base440: number }[] = []
  private lfo: OscillatorNode | null = null
  private nextStepTime = 0
  private motifStep = 0
  private prevLow = 0
  private noiseBuffer: AudioBuffer | null = null
  private spectrumListener: ((bins: Uint8Array) => void) | null = null
  private spectrumListeners = new Set<(bins: Uint8Array) => void>()

  // Custom 6-12 min user audio file or built-in MP3 pipeline
  private fileEl: HTMLAudioElement | null = null
  private fileUrl: string | null = null
  private fileUrlIsObjectUrl = false
  private fileSource: MediaElementAudioSourceNode | null = null
  private fileGain: GainNode | null = null
  private fileLoaded = false
  private onEndedCb: (() => void) | null = null

  // Live microphone stream pipeline (strictly isolated from ctx.destination)
  private micStream: MediaStream | null = null
  private micSource: MediaStreamAudioSourceNode | null = null

  async start() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') {
        await this.ctx.resume()
      }
      return
    }
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    this.ctx = new Ctx()
    await this.ctx.resume()
    this.master = this.ctx.createGain()
    this.master.gain.value = this.enabled && !this.fileLoaded ? 0.45 : 0
    this.analyser = this.ctx.createAnalyser()
    this.analyser.fftSize = 128
    this.analyser.smoothingTimeConstant = 0.82
    const comp = this.ctx.createDynamicsCompressor()
    comp.threshold.value = -16
    comp.ratio.value = 3.5
    this.master.connect(comp)
    comp.connect(this.analyser)
    this.analyser.connect(this.ctx.destination)

    ;(['sub', 'pad', 'rhythm', 'lead'] as StemKey[]).forEach((key) => {
      const bus = this.ctx!.createGain()
      bus.gain.value = this.stems[key] ? 1.0 : 0.0
      bus.connect(this.master!)
      this.stemBuses[key] = bus
    })

    this.noiseBuffer = this.buildNoiseBuffer(0.35)
    this.buildDrone()
    this.started = true
  }

  private buildNoiseBuffer(seconds: number): AudioBuffer {
    const ctx = this.ctx!
    const len = Math.floor(ctx.sampleRate * seconds)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) {
      d[i] = Math.random() * 2 - 1
    }
    return buf
  }

  private buildDrone() {
    const ctx = this.ctx!
    const subBus = this.stemBuses.sub || this.master!
    const padBus = this.stemBuses.pad || this.master!
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 340
    filter.Q.value = 5.0
    const droneGain = ctx.createGain()
    droneGain.gain.value = 0.14
    const conv = ctx.createConvolver()
    conv.buffer = this.impulse(2.8, 2.2)
    const wet = ctx.createGain()
    wet.gain.value = 0.34

    // Base 440 reference pitches -> scaled dynamically to 432/440
    const baseSpecs = [
      { f: 55.0, type: 'sawtooth' as OscillatorType, g: 0.22, bus: subBus },
      { f: 55.46, type: 'sawtooth' as OscillatorType, g: 0.16, bus: subBus },
      { f: 110.0, type: 'sine' as OscillatorType, g: 0.36, bus: padBus },
      { f: 220.0, type: 'sine' as OscillatorType, g: 0.14, bus: padBus },
    ]
    const scalar = getTuningScalar(this.tuningHz)

    baseSpecs.forEach((spec) => {
      const o = ctx.createOscillator()
      o.type = spec.type
      o.frequency.value = spec.f * scalar
      const g = ctx.createGain()
      g.gain.value = spec.g
      o.connect(g)
      g.connect(filter)
      o.start()
      this.droneOscs.push({ osc: o, base440: spec.f })
      this.droneNodes.push(o, g)
    })

    this.lfo = ctx.createOscillator()
    this.lfo.frequency.value = 0.06
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 175
    this.lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    this.lfo.start()

    filter.connect(droneGain)
    droneGain.connect(subBus)
    droneGain.connect(conv)
    conv.connect(wet)
    wet.connect(padBus)
    this.droneNodes.push(filter, droneGain, conv, wet, this.lfo, lfoGain)
  }

  private impulse(seconds: number, decay: number): AudioBuffer {
    const ctx = this.ctx!
    const rate = ctx.sampleRate
    const len = Math.floor(rate * seconds)
    const buf = ctx.createBuffer(2, len, rate)
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c)
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay)
      }
    }
    return buf
  }

  setEnabled(on: boolean) {
    this.enabled = on
    if (!on) this.stopMotif()
    if (this.master && this.ctx) {
      const target = on && !this.fileLoaded ? 0.45 : 0
      this.master.gain.linearRampToValueAtTime(target, this.ctx.currentTime + 0.18)
    }
  }

  // --- Custom Audio File & Static URL Loading / Transport Sync ---
  private async attachAudioSrc(url: string, isObjectUrl: boolean, onEnded?: () => void): Promise<number> {
    await this.start()
    this.unloadFile()
    this.stopMic()
    this.onEndedCb = onEnded ?? null

    const el = new Audio()
    el.src = url
    el.crossOrigin = 'anonymous'
    el.preload = 'auto'
    el.loop = false

    const duration = await new Promise<number>((resolve, reject) => {
      const clean = () => {
        el.removeEventListener('loadedmetadata', onMeta)
        el.removeEventListener('error', onErr)
      }
      const onMeta = () => {
        clean()
        resolve(Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 900)
      }
      const onErr = () => {
        clean()
        reject(new Error('Audio format could not be decoded'))
      }
      el.addEventListener('loadedmetadata', onMeta)
      el.addEventListener('error', onErr)
    })

    if (this.ctx && this.analyser) {
      this.fileSource = this.ctx.createMediaElementSource(el)
      this.fileGain = this.ctx.createGain()
      this.fileGain.gain.value = 1.0
      this.fileSource.connect(this.fileGain)
      this.fileGain.connect(this.analyser)
    }

    el.addEventListener('ended', () => {
      this.onEndedCb?.()
    })

    this.fileEl = el
    this.fileUrl = url
    this.fileUrlIsObjectUrl = isObjectUrl
    this.fileLoaded = true

    // Duck procedural drone gently while custom track owns the stage
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.12)
    }
    this.stopMotif()
    return duration
  }

  async loadFile(file: File, onEnded?: () => void): Promise<number> {
    const url = URL.createObjectURL(file)
    try {
      return await this.attachAudioSrc(url, true, onEnded)
    } catch (err) {
      URL.revokeObjectURL(url)
      throw err
    }
  }

  async loadUrl(url: string, onEnded?: () => void): Promise<number> {
    return this.attachAudioSrc(url, false, onEnded)
  }

  getFileUrl(): string | null {
    return this.fileUrl
  }

  async playFile() {
    if (!this.fileEl) return
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume()
    }
    try {
      await this.fileEl.play()
    } catch {
      // autoplay blocked until explicit user click
    }
  }

  pauseFile() {
    this.fileEl?.pause()
  }

  seekFile(sec: number) {
    if (!this.fileEl) return
    const dur = this.getFileDuration()
    this.fileEl.currentTime = Math.max(0, Math.min(dur, sec))
  }

  hasFile(): boolean {
    return this.fileLoaded && Boolean(this.fileEl)
  }

  isFilePlaying(): boolean {
    return Boolean(this.fileEl && !this.fileEl.paused && !this.fileEl.ended)
  }

  getFileTime(): number {
    return this.fileEl ? this.fileEl.currentTime || 0 : 0
  }

  getFileDuration(): number {
    return this.fileEl && Number.isFinite(this.fileEl.duration) ? this.fileEl.duration : 900
  }

  unloadFile() {
    if (this.fileEl) {
      this.fileEl.pause()
      this.fileEl.src = ''
      this.fileEl = null
    }
    try {
      this.fileSource?.disconnect()
      this.fileGain?.disconnect()
    } catch {
      // ignore
    }
    this.fileSource = null
    this.fileGain = null
    if (this.fileUrl && this.fileUrlIsObjectUrl) {
      URL.revokeObjectURL(this.fileUrl)
    }
    this.fileUrl = null
    this.fileUrlIsObjectUrl = false
    this.fileLoaded = false
    this.onEndedCb = null
    if (this.master && this.ctx && this.enabled) {
      this.master.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.15)
    }
  }

  // --- Live Microphone Reactivity (strictly isolated from speakers) ---
  async startMic(): Promise<boolean> {
    await this.start()
    if (!this.ctx || !navigator.mediaDevices?.getUserMedia) return false
    try {
      this.stopMic()
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const source = this.ctx.createMediaStreamSource(stream)
      const micAn = this.ctx.createAnalyser()
      micAn.fftSize = 128
      micAn.smoothingTimeConstant = 0.78
      source.connect(micAn)
      this.micStream = stream
      this.micSource = source
      this.micAnalyser = micAn
      this.micActive = true
      if (this.master) {
        this.master.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.1)
      }
      return true
    } catch {
      return false
    }
  }

  stopMic() {
    if (this.micStream) {
      this.micStream.getTracks().forEach((tr) => tr.stop())
      this.micStream = null
    }
    try {
      this.micSource?.disconnect()
      this.micAnalyser?.disconnect()
    } catch {
      // ignore
    }
    this.micSource = null
    this.micAnalyser = null
    this.micActive = false
    if (this.master && this.ctx && this.enabled && !this.fileLoaded) {
      this.master.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.15)
    }
  }

  setTuningHz(hz: 432 | 440) {
    this.tuningHz = hz
    if (!this.ctx) return
    const scalar = getTuningScalar(hz)
    const now = this.ctx.currentTime
    this.droneOscs.forEach(({ osc, base440 }) => {
      osc.frequency.setTargetAtTime(base440 * scalar, now, 0.12)
    })
  }

  setStemEnabled(stem: StemKey, on: boolean) {
    this.stems[stem] = on
    const bus = this.stemBuses[stem]
    if (bus && this.ctx) {
      bus.gain.setTargetAtTime(on ? 1.0 : 0.0, this.ctx.currentTime, 0.04)
    }
  }

  private blipAt(
    time: number,
    freq: number,
    dur: number,
    type: OscillatorType,
    gain: number,
    sweep = 0,
    stem: StemKey = 'lead'
  ) {
    if (!this.ctx || !this.master || !this.enabled || this.fileLoaded) return
    const dest = this.stemBuses[stem] || this.master
    const o = this.ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(freq, time)
    if (sweep) o.frequency.exponentialRampToValueAtTime(Math.max(24, freq + sweep), time + dur)
    const lp = this.ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.setValueAtTime(stem === 'pad' ? 1400 : 2800, time)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0, time)
    g.gain.linearRampToValueAtTime(gain, time + (stem === 'pad' ? 0.06 : 0.015))
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur)
    o.connect(lp)
    lp.connect(g)
    g.connect(dest)
    o.start(time)
    o.stop(time + dur + 0.06)
  }

  private percAt(time: number, kind: 'kick' | 'snare') {
    if (!this.ctx || !this.master || !this.enabled || this.fileLoaded) return
    const rhythmBus = this.stemBuses.rhythm || this.master
    if (kind === 'kick') {
      const o = this.ctx.createOscillator()
      o.type = 'sine'
      o.frequency.setValueAtTime(118 * getTuningScalar(this.tuningHz), time)
      o.frequency.exponentialRampToValueAtTime(42, time + 0.14)
      const g = this.ctx.createGain()
      g.gain.setValueAtTime(0.32, time)
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.19)
      o.connect(g)
      g.connect(rhythmBus)
      o.start(time)
      o.stop(time + 0.2)
    } else if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource()
      src.buffer = this.noiseBuffer
      const hp = this.ctx.createBiquadFilter()
      hp.type = 'bandpass'
      hp.frequency.setValueAtTime(1950, time)
      hp.Q.value = 1.6
      const g = this.ctx.createGain()
      g.gain.setValueAtTime(0.14, time)
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.09)
      src.connect(hp)
      hp.connect(g)
      g.connect(rhythmBus)
      src.start(time)
      src.stop(time + 0.11)
    }
  }

  private blip(freq: number, dur: number, type: OscillatorType, gain: number, sweep = 0, stem: StemKey = 'lead') {
    if (!this.ctx) return
    this.blipAt(this.ctx.currentTime, freq * getTuningScalar(this.tuningHz), dur, type, gain, sweep, stem)
  }

  async playMotif(motif: TrackData['motif']) {
    if (!this.started) await this.start()
    if (!this.enabled) {
      this.setEnabled(true)
    }
    this.activeMotif = motif
    this.motifStep = 0
    this.nextStepTime = this.ctx ? this.ctx.currentTime : 0
    this.beatPulse = Math.max(this.beatPulse, 0.85)
  }

  async triggerMotifKey(index: number) {
    if (!this.started) await this.start()
    if (!this.enabled) this.setEnabled(true)
    const key = MOTIF_KEYS[index] || MOTIF_KEYS[0]
    const scalar = getTuningScalar(this.tuningHz)
    const now = this.ctx!.currentTime
    const freq = key.baseHz * scalar
    this.blipAt(now, freq, 0.72, 'triangle', 0.22, 0, 'lead')
    this.blipAt(now, freq * 0.5, 0.85, 'sine', 0.16, 0, 'sub')
    this.blipAt(now, freq * 2.0, 0.45, 'sine', 0.06, 0, 'pad')
    this.beatPulse = Math.max(this.beatPulse, 0.78)
  }

  stopMotif() {
    this.activeMotif = null
  }

  stinger(chapter: number) {
    const base = [220, 185, 146.83, 277.18][chapter] || 220
    this.blip(base, 1.5, 'sine', 0.18, 0, 'pad')
    this.blip(base * 1.5, 1.1, 'sine', 0.08, 0, 'pad')
    this.blip(base * 0.5, 1.9, 'triangle', 0.1, 0, 'sub')
    this.beatPulse = Math.max(this.beatPulse, 0.62)
  }

  pluck() {
    this.blip(660, 0.52, 'triangle', 0.18, -210, 'lead')
    this.beatPulse = Math.max(this.beatPulse, 0.72)
  }

  glitch() {
    if (!this.ctx || !this.master || !this.enabled || this.fileLoaded) return
    const t = this.ctx.currentTime
    const buf = this.noiseBuffer || this.buildNoiseBuffer(0.25)
    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const bp = this.ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 2400
    bp.Q.value = 2
    const g = this.ctx.createGain()
    g.gain.value = 0.2
    src.connect(bp)
    bp.connect(g)
    g.connect(this.master)
    src.start(t)
    src.stop(t + 0.22)
    this.blip(138.98, 0.85, 'sine', 0.12, 0, 'lead')
    this.beatPulse = 1.0
  }

  omega() {
    if (!this.ctx) return
    const scalar = getTuningScalar(this.tuningHz)
    const baseTime = this.ctx.currentTime
    ;[220, 277.18, 329.63, 440].forEach((f, i) => {
      this.blipAt(baseTime + i * 0.14, f * scalar, 2.4, 'sine', 0.15, 0, 'pad')
    })
    this.beatPulse = 1.0
  }

  setSpectrumListener(fn: ((bins: Uint8Array) => void) | null) {
    this.spectrumListener = fn
  }

  addSpectrumListener(fn: (bins: Uint8Array) => void) {
    this.spectrumListeners.add(fn)
  }

  removeSpectrumListener(fn: (bins: Uint8Array) => void) {
    this.spectrumListeners.delete(fn)
  }

  private emitSpectrum() {
    this.spectrumListener?.(this.freq)
    if (this.spectrumListeners.size > 0) {
      this.spectrumListeners.forEach((fn) => fn(this.freq))
    }
  }

  sample() {
    this.beatPulse *= 0.91
    if (this.beatPulse < 0.01) this.beatPulse = 0

    const activeAnalyser = this.micActive ? this.micAnalyser : this.analyser
    const canSample = activeAnalyser && this.ctx && (this.micActive || this.fileLoaded || this.enabled)

    if (!canSample || !activeAnalyser) {
      this.level = 0
      if (this.spectrumListener || this.spectrumListeners.size > 0) {
        this.freq.fill(0)
        this.emitSpectrum()
      }
      return
    }

    // Lookahead polyphonic sequencer inside unified render loop (only when autonomous synth active)
    if (this.activeMotif && !this.fileLoaded && !this.micActive) {
      const cfg = MOTIF_PATTERNS[this.activeMotif]
      const scalar = getTuningScalar(this.tuningHz)
      const now = this.ctx!.currentTime
      while (this.nextStepTime < now + 0.08) {
        const len = cfg.notes.length
        const stepIdx = this.motifStep % len
        const bar = Math.floor(this.motifStep / len) % 2
        const oct = cfg.octaveLift && bar === 1 ? 2.0 : 1.0
        const freq = cfg.notes[stepIdx] * oct * scalar
        const when = Math.max(now, this.nextStepTime)

        this.blipAt(
          when,
          freq,
          cfg.stepSec * 1.35,
          cfg.type,
          this.activeMotif === 'judas' ? 0.14 : 0.16,
          cfg.sweep,
          'lead'
        )

        if (stepIdx % 4 === 0) {
          cfg.padChord.forEach((pf) => {
            this.blipAt(when, pf * scalar, cfg.stepSec * 3.6, 'sine', 0.045, 0, 'pad')
          })
        }

        const rCode = cfg.rhythmMask[stepIdx % cfg.rhythmMask.length]
        if (rCode === 2) {
          this.percAt(when, 'kick')
          this.blipAt(when, 55.0 * scalar, 0.22, 'sine', 0.22, -20, 'sub')
          this.beatPulse = Math.max(this.beatPulse, this.activeMotif === 'judas' ? 0.94 : 0.66)
        } else if (rCode === 1) {
          this.percAt(when, 'snare')
        }

        this.nextStepTime += cfg.stepSec
        this.motifStep++
      }
    }

    activeAnalyser.getByteFrequencyData(this.freq)
    let sum = 0
    for (let i = 0; i < 24; i++) sum += this.freq[i]
    this.level = sum / (24 * 255)

    // Sub-bass & vocal transient detector -> spikes visual crimson beatPulse
    let low = 0
    for (let i = 0; i < 8; i++) low += this.freq[i]
    const lowNorm = low / (8 * 255)
    if (lowNorm - this.prevLow > 0.06 && lowNorm > 0.24) {
      this.beatPulse = Math.min(1, Math.max(this.beatPulse, lowNorm * 1.2))
    }
    this.prevLow = lowNorm

    this.emitSpectrum()
  }

  dispose() {
    this.stopMotif()
    this.unloadFile()
    this.stopMic()
    this.spectrumListener = null
    this.spectrumListeners.clear()
    this.droneNodes.forEach((n) => {
      try {
        ;(n as OscillatorNode).stop?.()
      } catch {
        // already stopped
      }
      n.disconnect()
    })
    this.droneNodes = []
    this.droneOscs = []
    this.ctx?.close()
    this.ctx = null
    this.started = false
  }
}

export const audio = new AudioEngine()
