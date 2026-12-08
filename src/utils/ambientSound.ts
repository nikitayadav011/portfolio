/**
 * Optional generative Web Audio API soundscape for THE WORLD OF NIKKSS.
 * Disabled by default; starts only on explicit user interaction.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (typeof window === 'undefined' || this.enabled) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 1.4);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, this.ctx.currentTime);

      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 warm root

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(164.81, this.ctx.currentTime); // E3 fifth

      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.35, this.ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(master);
      master.connect(this.ctx.destination);

      osc1.start();
      osc2.start();

      this.masterGain = master;
      this.osc1 = osc1;
      this.osc2 = osc2;
      this.enabled = true;
    } catch {
      this.enabled = false;
    }
  }

  public playChime(freq = 528): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 1.45);
    } catch {
      // Ignore audio scheduling errors
    }
  }

  public stop(): void {
    if (!this.ctx || !this.enabled) return;
    try {
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      }
      const o1 = this.osc1;
      const o2 = this.osc2;
      window.setTimeout(() => {
        try {
          o1?.stop();
          o2?.stop();
          o1?.disconnect();
          o2?.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      }, 550);
    } finally {
      this.osc1 = null;
      this.osc2 = null;
      this.masterGain = null;
      this.enabled = false;
    }
  }
}

export const ambientSound = new AmbientSoundEngine();
