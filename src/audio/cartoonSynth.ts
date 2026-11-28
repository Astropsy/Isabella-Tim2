// Synthesized Web Audio API cartoon soundtrack & SFX engine

export type SfxId =
  | 'tickTock'
  | 'boing'
  | 'beepWhirrClick'
  | 'robotHello'
  | 'zip'
  | 'boomSplat'
  | 'giggle'
  | 'pop'
  | 'whoosh'
  | 'bonk'
  | 'titleSlam'
  | 'zap';

class CartoonAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private muted = false;
  private volume = 0.75;
  private musicTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.value = 0.28;
      this.sfxGain.gain.value = 0.75;
      this.masterGain.gain.value = this.muted ? 0 : this.volume;

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.02
      );
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setVolume(val: number): void {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.02
      );
    }
  }

  // Upbeat 138 BPM cartoon theme loop (16th-note grid)
  public startMusic(speedMultiplier = 1): void {
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const stepMs = Math.round((60 / 138 / 2) * 1000 / speedMultiplier); // 8th notes (~217ms)

    // Catchy major pentatonic cartoon melody (MIDI notes)
    const melody = [
      72, 76, 79, 0, 84, 0, 79, 76,
      74, 77, 81, 0, 79, 77, 76, 74,
      72, 76, 79, 81, 84, 0, 86, 84,
      79, 0, 76, 74, 72, 0, 79, 0,
    ];
    const bass = [
      48, 0, 55, 0, 48, 0, 55, 0,
      53, 0, 57, 0, 55, 0, 50, 0,
      48, 0, 55, 0, 53, 0, 57, 0,
      55, 0, 43, 0, 48, 52, 55, 0,
    ];

    const tick = () => {
      if (!this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const idx = this.stepIndex % melody.length;

      // Plucky marimba/synth lead
      const mNote = melody[idx];
      if (mNote > 0) {
        this.playMusicTone(mNote, now, 0.14, 'triangle', 0.22);
      }

      // Bouncy bass
      const bNote = bass[idx];
      if (bNote > 0) {
        this.playMusicTone(bNote, now, 0.18, 'sine', 0.35);
      }

      // Cartoon percussion groove
      if (idx % 4 === 0) {
        this.playKick(now);
      }
      if (idx % 4 === 2) {
        this.playSnare(now);
      }
      if (idx % 2 === 1) {
        this.playHiHat(now);
      }

      this.stepIndex++;
    };

    tick();
    this.musicTimer = window.setInterval(tick, stepMs);
  }

  public stopMusic(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public resetMusicStep(): void {
    this.stepIndex = 0;
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private playMusicTone(
    midi: number,
    time: number,
    duration: number,
    type: OscillatorType,
    level: number
  ): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(this.midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(level, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }

  private playKick(time: number): void {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);

    gain.gain.setValueAtTime(0.38, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.12);
  }

  private playSnare(time: number): void {
    if (!this.ctx || !this.musicGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.08);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1100;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(time);
  }

  private playHiHat(time: number): void {
    if (!this.ctx || !this.musicGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.03);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.09, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.03);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(time);
  }

  public playSfx(id: SfxId): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    switch (id) {
      case 'tickTock': {
        [0, 0.16].forEach((offset, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(i === 0 ? 1500 : 1120, now + offset);
          gain.gain.setValueAtTime(0.32, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(now + offset);
          osc.stop(now + offset + 0.05);
        });
        break;
      }

      case 'boing': {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(620, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.42);

        lfo.frequency.value = 26;
        lfoGain.gain.value = 45;
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

        osc.connect(gain);
        gain.connect(this.sfxGain);
        lfo.start(now);
        osc.start(now);
        lfo.stop(now + 0.5);
        osc.stop(now + 0.5);
        break;
      }

      case 'beepWhirrClick': {
        // Two bright robot beeps
        [0, 0.14].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1040, now + offset);
          osc.frequency.setValueAtTime(1380, now + offset + 0.04);
          gain.gain.setValueAtTime(0.35, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(now + offset);
          osc.stop(now + offset + 0.11);
        });
        // Whirr servo sweep
        const whirr = ctx.createOscillator();
        const whirrGain = ctx.createGain();
        whirr.type = 'sawtooth';
        whirr.frequency.setValueAtTime(160, now + 0.28);
        whirr.frequency.exponentialRampToValueAtTime(480, now + 0.52);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 900;
        whirrGain.gain.setValueAtTime(0.22, now + 0.28);
        whirrGain.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
        whirr.connect(filter);
        filter.connect(whirrGain);
        whirrGain.connect(this.sfxGain);
        whirr.start(now + 0.28);
        whirr.stop(now + 0.55);

        // Crisp Click
        const click = ctx.createOscillator();
        const clickGain = ctx.createGain();
        click.type = 'square';
        click.frequency.setValueAtTime(1900, now + 0.56);
        click.frequency.exponentialRampToValueAtTime(520, now + 0.59);
        clickGain.gain.setValueAtTime(0.32, now + 0.56);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        click.connect(clickGain);
        clickGain.connect(this.sfxGain);
        click.start(now + 0.56);
        click.stop(now + 0.61);
        break;
      }

      case 'robotHello': {
        const notes = [880, 1174, 1046, 1396, 1568];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const t = now + i * 0.065;
          osc.frequency.setValueAtTime(freq, t);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t + 0.05);
          gain.gain.setValueAtTime(0.28, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.07);
        });
        break;
      }

      case 'zip': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(2200, now + 0.22);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600, now);
        filter.frequency.exponentialRampToValueAtTime(3200, now + 0.22);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.25);
        break;
      }

      case 'boomSplat': {
        // Cartoon impact + chalk bounce
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.24);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.27);

        // High comic accent
        const ping = ctx.createOscillator();
        const pGain = ctx.createGain();
        ping.type = 'sine';
        ping.frequency.setValueAtTime(760, now + 0.06);
        ping.frequency.exponentialRampToValueAtTime(1420, now + 0.16);
        pGain.gain.setValueAtTime(0.26, now + 0.06);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        ping.connect(pGain);
        pGain.connect(this.sfxGain);
        ping.start(now + 0.06);
        ping.stop(now + 0.21);
        break;
      }

      case 'giggle': {
        const freqs = [660, 784, 880, 784, 988, 1174];
        freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          const t = now + i * 0.055;
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.24, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.055);
        });
        break;
      }

      case 'pop': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.065);
        gain.gain.setValueAtTime(0.42, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.09);
        break;
      }

      case 'whoosh': {
        const bufferSize = Math.floor(ctx.sampleRate * 0.36);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = 1.8;
        filter.frequency.setValueAtTime(320, now);
        filter.frequency.exponentialRampToValueAtTime(2400, now + 0.18);
        filter.frequency.exponentialRampToValueAtTime(500, now + 0.36);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.35, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        noise.start(now);
        break;
      }

      case 'bonk': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
        osc.frequency.exponentialRampToValueAtTime(290, now + 0.16);
        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.19);
        break;
      }

      case 'zap': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1500, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.16);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.19);
        break;
      }

      case 'titleSlam': {
        // Bright major chord fanfare (C5, E5, G5, C6)
        const chord = [523.25, 659.25, 783.99, 1046.5];
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.value = 3200;

          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(now);
          osc.stop(now + 0.75);
        });

        // Sparkle arpeggio tail
        [1046.5, 1318.5, 1567.98, 2093].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const t = now + 0.14 + i * 0.055;
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.2, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
          osc.connect(gain);
          gain.connect(this.sfxGain!);
          osc.start(t);
          osc.stop(t + 0.22);
        });
        break;
      }
    }
  }
}

export const cartoonAudio = new CartoonAudioEngine();
