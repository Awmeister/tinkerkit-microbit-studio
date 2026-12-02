// 8-bit / 16-bit Arcade Chiptune Sound Synthesizer (Web Audio API, zero dependencies)
// Muted by default so classrooms stay quiet until the user toggles sound on.

class ArcadeSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.playCoin();
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'square',
    volume = 0.06,
    delaySec = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  }

  /** Crisp arcade button click */
  public playClick(): void {
    if (!this.enabled) return;
    this.playTone(620, 0.045, 'square', 0.045, 0);
  }

  /** Quick menu cursor blip when changing tabs/filters */
  public playTab(): void {
    if (!this.enabled) return;
    this.playTone(523.25, 0.045, 'square', 0.04, 0);
    this.playTone(659.25, 0.055, 'square', 0.04, 0.035);
  }

  /** Power-up blip when selecting a sensor */
  public playSelect(): void {
    if (!this.enabled) return;
    this.playTone(587.33, 0.05, 'square', 0.045, 0);
    this.playTone(880, 0.075, 'square', 0.045, 0.045);
  }

  /** Soft downward blip when deselecting a sensor */
  public playDeselect(): void {
    if (!this.enabled) return;
    this.playTone(440, 0.05, 'triangle', 0.055, 0);
    this.playTone(311.13, 0.07, 'triangle', 0.05, 0.04);
  }

  /** Classic insert-coin double chime */
  public playCoin(): void {
    this.playTone(987.77, 0.07, 'square', 0.05, 0);
    this.playTone(1318.51, 0.22, 'square', 0.05, 0.07);
  }

  /** Punchy 3-note start-stage chime when launching a project lesson */
  public playStart(): void {
    if (!this.enabled) return;
    this.playTone(523.25, 0.065, 'square', 0.05, 0);
    this.playTone(659.25, 0.065, 'square', 0.05, 0.065);
    this.playTone(783.99, 0.14, 'square', 0.055, 0.13);
  }

  /** 16-bit stage-clear victory arpeggio for hex download / WebUSB flash */
  public playSuccess(): void {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.28 : 0.08, 'square', 0.055, idx * 0.075);
    });
  }
}

export const arcadeSound = new ArcadeSoundEngine();
