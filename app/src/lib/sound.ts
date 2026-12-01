/**
 * Web Audio synthesizer matching portfolio-mayur-xi behavior:
 * mechanical scroll ticks + soft click / power-up / success tones.
 */
class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = true
  private tickCount = 0
  private cleanupFn: (() => void) | null = null

  constructor() {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('vijay_sound_enabled')
    this.enabled = saved !== 'false'
    this.setupUnlockListeners()
  }

  private setupUnlockListeners() {
    if (typeof window === 'undefined') return
    const unlock = () => this.unlock()
    const events = ['pointerdown', 'touchstart', 'touchend', 'mousedown', 'keydown', 'click'] as const
    events.forEach((event) => {
      window.addEventListener(event, unlock, { capture: true, passive: true })
      document.addEventListener(event, unlock, { capture: true, passive: true })
    })
    this.cleanupFn = () => {
      events.forEach((event) => {
        window.removeEventListener(event, unlock, { capture: true })
        document.removeEventListener(event, unlock, { capture: true })
      })
    }
  }

  unlock() {
    if (typeof window === 'undefined') return
    const AC = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return

    try {
      if (!this.ctx) this.ctx = new AC()
      else if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {
          try {
            this.ctx = new AC()
          } catch {
            /* ignore */
          }
        })
      }
    } catch {
      return
    }

    if (this.ctx?.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this.ctx?.state === 'running' && this.cleanupFn) {
            this.cleanupFn()
            this.cleanupFn = null
          }
        })
        .catch(() => {})
    } else if (this.ctx?.state === 'running' && this.cleanupFn) {
      this.cleanupFn()
      this.cleanupFn = null
    }
  }

  private initCtx() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AC = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return null
      try {
        this.ctx = new AC()
      } catch {
        return null
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
    return this.ctx
  }

  setEnabled(enabled: boolean, playCue = false) {
    this.enabled = enabled
    if (typeof window !== 'undefined') {
      localStorage.setItem('vijay_sound_enabled', String(enabled))
    }
    if (enabled && playCue) {
      this.unlock()
      this.playPowerUp()
    }
  }

  isEnabled() {
    return this.enabled
  }

  /** Soft version of the UI click — used for scroll ticks (quieter than buttons). */
  private synthesizeScrollTick(ctx: AudioContext, direction = 1) {
    try {
      const now = ctx.currentTime
      this.tickCount = (this.tickCount + 1) % 1000
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      // Slight pitch shift by scroll direction so up/down still feel distinct
      const base = direction >= 0 ? 720 : 640
      osc.type = 'sine'
      osc.frequency.setValueAtTime(base, now)
      osc.frequency.exponentialRampToValueAtTime(base * 1.85, now + 0.02)
      osc.frequency.exponentialRampToValueAtTime(base * 1.15, now + 0.055)
      // ~35% of button click peak so scrolling stays audible without shouting
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.02, now + 0.006)
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.055)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.055)
    } catch {
      /* ignore */
    }
  }

  playScrollTick(direction = 1) {
    if (!this.enabled) return
    const ctx = this.initCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          if (ctx.state === 'running') this.synthesizeScrollTick(ctx, direction)
        })
        .catch(() => {})
      return
    }
    if (ctx.state === 'running') this.synthesizeScrollTick(ctx, direction)
  }

  playHover() {
    /* Mayur leaves hover silent — keep parity */
  }

  private synthesizeClick(ctx: AudioContext) {
    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(720, now)
      osc.frequency.exponentialRampToValueAtTime(1420, now + 0.024)
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.07)
      gain.gain.setValueAtTime(0.001, now)
      gain.gain.linearRampToValueAtTime(0.055, now + 0.008)
      gain.gain.exponentialRampToValueAtTime(1e-4, now + 0.07)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.07)
    } catch {
      /* ignore */
    }
  }

  playClick() {
    if (!this.enabled) return
    const ctx = this.initCtx()
    if (!ctx) return
    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => this.synthesizeClick(ctx))
        .catch(() => {})
      return
    }
    this.synthesizeClick(ctx)
  }

  playPowerUp() {
    const ctx = this.initCtx()
    if (!ctx) return
    const run = () => {
      try {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const now = ctx.currentTime
        osc.type = 'sine'
        osc.frequency.setValueAtTime(300, now)
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.25)
        gain.gain.setValueAtTime(0.05, now)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.25)
      } catch {
        /* ignore */
      }
    }
    if (ctx.state === 'suspended') ctx.resume().then(run).catch(() => {})
    else run()
  }

  playSuccess() {
    if (!this.enabled) return
    const ctx = this.initCtx()
    if (!ctx) return
    const run = () => {
      try {
        const now = ctx.currentTime
        ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          const t = now + i * 0.06
          osc.type = 'sine'
          osc.frequency.setValueAtTime(freq, t)
          gain.gain.setValueAtTime(0.04, t)
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start(t)
          osc.stop(t + 0.15)
        })
      } catch {
        /* ignore */
      }
    }
    if (ctx.state === 'suspended') ctx.resume().then(run).catch(() => {})
    else run()
  }
}

export const sound = new SoundEngine()
