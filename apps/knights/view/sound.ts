// Tiny original festival cues. Audio follows play, never the other way round.
const pitch = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
export class Music {
  private ctx?: AudioContext;
  private out?: GainNode;
  private crowd?: AudioBuffer;
  private beat = -1;
  private step = -1;
  enabled = false;

  toggle() {
    try {
      const ctx = (this.ctx ??= new AudioContext());
      const gain = (this.out ??= ctx.createGain());
      if (!this.enabled) {
        gain.disconnect();
        gain.connect(ctx.destination);
        void ctx.resume().catch(() => {
          this.enabled = false;
        });
      }
      this.enabled = !this.enabled;
      gain.gain.setTargetAtTime(this.enabled ? 0.42 : 0, ctx.currentTime, 0.012);
      if (this.enabled) this.chime([74, 81, 86]);
    } catch {
      this.enabled = false;
    }
  }

  sleep() {
    if (this.ctx?.state === 'running') void this.ctx.suspend().catch(() => {});
  }
  wake() {
    if (this.enabled && this.ctx?.state === 'suspended') void this.ctx.resume().catch(() => {});
  }
  private tone(key: number, delay: number, duration: number, strength: number, wave: OscillatorType) {
    const ctx = this.ctx;
    if (!this.enabled || !ctx || !this.out) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator(),
      amp = ctx.createGain();
    osc.type = wave;
    osc.frequency.value = pitch(key);
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(strength, start + 0.009);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(amp).connect(this.out);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  }
  chime(notes: number[]) {
    notes.forEach((note, index) => {
      this.tone(note, index * 0.092, 0.52, 0.17, 'triangle');
      this.tone(note + 12, index * 0.092, 0.25, 0.026, 'square');
    });
  }
  tap() {
    this.tone(78, 0, 0.08, 0.1, 'triangle');
  }
  cheer(won: boolean) {
    this.chime(won ? [74, 78, 81, 86] : [74, 71, 69]);
    const ctx = this.ctx;
    if (!this.enabled || !ctx || !this.out) return;
    // Filtered air underneath the chime, using a separate noise source.
    if (!this.crowd) {
      this.crowd = ctx.createBuffer(1, Math.round(ctx.sampleRate * 1.4), ctx.sampleRate);
      const samples = this.crowd.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.sin(i * i * 1.21);
    }
    const air = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      volume = ctx.createGain();
    air.buffer = this.crowd;
    filter.type = 'bandpass';
    filter.frequency.value = won ? 820 : 590;
    const start = ctx.currentTime;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.27, start + 0.13);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.34);
    air.connect(filter).connect(volume).connect(this.out);
    air.start(start);
  }
  ride(ms: number, moving: boolean) {
    if (!this.enabled) return;
    const step = Math.floor(ms / 155),
      beat = Math.floor(ms / 300);
    if (moving && step !== this.step) {
      this.step = step;
      if (step % 4 !== 3) {
        this.tone(step % 2 === 0 ? 38 : 44, 0, 0.09, 0.21, 'triangle');
        this.tone(63, 0.012, 0.05, 0.036, 'triangle');
      }
    }
    if (beat === this.beat) return;
    this.beat = beat;
    const bass = [50, 45, 47, 43, 50, 43, 45, 50][(beat >> 2) % 8]!;
    const offset = [12, 19, 24, 19, 12, 19, 26, 19][beat % 8]!;
    this.tone(bass + offset, 0, 0.29, moving ? 0.06 : 0.095, 'triangle');
    if (beat % 4 === 0) this.tone(bass, 0, 0.85, 0.095, 'triangle');
  }
}
