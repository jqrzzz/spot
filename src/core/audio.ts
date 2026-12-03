/**
 * All sound is synthesised with the Web Audio API: no audio files to download, instant start.
 * Gentle bells for discoveries, soft pops for buttons, and a quiet music-box loop per world.
 * Wrong taps make no sound by design.
 */
import type { MusicStyle } from './types.ts';

export type Track = MusicStyle | 'home';

const midi = (m: number): number => 440 * Math.pow(2, (m - 69) / 12);

interface Song {
  bpm: number;
  /** Chord per bar as MIDI notes (root first). */
  chords: number[][];
  /** Called for every eighth-note step with the step's audio time. */
  play(step: number, chord: number[], t: number, beat: number): void;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfxBus!: GainNode;
  private musicBus!: GainNode;
  private noiseBuf: AudioBuffer | null = null;
  private sfxOn = true;
  private musicOn = true;
  private track: Track | null = null;
  private song: Song | null = null;
  private timer = 0;
  private nextTime = 0;
  private step = 0;
  private duckLevel = 1;
  /** 'big' = punchier modern sound effects and a drum beat under the music (big-kid mode). */
  private style: 'little' | 'big' = 'little';

  setStyle(style: 'little' | 'big'): void {
    if (style === this.style) return;
    this.style = style;
    // Restart the current song so the tempo/beat change takes effect.
    if (this.track && this.ctx) {
      const tr = this.track;
      this.track = null;
      this.music(tr);
    }
  }

  get big(): boolean {
    return this.style === 'big';
  }

  /** Must be called from a user gesture (tap/click/key) before any sound can play. */
  unlock(): void {
    if (!this.ctx) {
      const AC: typeof AudioContext | undefined = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC({ latencyHint: 'interactive' });
      } catch {
        return;
      }
      const ctx = this.ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.master = ctx.createGain();
      this.master.gain.value = 0.85;
      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = this.sfxOn ? 1 : 0;
      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0;
      this.sfxBus.connect(this.master);
      this.musicBus.connect(this.master);
      this.master.connect(comp).connect(ctx.destination);
      const len = Math.floor(ctx.sampleRate * 0.5);
      this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      let seed = 7;
      for (let i = 0; i < len; i++) {
        seed = (seed * 16807) % 2147483647;
        d[i] = (seed / 2147483647) * 2 - 1;
      }
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.visibilityState === 'hidden') this.ctx.suspend().catch(() => {});
        else this.ctx.resume().catch(() => {});
      });
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    if (this.track && !this.timer) this.startSequencer();
  }

  get ready(): boolean {
    return !!this.ctx && this.ctx.state === 'running';
  }

  setSfx(on: boolean): void {
    this.sfxOn = on;
    if (this.ctx) this.sfxBus.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.02);
  }

  setMusic(on: boolean): void {
    this.musicOn = on;
    this.applyMusicLevel(0.3);
  }

  /** Lower the music while the child is concentrating. */
  duck(level: number): void {
    this.duckLevel = level;
    this.applyMusicLevel(0.6);
  }

  private applyMusicLevel(tc: number): void {
    if (!this.ctx) return;
    const target = this.musicOn && this.track ? 0.42 * this.duckLevel : 0;
    this.musicBus.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicBus.gain.setTargetAtTime(target, this.ctx.currentTime, tc);
  }

  /* ------------------------------------------------------------ instruments */

  private voice(type: OscillatorType, freq: number, t: number, attack: number, decay: number, peak: number, bus: AudioNode, glideTo?: number): void {
    const ctx = this.ctx;
    if (!ctx || peak <= 0) return;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + attack + decay * 0.6);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    o.connect(g).connect(bus);
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  }

  /** Music-box / celesta bell. */
  private bell(freq: number, t: number, decay = 1.1, peak = 0.16, bus: AudioNode = this.sfxBus): void {
    this.voice('sine', freq, t, 0.004, decay, peak, bus);
    this.voice('sine', freq * 2, t, 0.004, decay * 0.45, peak * 0.32, bus);
    this.voice('triangle', freq * 3.01, t, 0.003, decay * 0.18, peak * 0.1, bus);
  }

  private noise(t: number, dur: number, peak: number, filter: BiquadFilterType, from: number, to: number, bus: AudioNode = this.sfxBus): void {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuf) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(bus);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  private now(): number | null {
    if (!this.ctx || this.ctx.state !== 'running' || !this.sfxOn) return null;
    return this.ctx.currentTime + 0.01;
  }

  /* ------------------------------------------------------------ sound effects */

  /** Soft, squishy button press. */
  tap(): void {
    const t = this.now();
    if (t === null) return;
    if (this.big) {
      this.voice('square', 1320, t, 0.001, 0.035, 0.05, this.sfxBus, 990);
      this.noise(t, 0.04, 0.03, 'highpass', 4000, 6000);
      return;
    }
    this.voice('sine', 560, t, 0.005, 0.12, 0.13, this.sfxBus, 360);
    this.voice('triangle', 1120, t, 0.003, 0.05, 0.03, this.sfxBus);
  }

  /** A discovery: rising pentatonic bell + sparkle trill. `index` = how many found so far (0-based). */
  found(index: number): void {
    const t = this.now();
    if (t === null) return;
    const scale = [72, 74, 76, 79, 81, 84, 86, 88];
    const m = scale[Math.min(index, scale.length - 1)];
    if (this.big) {
      // Punchy synth stab + fast upward zip.
      [0, 4, 7, 12].forEach((iv) => this.voice('sawtooth', midi(m - 12 + iv), t, 0.004, 0.22, 0.035, this.sfxBus));
      this.voice('square', midi(m), t, 0.002, 0.12, 0.05, this.sfxBus, midi(m + 12));
      [0, 3, 7, 12, 15].forEach((iv, k) => this.voice('square', midi(m + 12 + iv), t + 0.07 + k * 0.035, 0.002, 0.07, 0.025, this.sfxBus));
      this.kick(t, 0.5);
      this.noise(t + 0.05, 0.25, 0.03, 'highpass', 5000, 9000);
      return;
    }
    this.bell(midi(m), t, 1.2, 0.2);
    this.bell(midi(m + 7), t + 0.08, 1.0, 0.13);
    [12, 16, 19, 24].forEach((iv, k) => this.voice('sine', midi(m + iv), t + 0.16 + k * 0.045, 0.003, 0.25, 0.045, this.sfxBus));
    this.noise(t, 0.35, 0.025, 'highpass', 6000, 9000);
  }

  /** Counting tick: 1, 2, 3… rising. */
  count(k: number): void {
    const t = this.now();
    if (t === null) return;
    const scale = [76, 79, 81, 84, 86, 88, 91];
    if (this.big) {
      this.voice('square', midi(scale[Math.min(k, scale.length - 1)]), t, 0.002, 0.09, 0.05, this.sfxBus);
      return;
    }
    this.voice('sine', midi(scale[Math.min(k, scale.length - 1)]), t, 0.004, 0.22, 0.11, this.sfxBus);
    this.voice('triangle', 2400, t, 0.002, 0.03, 0.02, this.sfxBus);
  }

  /** Gentle "look here" shimmer for hints. */
  hint(): void {
    const t = this.now();
    if (t === null) return;
    this.noise(t, 0.6, 0.04, 'bandpass', 500, 3200);
    this.bell(midi(88), t + 0.25, 0.9, 0.07);
    this.bell(midi(91), t + 0.38, 0.9, 0.06);
  }

  /** Level complete. */
  fanfare(): void {
    const t = this.now();
    if (t === null) return;
    if (this.big) {
      // Riser, drum fill, then a big synth chord.
      this.noise(t, 0.6, 0.05, 'bandpass', 800, 8000);
      [0, 0.1, 0.2, 0.3, 0.38, 0.46, 0.52].forEach((d, i) => this.snare(t + d, 0.25 + i * 0.05));
      [60, 64, 67, 72, 76].forEach((m) => this.voice('sawtooth', midi(m), t + 0.6, 0.01, 1.4, 0.03, this.sfxBus));
      [84, 88, 91, 96].forEach((m, i) => this.voice('square', midi(m), t + 0.6 + i * 0.06, 0.002, 0.25, 0.03, this.sfxBus));
      this.kick(t + 0.6, 0.8);
      return;
    }
    [72, 76, 79, 84].forEach((m, i) => this.bell(midi(m), t + i * 0.12, 1.1, 0.17));
    [72, 76, 79, 84, 88].forEach((m) => this.bell(midi(m), t + 0.56, 2.2, 0.08));
    [96, 93, 91, 88, 91, 96, 100].forEach((m, i) => this.voice('sine', midi(m), t + 0.7 + i * 0.07, 0.003, 0.3, 0.035, this.sfxBus));
    this.noise(t + 0.5, 1.2, 0.03, 'highpass', 5000, 9000);
  }

  /** A sticker or badge appears. */
  reward(): void {
    const t = this.now();
    if (t === null) return;
    if (this.big) {
      [72, 76, 79, 84, 88, 91].forEach((m, i) => this.voice('square', midi(m), t + i * 0.05, 0.002, 0.12, 0.035, this.sfxBus));
      this.voice('sawtooth', midi(96), t + 0.32, 0.005, 0.6, 0.03, this.sfxBus);
      return;
    }
    [79, 81, 84, 86, 88, 91, 93, 96].forEach((m, i) => this.bell(midi(m), t + i * 0.045, 0.6, 0.07));
    this.bell(midi(96), t + 0.42, 1.6, 0.14);
    this.bell(midi(91), t + 0.42, 1.6, 0.08);
  }

  /** Challenge mode: a wrong tap costs a heart. A soft, round "boop-oop", never harsh. */
  strike(): void {
    const t = this.now();
    if (t === null) return;
    if (this.big) {
      // Buzzer: two low square blasts + a thump.
      this.voice('square', midi(43), t, 0.003, 0.16, 0.12, this.sfxBus);
      this.voice('sawtooth', midi(44), t, 0.003, 0.16, 0.08, this.sfxBus);
      this.voice('square', midi(43), t + 0.18, 0.003, 0.22, 0.12, this.sfxBus, midi(38));
      this.kick(t, 0.9);
      this.noise(t, 0.18, 0.05, 'lowpass', 1200, 400);
      return;
    }
    this.voice('triangle', midi(62), t, 0.006, 0.16, 0.12, this.sfxBus, midi(57));
    this.voice('sine', midi(55), t + 0.11, 0.006, 0.24, 0.12, this.sfxBus, midi(50));
  }

  /** Challenge mode: all hearts used. A playful descending "wah-wah-wah". */
  outOfHearts(): void {
    const t = this.now();
    if (t === null) return;
    if (this.big) {
      // Arcade "game over" slide.
      [72, 67, 63, 60].forEach((m, i) => this.voice('square', midi(m), t + i * 0.16, 0.003, 0.15, 0.07, this.sfxBus));
      this.voice('sawtooth', midi(48), t + 0.66, 0.01, 0.8, 0.07, this.sfxBus, midi(36));
      this.kick(t + 0.66, 0.9);
      return;
    }
    [67, 66, 65].forEach((m, i) => this.voice('triangle', midi(m), t + i * 0.26, 0.01, 0.24, 0.1, this.sfxBus, midi(m - 0.6)));
    this.voice('triangle', midi(64), t + 0.8, 0.02, 0.7, 0.1, this.sfxBus, midi(62));
  }

  /** Soft whoosh for screen changes. */
  whoosh(): void {
    const t = this.now();
    if (t === null) return;
    this.noise(t, 0.35, 0.018, 'bandpass', 700, 2600);
  }

  /* ------------------------------------------------------------ music */

  /** Switch the background loop (null = silence). Crossfades. */
  music(track: Track | null): void {
    if (track === this.track) return;
    this.track = track;
    if (!this.ctx) return;
    const ctx = this.ctx;
    this.musicBus.gain.cancelScheduledValues(ctx.currentTime);
    this.musicBus.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    window.setTimeout(() => {
      if (this.track !== track) return;
      this.song = track ? SONGS[track](this) : null;
      this.step = 0;
      this.nextTime = ctx.currentTime + 0.1;
      this.applyMusicLevel(0.5);
      if (track && !this.timer) this.startSequencer();
    }, 450);
  }

  private startSequencer(): void {
    if (!this.ctx || this.timer) return;
    if (!this.song && this.track) this.song = SONGS[this.track](this);
    this.nextTime = Math.max(this.nextTime, this.ctx.currentTime + 0.1);
    this.applyMusicLevel(0.5);
    this.timer = window.setInterval(() => this.schedule(), 60);
  }

  private schedule(): void {
    const ctx = this.ctx;
    const song = this.song;
    if (!ctx || !song) return;
    if (ctx.state !== 'running') return;
    const eighth = 60 / (song.bpm * (this.big ? 1.12 : 1)) / 2;
    // If we fell far behind (tab was hidden), jump ahead instead of spamming notes.
    if (this.nextTime < ctx.currentTime - 0.5) this.nextTime = ctx.currentTime + 0.05;
    while (this.nextTime < ctx.currentTime + 0.3) {
      const bar = Math.floor(this.step / 8) % song.chords.length;
      if (this.musicOn) {
        song.play(this.step, song.chords[bar], this.nextTime, this.step % 8);
        if (this.big && this.track !== 'home') this.beat(this.step, this.nextTime);
      }
      this.nextTime += eighth;
      this.step++;
    }
  }

  /** Synth kick drum. */
  private kick(t: number, peak = 0.6, bus: AudioNode = this.sfxBus): void {
    this.voice('sine', 150, t, 0.002, 0.28, peak * 0.5, bus, 42);
  }

  /** Noise snare. */
  private snare(t: number, peak = 0.4, bus: AudioNode = this.sfxBus): void {
    this.noise(t, 0.16, peak * 0.09, 'bandpass', 1800, 3200, bus);
    this.voice('triangle', 190, t, 0.002, 0.08, peak * 0.12, bus, 140);
  }

  /** Big-kid mode: a light pop beat under any song (kick, snare, hats). */
  private beat(step: number, t: number): void {
    const b = step % 8;
    if (b === 0 || b === 5) this.kick(t, 0.55, this.musicBus);
    if (b === 2 || b === 6) this.snare(t, 0.55, this.musicBus);
    this.noise(t, 0.04, b % 2 ? 0.01 : 0.016, 'highpass', 8000, 10000, this.musicBus);
  }

  /* Instrument access for songs */
  mBell(m: number, t: number, decay: number, peak: number): void {
    this.bell(midi(m), t, decay, peak, this.musicBus);
  }
  mTone(type: OscillatorType, m: number, t: number, attack: number, decay: number, peak: number): void {
    this.voice(type, midi(m), t, attack, decay, peak, this.musicBus);
  }
  mHat(t: number, peak: number): void {
    this.noise(t, 0.05, peak, 'highpass', 7000, 9000, this.musicBus);
  }
  /** Soft sleigh-bell shake. */
  mJingle(t: number, peak: number): void {
    this.noise(t, 0.12, peak, 'bandpass', 6200, 8800, this.musicBus);
    this.voice('sine', 2637, t, 0.002, 0.08, peak * 0.6, this.musicBus);
  }
}

/* ------------------------------------------------------------ songs */

type SongFactory = (a: AudioEngine) => Song;

const SONGS: Record<Track, SongFactory> = {
  // Lullaby music box (C major): home screen.
  home: (a) => ({
    bpm: 84,
    chords: [
      [48, 60, 64, 67],
      [45, 57, 60, 64],
      [41, 53, 57, 60],
      [43, 55, 59, 62],
    ],
    play(step, ch, t, beat) {
      const arp = [0, 1, 2, 3, 2, 1, 2, 3];
      const tones = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[1] + 24];
      a.mBell(tones[arp[beat]], t, 1.3, beat === 0 ? 0.075 : 0.05);
      if (beat === 0) a.mTone('sine', ch[0], t, 0.02, 1.6, 0.07);
      if (beat === 4) a.mTone('sine', ch[0] + 7, t, 0.02, 1.2, 0.045);
      const phrase = Math.floor(step / 32) % 2;
      if (phrase === 1 && (beat === 0 || beat === 5)) a.mBell(tones[(step >> 3) % 4] + 12, t, 1.8, 0.035);
    },
  }),
  // Rainbow Valley: bright, skipping music box.
  valley: (a) => ({
    bpm: 96,
    chords: [
      [48, 60, 64, 67],
      [45, 57, 60, 64],
      [41, 53, 57, 60],
      [43, 55, 59, 62],
      [48, 60, 64, 67],
      [45, 57, 60, 64],
      [41, 53, 57, 60],
      [43, 55, 59, 62],
    ],
    play(step, ch, t, beat) {
      const pat = Math.floor(step / 64) % 2 === 0 ? [0, 2, 1, 3, 2, 1, 3, 2] : [0, 1, 2, 3, 3, 2, 1, 2];
      const tones = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[1] + 24];
      a.mBell(tones[pat[beat]], t, 1.0, 0.05);
      if (beat === 0 || beat === 4) a.mTone('sine', beat === 0 ? ch[0] : ch[0] + 12, t, 0.015, 0.9, 0.065);
      // little melody on bars 5–8
      const bar = Math.floor(step / 8) % 8;
      const mel: Record<number, number[]> = { 4: [88, -1, 91, -1, 93, -1, 91, -1], 5: [88, -1, -1, 84, 86, -1, -1, -1], 6: [84, -1, 81, -1, 84, -1, 89, -1], 7: [88, -1, 86, -1, -1, -1, -1, -1] };
      const m = mel[bar]?.[beat];
      if (m && m > 0) a.mBell(m, t, 1.4, 0.05);
    },
  }),
  // Monster Pop Academy: soft pop groove (I–V–vi–IV in F).
  pop: (a) => ({
    bpm: 104,
    chords: [
      [41, 65, 69, 72],
      [48, 64, 67, 72],
      [50, 65, 69, 74],
      [46, 65, 70, 74],
    ],
    play(step, ch, t, beat) {
      const bass = [ch[0], -1, -1, ch[0] + 12, ch[0], -1, ch[0] + 7, -1];
      if (bass[beat] > 0) a.mTone('triangle', bass[beat], t, 0.01, 0.32, 0.12);
      if (beat === 2 || beat === 6) ch.slice(1).forEach((m) => a.mTone('triangle', m, t, 0.005, 0.18, 0.028));
      a.mHat(t, beat % 2 === 0 ? 0.012 : 0.007);
      const hook = [84, -1, 81, 84, 86, -1, 84, -1];
      if (Math.floor(step / 32) % 2 === 1 && hook[beat] > 0) a.mBell(hook[beat] + (ch[0] === 46 ? -2 : 0), t, 0.7, 0.04);
    },
  }),
  // Frostlight Kingdom: slow celesta with shimmering high notes.
  frost: (a) => ({
    bpm: 72,
    chords: [
      [50, 66, 69, 73],
      [47, 62, 66, 69],
      [43, 62, 66, 71],
      [45, 64, 67, 73],
    ],
    play(step, ch, t, beat) {
      if (beat % 2 === 0) a.mBell(ch[1 + ((beat / 2) % 3)] + 12, t, 2.2, 0.05);
      if (beat === 0) {
        a.mTone('sine', ch[0], t, 0.4, 3.2, 0.05);
        a.mTone('sine', ch[0] + 12, t, 0.6, 3.0, 0.025);
      }
      const sparkle = (step * 7) % 23;
      if (beat === 5 && sparkle < 9) a.mBell(ch[3] + 24, t, 1.6, 0.025);
    },
  }),
  // Coral Cove: an original, breezy island groove with steel-drum-like notes (F major).
  reef: (a) => ({
    bpm: 100,
    chords: [
      [41, 57, 60, 65],
      [46, 58, 62, 65],
      [48, 60, 64, 67],
      [41, 57, 60, 65],
      [38, 57, 62, 65],
      [46, 58, 62, 65],
      [48, 58, 64, 67],
      [41, 57, 60, 65],
    ],
    play(step, ch, t, beat) {
      // syncopated bass
      const bass = [ch[0], -1, -1, ch[0] + 7, -1, ch[0] + 12, ch[0] + 7, -1];
      if (bass[beat] > 0) a.mTone('triangle', bass[beat], t, 0.01, 0.3, 0.1);
      // "steel pan": short triangle + sine plinks on the off-beats
      if (beat % 2 === 1) {
        const n = ch[1 + ((beat >> 1) % 3)] + 12;
        a.mTone('triangle', n, t, 0.003, 0.28, 0.04);
        a.mTone('sine', n + 12, t, 0.003, 0.18, 0.02);
      }
      // shaker
      a.mHat(t, beat % 2 ? 0.006 : 0.011);
      // original melody
      const bar = Math.floor(step / 8) % 8;
      const mel: number[][] = [
        [77, -1, 81, -1, 84, 81, -1, 77],
        [82, -1, 81, -1, 77, -1, -1, -1],
        [79, -1, 84, -1, 88, -1, 84, 79],
        [81, -1, -1, -1, 77, -1, -1, -1],
        [74, -1, 77, -1, 81, -1, 86, -1],
        [82, 81, 79, -1, 77, -1, -1, -1],
        [79, -1, 82, -1, 84, -1, 88, -1],
        [89, -1, -1, -1, -1, -1, -1, -1],
      ];
      const m = mel[bar][beat];
      if (m > 0) a.mBell(m, t, 0.9, 0.05);
    },
  }),
  // Sunset Canyon: an original bouncy country trot (D major), "clip-clop" percussion.
  canyon: (a) => ({
    bpm: 108,
    chords: [
      [38, 62, 66, 69],
      [43, 62, 67, 71],
      [45, 61, 64, 69],
      [38, 62, 66, 69],
    ],
    play(step, ch, t, beat) {
      if (beat === 0 || beat === 4) a.mTone('triangle', beat === 0 ? ch[0] : ch[0] + 7, t, 0.01, 0.3, 0.11);
      if (beat === 2 || beat === 6) ch.slice(1).forEach((m) => a.mTone('triangle', m, t, 0.004, 0.14, 0.025));
      if (beat % 2 === 1) a.mHat(t, 0.01);
      const mel = [
        [74, -1, 78, 81, 78, -1, 74, -1],
        [79, -1, 76, -1, 74, -1, -1, -1],
        [76, -1, 81, -1, 79, 76, 73, -1],
        [74, -1, -1, -1, 69, -1, -1, -1],
      ][Math.floor(step / 8) % 4];
      if (Math.floor(step / 32) % 2 === 0 && mel[beat] > 0) a.mBell(mel[beat], t, 0.8, 0.045);
    },
  }),
  // Rainforest Canopy: original marimba groove with soft jungle percussion (A minor).
  jungle: (a) => ({
    bpm: 112,
    chords: [
      [45, 60, 64, 69],
      [41, 60, 65, 69],
      [43, 59, 62, 67],
      [40, 59, 64, 68],
    ],
    play(step, ch, t, beat) {
      const pat = [1, 3, 2, 1, 3, 2, 1, 3];
      a.mTone('sine', ch[pat[beat]] + 12, t, 0.002, 0.2, 0.05);
      a.mTone('triangle', ch[pat[beat]] + 24, t, 0.002, 0.08, 0.015);
      if (beat === 0 || beat === 3 || beat === 6) a.mTone('sine', ch[0], t, 0.01, 0.35, 0.1);
      a.mHat(t, beat % 2 ? 0.006 : 0.012);
      if (Math.floor(step / 32) % 2 === 1 && (beat === 2 || beat === 5)) a.mBell(ch[3] + 24, t, 0.7, 0.03);
    },
  }),
  // Storybook Castle Town: an original music-box waltz (F major, 3/4 feel over the 8-step bar).
  castle: (a) => ({
    bpm: 96,
    chords: [
      [41, 57, 60, 65],
      [46, 58, 62, 65],
      [48, 58, 64, 67],
      [41, 57, 60, 65],
    ],
    play(step, ch, t, beat) {
      const w = step % 6;
      if (w === 0) a.mTone('sine', ch[0], t, 0.02, 1.2, 0.08);
      if (w === 2 || w === 4) [ch[1], ch[2], ch[3]].forEach((m) => a.mBell(m + 12, t, 0.7, 0.02));
      const mel = [77, -1, 81, -1, 84, -1, 82, -1, 79, -1, 77, -1, 76, -1, 79, -1, 77, -1, -1, -1, -1, -1, -1, -1];
      const m = mel[step % 24];
      if (m > 0 && Math.floor(step / 48) % 2 === 0) a.mBell(m, t, 1.2, 0.05);
      void beat;
    },
  }),
  // Savanna Safari: an original sunny groove with shaker and kalimba-like plinks (G major).
  safari: (a) => ({
    bpm: 100,
    chords: [
      [43, 59, 62, 67],
      [48, 60, 64, 67],
      [40, 59, 64, 67],
      [50, 62, 66, 69],
    ],
    play(step, ch, t, beat) {
      const bass = [ch[0], -1, ch[0], -1, ch[0] + 7, -1, ch[0] + 5, -1];
      if (bass[beat] > 0) a.mTone('triangle', bass[beat], t, 0.01, 0.28, 0.1);
      if (beat % 2 === 1 || beat === 4) a.mTone('sine', ch[1 + (beat % 3)] + 24, t, 0.002, 0.25, 0.035);
      a.mHat(t, beat % 2 ? 0.012 : 0.006);
      const mel = [79, -1, 81, 83, -1, 79, -1, -1, 76, -1, 79, -1, 74, -1, -1, -1];
      if (Math.floor(step / 32) % 2 === 1 && mel[step % 16] > 0) a.mBell(mel[step % 16], t, 0.9, 0.045);
    },
  }),
  // Lantern Festival: an original gentle pentatonic melody over soft bells (C major pentatonic).
  lantern: (a) => ({
    bpm: 80,
    chords: [
      [48, 60, 64, 67],
      [45, 57, 60, 64],
      [43, 55, 62, 67],
      [48, 60, 64, 67],
    ],
    play(step, ch, t, beat) {
      if (beat === 0) a.mTone('sine', ch[0], t, 0.3, 2.6, 0.06);
      if (beat === 4) a.mTone('sine', ch[0] + 7, t, 0.3, 1.8, 0.035);
      const mel = [76, -1, 79, -1, 81, -1, 79, 76, 74, -1, 72, -1, 74, -1, -1, -1, 79, -1, 81, -1, 84, -1, 81, 79, 76, -1, 74, -1, 72, -1, -1, -1];
      const m = mel[step % 32];
      if (m > 0) a.mBell(m, t, 1.6, 0.05);
      if (beat === 6 && (step >> 3) % 2) a.mBell(ch[3] + 24, t, 1.8, 0.02);
    },
  }),
  // Penguin Point: an original playful "waddle" (E-flat major), plucky bass and pops.
  penguin: (a) => ({
    bpm: 116,
    chords: [
      [39, 63, 67, 70],
      [44, 63, 68, 72],
      [46, 62, 65, 70],
      [39, 63, 67, 70],
    ],
    play(step, ch, t, beat) {
      const bass = [ch[0], -1, ch[0] + 12, -1, ch[0] + 7, -1, ch[0] + 12, -1];
      if (bass[beat] > 0) a.mTone('triangle', bass[beat], t, 0.005, 0.18, 0.1);
      if (beat === 2 || beat === 6) ch.slice(1).forEach((m) => a.mTone('square', m, t, 0.003, 0.06, 0.012));
      const mel = [75, 77, 79, -1, 82, -1, 79, -1, 80, -1, 77, -1, 75, -1, -1, -1];
      if (Math.floor(step / 32) % 2 === 0 && mel[step % 16] > 0) a.mBell(mel[step % 16], t, 0.6, 0.045);
    },
  }),
  // Jingle Bell Village: an original, bouncy Christmas music box with sleigh bells (G major).
  jingle: (a) => ({
    bpm: 112,
    chords: [
      [43, 59, 62, 67],
      [48, 60, 64, 67],
      [50, 62, 66, 69],
      [43, 59, 62, 67],
      [40, 59, 64, 67],
      [48, 60, 64, 69],
      [50, 62, 66, 69],
      [43, 59, 62, 67],
    ],
    play(step, ch, t, beat) {
      // oom-pah bass
      if (beat === 0) a.mTone('triangle', ch[0], t, 0.01, 0.4, 0.1);
      if (beat === 4) a.mTone('triangle', ch[0] + 7, t, 0.01, 0.35, 0.08);
      if (beat === 2 || beat === 6) ch.slice(1).forEach((m) => a.mTone('sine', m + 12, t, 0.005, 0.22, 0.022));
      // sleigh bells on every off-beat
      if (beat % 2 === 1) a.mJingle(t, 0.012);
      // original melody (MIDI, -1 = rest), one bar per chord
      const bar = Math.floor(step / 8) % 8;
      const mel: number[][] = [
        [79, -1, 83, -1, 86, -1, 83, -1],
        [84, -1, 79, -1, 76, -1, -1, -1],
        [78, -1, 81, -1, 86, -1, 84, 81],
        [83, -1, -1, -1, 79, -1, -1, -1],
        [76, -1, 79, -1, 83, -1, 88, -1],
        [84, -1, 81, -1, 76, -1, -1, -1],
        [78, 81, 84, -1, 81, -1, 78, -1],
        [79, -1, -1, -1, -1, -1, -1, -1],
      ];
      const m = mel[bar][beat];
      if (m > 0) a.mBell(m, t, 1.1, 0.055);
      if (Math.floor(step / 64) % 2 === 1 && beat === 0) a.mBell(ch[3] + 24, t, 1.8, 0.03);
    },
  }),
};

export const sound = new AudioEngine();

/** Tiny vibration on devices that support it (Android). */
export function buzz(ms: number | number[] = 12): void {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* unsupported */
  }
}
